import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { bookingReference, structuredCommunication } from "../reference";
import { blockingStatuses, type Booking, type BookingPatch } from "../types";
import type { BookingStore } from "./index";

type Sql = NeonQueryFunction<false, false>;

type Row = {
  id: string;
  seq: string | number;
  kind: Booking["kind"];
  status: Booking["status"];
  service: Booking["service"];
  hours: number;
  technician: boolean;
  starts_at: Date;
  ends_at: Date;
  project_type: Booking["projectType"];
  description: string | null;
  people: number | null;
  references_text: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  organisation: string | null;
  vat_number: string | null;
  quote_lines: Booking["quoteLines"];
  quote_total: number;
  final_amount: number | null;
  payment_due_at: Date | null;
  studio_message: string | null;
  internal_note: string | null;
  created_at: Date;
  updated_at: Date;
  validated_at: Date | null;
  paid_at: Date | null;
  closed_at: Date | null;
};

function fromRow(r: Row): Booking {
  const seq = Number(r.seq);
  return {
    id: r.id,
    seq,
    reference: bookingReference(seq),
    communication: structuredCommunication(seq),
    kind: r.kind,
    status: r.status,
    service: r.service,
    hours: r.hours,
    technician: r.technician,
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    projectType: r.project_type,
    description: r.description,
    people: r.people,
    references: r.references_text,
    name: r.name,
    email: r.email,
    phone: r.phone,
    organisation: r.organisation,
    vatNumber: r.vat_number,
    quoteLines: r.quote_lines,
    quoteTotal: r.quote_total,
    finalAmount: r.final_amount,
    paymentDueAt: r.payment_due_at,
    studioMessage: r.studio_message,
    internalNote: r.internal_note,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    validatedAt: r.validated_at,
    paidAt: r.paid_at,
    closedAt: r.closed_at,
  };
}

const patchColumns: Record<keyof BookingPatch, string> = {
  status: "status",
  finalAmount: "final_amount",
  paymentDueAt: "payment_due_at",
  studioMessage: "studio_message",
  internalNote: "internal_note",
  validatedAt: "validated_at",
  paidAt: "paid_at",
  closedAt: "closed_at",
};

/** Postgres exclusion-constraint violation: the slot overlaps a booking that holds it. */
const EXCLUSION_VIOLATION = "23P01";

/**
 * Production store, on Neon's serverless driver: each query is one HTTPS request, so nothing is shared
 * across requests and it runs as-is on Cloudflare Workers (no TCP socket, no Node `net`/`tls`).
 * Schema: sql/001_bookings.sql (`npm run db:migrate`).
 */
export function createPostgresStore(url: string): BookingStore {
  const sql: Sql = neon(url);
  const holding = blockingStatuses as string[];

  return {
    async insert(b) {
      try {
        const [row] = (await sql`
          insert into bookings (
            kind, status, service, hours, technician, starts_at, ends_at,
            project_type, description, people, references_text,
            name, email, phone, organisation, vat_number,
            quote_lines, quote_total, final_amount, payment_due_at,
            studio_message, internal_note
          ) values (
            ${b.kind}, ${b.status}, ${b.service}, ${b.hours}, ${b.technician}, ${b.startsAt}, ${b.endsAt},
            ${b.projectType}, ${b.description}, ${b.people}, ${b.references},
            ${b.name}, ${b.email}, ${b.phone}, ${b.organisation}, ${b.vatNumber},
            ${JSON.stringify(b.quoteLines)}::jsonb, ${b.quoteTotal}, ${b.finalAmount}, ${b.paymentDueAt},
            ${b.studioMessage}, ${b.internalNote}
          )
          returning *`) as Row[];
        return fromRow(row);
      } catch (error) {
        if ((error as { code?: string }).code === EXCLUSION_VIOLATION) return "conflict";
        throw error;
      }
    },

    async busyBetween(from, to) {
      const rows = (await sql`
        select starts_at, ends_at from bookings
        where status = any(${holding}) and starts_at < ${to} and ends_at > ${from}`) as {
        starts_at: Date;
        ends_at: Date;
      }[];
      return rows.map((r) => ({ start: r.starts_at.getTime(), end: r.ends_at.getTime() }));
    },

    async get(id) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
      const [row] = (await sql`select * from bookings where id = ${id}`) as Row[];
      return row ? fromRow(row) : null;
    },

    async getBySeq(seq) {
      const [row] = (await sql`select * from bookings where seq = ${seq}`) as Row[];
      return row ? fromRow(row) : null;
    },

    async list({ statuses, order }) {
      const params: unknown[] = [];
      let where = "";
      if (statuses) {
        params.push(statuses as string[]);
        where = "where status = any($1)";
      }
      const orderBy = order === "start" ? "order by starts_at asc" : "order by created_at desc";
      const rows = (await sql.query(`select * from bookings ${where} ${orderBy} limit 500`, params)) as Row[];
      return rows.map(fromRow);
    },

    async transition(id, from, patch) {
      // Column names come from the fixed patchColumns map, never from input; values are parameters.
      const columns = ["updated_at"];
      const params: unknown[] = [new Date()];
      for (const [key, column] of Object.entries(patchColumns)) {
        if (key in patch) {
          columns.push(column);
          params.push(patch[key as keyof BookingPatch] ?? null);
        }
      }
      const set = columns.map((column, i) => `${column} = $${i + 1}`).join(", ");
      params.push(id, from as string[]);
      const [row] = (await sql.query(
        `update bookings set ${set} where id = $${params.length - 1} and status = any($${params.length}) returning *`,
        params,
      )) as Row[];
      return row ? fromRow(row) : null;
    },

    async expireOverdue(now) {
      const rows = (await sql`
        update bookings set status = 'expired', closed_at = ${now}, updated_at = ${now}
        where status = 'awaiting_payment' and payment_due_at < ${now}
        returning *`) as Row[];
      return rows.map(fromRow);
    },
  };
}
