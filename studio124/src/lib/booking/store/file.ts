import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { overlaps } from "../availability";
import { bookingReference, structuredCommunication } from "../reference";
import { blockingStatuses, type Booking } from "../types";
import type { BookingStore } from "./index";

const DATE_FIELDS = [
  "startsAt",
  "endsAt",
  "paymentDueAt",
  "createdAt",
  "updatedAt",
  "validatedAt",
  "paidAt",
  "closedAt",
] as const;

type Row = Omit<Booking, (typeof DATE_FIELDS)[number] | "reference" | "communication"> &
  Record<(typeof DATE_FIELDS)[number], string | null>;

function fromRow(row: Row): Booking {
  const out = { ...row } as unknown as Booking;
  for (const key of DATE_FIELDS) {
    (out as Record<string, unknown>)[key] = row[key] ? new Date(row[key]!) : null;
  }
  out.reference = bookingReference(row.seq);
  out.communication = structuredCommunication(row.seq);
  return out;
}

function toRow(booking: Booking): Row {
  const { reference: _r, communication: _c, ...rest } = booking;
  void _r;
  void _c;
  const row = { ...rest } as unknown as Row;
  for (const key of DATE_FIELDS) {
    const value = booking[key];
    (row as Record<string, unknown>)[key] = value ? value.toISOString() : null;
  }
  return row;
}

/** Development store: one JSON file, every write serialised through a promise chain. */
export function createFileStore(file = path.join(/* turbopackIgnore: true */ process.cwd(), ".data", "bookings.json")): BookingStore {
  // Cloudflare Workers (and any serverless host) have no persistent filesystem.
  if (process.env.NODE_ENV === "production" && process.env.BOOKING_FILE_STORE !== "1") {
    throw new Error(
      "[booking] DATABASE_URL is not set. Production needs Postgres; set BOOKING_FILE_STORE=1 only for a local `next start` demo.",
    );
  }

  let queue: Promise<unknown> = Promise.resolve();
  function serial<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task, task);
    queue = run.catch(() => undefined);
    return run;
  }

  async function load(): Promise<Booking[]> {
    try {
      return (JSON.parse(await readFile(/* turbopackIgnore: true */ file, "utf8")) as Row[]).map(fromRow);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  async function save(bookings: Booking[]) {
    await mkdir(/* turbopackIgnore: true */ path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await writeFile(/* turbopackIgnore: true */ tmp, JSON.stringify(bookings.map(toRow), null, 2));
    await rename(/* turbopackIgnore: true */ tmp, file);
  }

  const holdsSlot = (b: Booking) => blockingStatuses.includes(b.status);

  return {
    insert: (data) =>
      serial(async () => {
        const all = await load();
        const period = { start: data.startsAt.getTime(), end: data.endsAt.getTime() };
        const clash = all.some(
          (b) => holdsSlot(b) && overlaps(period, { start: b.startsAt.getTime(), end: b.endsAt.getTime() }),
        );
        if (clash && blockingStatuses.includes(data.status)) return "conflict";
        const now = new Date();
        const seq = all.reduce((max, b) => Math.max(max, b.seq), 0) + 1;
        const booking: Booking = {
          ...data,
          id: randomUUID(),
          seq,
          reference: bookingReference(seq),
          communication: structuredCommunication(seq),
          createdAt: now,
          updatedAt: now,
          validatedAt: null,
          paidAt: null,
          closedAt: null,
        };
        await save([...all, booking]);
        return booking;
      }),

    busyBetween: (from, to) =>
      serial(async () =>
        (await load())
          .filter((b) => holdsSlot(b) && b.startsAt < to && b.endsAt > from)
          .map((b) => ({ start: b.startsAt.getTime(), end: b.endsAt.getTime() })),
      ),

    get: (id) => serial(async () => (await load()).find((b) => b.id === id) ?? null),

    getBySeq: (seq) => serial(async () => (await load()).find((b) => b.seq === seq) ?? null),

    list: ({ statuses, order }) =>
      serial(async () =>
        (await load())
          .filter((b) => !statuses || statuses.includes(b.status))
          .sort((a, b) =>
            order === "start"
              ? a.startsAt.getTime() - b.startsAt.getTime()
              : b.createdAt.getTime() - a.createdAt.getTime(),
          ),
      ),

    transition: (id, from, patch) =>
      serial(async () => {
        const all = await load();
        const index = all.findIndex((b) => b.id === id);
        if (index === -1 || !from.includes(all[index].status)) return null;
        all[index] = { ...all[index], ...patch, updatedAt: new Date() };
        await save(all);
        return all[index];
      }),

    expireOverdue: (now) =>
      serial(async () => {
        const all = await load();
        const expired: Booking[] = [];
        for (let i = 0; i < all.length; i++) {
          const b = all[i];
          if (b.status === "awaiting_payment" && b.paymentDueAt && b.paymentDueAt < now) {
            all[i] = { ...b, status: "expired", closedAt: now, updatedAt: now };
            expired.push(all[i]);
          }
        }
        if (expired.length) await save(all);
        return expired;
      }),
  };
}
