import "server-only";
import { createHmac } from "node:crypto";
import { after } from "next/server";
import { checkSession, type SlotStatus } from "./availability";
import { rules } from "./catalog";
import { bookingConfig } from "./config";
import {
  mailCancelled,
  mailConfirmed,
  mailPaymentInstructions,
  mailRejected,
  mailRequestReceived,
  mailStudioNewRequest,
  trackingUrl,
} from "./mail";
import { quote } from "./pricing";
import type { BookingRequest } from "./schema";
import { getStore } from "./store";
import { addHours, fromLocal } from "./time";
import { bookingStatuses, type Booking, type BookingStatus } from "./types";

/**
 * The booking workflow. Everything that changes a booking goes through here, so the rules
 * (availability, price, allowed status changes, emails) live in one place.
 */

// ---------------------------------------------------------------------------------------------
// Customer tracking links: /reserver/suivi?ref=S124-0042&k=<token>. The token is an HMAC of the
// booking id, so any email can rebuild the link and nothing secret is stored.

export function trackingToken(booking: Pick<Booking, "id">): string {
  return createHmac("sha256", bookingConfig().staff.sessionSecret)
    .update(`track:${booking.id}`)
    .digest("base64url")
    .slice(0, 32);
}

function linkFor(booking: Booking): string {
  return trackingUrl(booking, trackingToken(booking));
}

/** Booking for a tracking link, or null if the reference or token is wrong. */
export async function getTrackedBooking(reference: string, token: string): Promise<Booking | null> {
  const match = /^S124-(\d{1,7})$/i.exec(reference);
  if (!match || !token) return null;
  const store = await getStore();
  await store.expireOverdue(new Date());
  const booking = await store.getBySeq(Number(match[1]));
  if (!booking || booking.kind !== "request") return null;
  return trackingToken(booking) === token ? booking : null;
}

// ---------------------------------------------------------------------------------------------
// Public

/** Periods the studio is held between two instants (no personal data). */
export async function getBusy(from: Date, to: Date) {
  const store = await getStore();
  await store.expireOverdue(new Date());
  return store.busyBetween(from, to);
}

export type CreateResult =
  | { ok: true; booking: Booking; trackingPath: string }
  | { ok: false; reason: Exclude<SlotStatus, "available"> };

/** Saves a request from the wizard after re-checking the slot and recomputing the price. */
export async function createRequest(input: BookingRequest, now = Date.now()): Promise<CreateResult> {
  const startsAt = fromLocal(input.date, input.startHour);
  if (!startsAt) return { ok: false, reason: "closed" };
  const endsAt = addHours(startsAt, input.hours);

  const store = await getStore();
  await store.expireOverdue(new Date(now));
  const status = checkSession(startsAt, input.hours, now, await store.busyBetween(startsAt, endsAt));
  if (status !== "available") return { ok: false, reason: status };

  const q = quote({ service: input.service, hours: input.hours, technician: input.technician, start: startsAt }, now);
  const booking = await store.insert({
    kind: "request",
    status: "pending",
    service: input.service,
    hours: input.hours,
    technician: input.technician,
    startsAt,
    endsAt,
    projectType: input.projectType,
    description: input.description,
    people: input.people ?? null,
    references: input.references || null,
    name: input.name,
    email: input.email,
    phone: input.phone,
    organisation: input.organisation || null,
    vatNumber: input.vatNumber || null,
    quoteLines: q.lines,
    quoteTotal: q.total,
    finalAmount: null,
    paymentDueAt: null,
    studioMessage: null,
    internalNote: null,
  });
  // Lost a race with another request for an overlapping slot.
  if (booking === "conflict") return { ok: false, reason: "taken" };

  const link = linkFor(booking);
  after(() => Promise.all([mailRequestReceived(booking, link), mailStudioNewRequest(booking)]));
  return { ok: true, booking, trackingPath: new URL(link).pathname + new URL(link).search };
}

// ---------------------------------------------------------------------------------------------
// Staff (callers must check requireStaff() first)

export async function listBookings(statuses?: readonly BookingStatus[], order: "created" | "start" = "start") {
  const store = await getStore();
  await store.expireOverdue(new Date());
  return store.list({ statuses, order });
}

