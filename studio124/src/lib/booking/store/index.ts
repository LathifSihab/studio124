import "server-only";
import type { Busy } from "../availability";
import type { Booking, BookingPatch, BookingStatus, NewBooking } from "../types";

/**
 * Where bookings live. Two implementations:
 * - Postgres (`DATABASE_URL` set): production. An exclusion constraint makes double booking impossible.
 * - JSON file in `.data/` (no `DATABASE_URL`): local demo only — one process, not for serverless hosting.
 */
export interface BookingStore {
  /** Saves the booking unless a booking holding the slot overlaps it. */
  insert(data: NewBooking): Promise<Booking | "conflict">;
  /** Periods held by pending, awaiting-payment or confirmed bookings that overlap [from, to). */
  busyBetween(from: Date, to: Date): Promise<Busy[]>;
  get(id: string): Promise<Booking | null>;
  getBySeq(seq: number): Promise<Booking | null>;
  /** Most recent first, or by start date for upcoming lists. */
  list(filter: { statuses?: readonly BookingStatus[]; order: "created" | "start" }): Promise<Booking[]>;
  /** Applies the patch only if the booking is still in one of `from` statuses; null otherwise. */
  transition(id: string, from: readonly BookingStatus[], patch: BookingPatch): Promise<Booking | null>;
  /** Marks awaiting-payment bookings past their due date as expired; returns them. */
  expireOverdue(now: Date): Promise<Booking[]>;
}

let store: Promise<BookingStore> | undefined;

export function getStore(): Promise<BookingStore> {
  store ??= process.env.DATABASE_URL
    ? import("./postgres").then((m) => m.createPostgresStore(process.env.DATABASE_URL!))
    : import("./file").then((m) => m.createFileStore());
  return store;
}