/** Every booking (by start date) and the time they were read at, for the staff dashboard. */
export async function getStaffOverview() {
  const bookings = await listBookings(undefined, "start");
  return { bookings, now: Date.now() };
}

export async function getBooking(id: string) {
  const store = await getStore();
  await store.expireOverdue(new Date());
  return store.get(id);
}

/** Pending requests that overlap another booking holding the studio (shouldn't happen, but shows up if it does). */
export function findOverlaps(booking: Booking, others: Booking[]): Booking[] {
  return others.filter(
    (o) => o.id !== booking.id && o.startsAt < booking.endsAt && booking.startsAt < o.endsAt,
  );
}

export type StaffResult = { ok: true; booking: Booking } | { ok: false; error: string };

const stale = { ok: false, error: "La réservation a changé entre-temps. Rechargez la page." } as const;

/** Accept a request: set the amount due and send the bank-transfer instructions. */
export async function validateRequest(id: string, amountCents: number, message: string | null): Promise<StaffResult> {
  const store = await getStore();
  const current = await store.get(id);
  if (!current) return stale;
  const now = new Date();
  // Due in 24 h, but never after the session itself starts.
  const due = new Date(Math.min(addHours(now, rules.paymentDueHours).getTime(), current.startsAt.getTime()));
  const booking = await store.transition(id, ["pending"], {
    status: "awaiting_payment",
    finalAmount: amountCents,
    paymentDueAt: due,
    studioMessage: message,
    validatedAt: now,
  });
  if (!booking) return stale;
  after(() => mailPaymentInstructions(booking, linkFor(booking)));
  return { ok: true, booking };
}

/** Payment received (or the studio confirms without prepayment). */
export async function markPaid(id: string): Promise<StaffResult> {
  const store = await getStore();
  const current = await store.get(id);
  const booking = await store.transition(id, ["pending", "awaiting_payment"], {
    status: "confirmed",
    paidAt: new Date(),
    finalAmount: current?.finalAmount ?? current?.quoteTotal ?? null,
  });
  if (!booking) return stale;
  after(() => mailConfirmed(booking, linkFor(booking)));
  return { ok: true, booking };
}

export async function rejectRequest(id: string, message: string | null): Promise<StaffResult> {
  const store = await getStore();
  const booking = await store.transition(id, ["pending"], {
    status: "rejected",
    studioMessage: message,
    closedAt: new Date(),
  });
  if (!booking) return stale;
  after(() => mailRejected(booking));
  return { ok: true, booking };
}

export async function cancelBooking(id: string, message: string | null, notify: boolean): Promise<StaffResult> {
  const store = await getStore();
  const booking = await store.transition(id, ["pending", "awaiting_payment", "confirmed"], {
    status: "cancelled",
    studioMessage: message,
    closedAt: new Date(),
  });
  if (!booking) return stale;
  if (notify && booking.kind === "request") after(() => mailCancelled(booking));
  return { ok: true, booking };
}

export async function saveInternalNote(id: string, note: string | null): Promise<StaffResult> {
  const store = await getStore();
  const booking = await store.transition(id, bookingStatuses, {
    internalNote: note,
  });
  return booking ? { ok: true, booking } : stale;
}

/** Time the studio holds itself: phone booking, maintenance, private event. Skips lead-time rules. */
export async function createBlock(input: {
  date: string;
  startHour: number;
  hours: number;
  name: string;
  note: string | null;
}): Promise<StaffResult> {
  const startsAt = fromLocal(input.date, input.startHour);
  if (!startsAt) return { ok: false, error: "Cette heure n'existe pas ce jour-là (changement d'heure)." };
  const store = await getStore();
  const booking = await store.insert({
    kind: "block",
    status: "confirmed",
    service: null,
    hours: input.hours,
    technician: false,
    startsAt,
    endsAt: addHours(startsAt, input.hours),
    projectType: null,
    description: null,
    people: null,
    references: null,
    name: input.name,
    email: null,
    phone: null,
    organisation: null,
    vatNumber: null,
    quoteLines: [],
    quoteTotal: 0,
    finalAmount: null,
    paymentDueAt: null,
    studioMessage: null,
    internalNote: input.note,
  });
  if (booking === "conflict") return { ok: false, error: "Ce créneau chevauche une réservation existante." };
  return { ok: true, booking };
}
