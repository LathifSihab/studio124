import { rules } from "./catalog";
import { addDays, addHours, formatHour, fromLocal, hoursBetween, toLocal } from "./time";

/** A period the studio is already taken, as epoch milliseconds [start, end). */
export type Busy = { start: number; end: number };

export type SlotStatus =
  | "available"
  /** Overlaps a pending, awaiting-payment or confirmed booking. */
  | "taken"
  /** Starts before the minimum lead time, or in the past. */
  | "too-soon"
  /** Touches 20:00–08:00 and starts less than 24 h from now. */
  | "night-notice"
  /** Beyond the booking horizon, or an hour that doesn't exist (DST). */
  | "closed";

export const slotStatusLabel: Record<SlotStatus, string> = {
  available: "Disponible",
  taken: "Déjà réservé",
  "too-soon": "Trop proche",
  "night-notice": "Nuit : 24 h de préavis",
  closed: "Indisponible",
};

/** True when any hour of the session falls between 20:00 and 08:00, Brussels time. */
export function touchesNight(startLocalHour: number, hours: number): boolean {
  const { fromHour, toHour } = rules.night;
  for (let i = 0; i < hours; i++) {
    const h = (startLocalHour + i) % 24;
    if (h >= fromHour || h < toHour) return true;
  }
  return false;
}

export function overlaps(a: Busy, b: Busy): boolean {
  return a.start < b.end && b.start < a.end;
}

/** First and last calendar days a session may start on. */
export function bookingWindow(now: number): { first: string; last: string } {
  const first = toLocal(now).date;
  return { first, last: addDays(first, rules.horizonDays) };
}

/** Whether a session of `hours` starting at `start` can be requested right now. */
export function checkSession(start: Date, hours: number, now: number, busy: readonly Busy[]): SlotStatus {
  const local = toLocal(start);
  const { last } = bookingWindow(now);
  if (local.date > last || local.hour < rules.firstStartHour || local.hour > rules.lastStartHour) return "closed";
  const lead = hoursBetween(now, start);
  if (lead < rules.minLeadHours) return "too-soon";
  if (lead < rules.night.noticeHours && touchesNight(local.hour, hours)) return "night-notice";
  const session = { start: start.getTime(), end: addHours(start, hours).getTime() };
  if (busy.some((b) => overlaps(session, b))) return "taken";
  return "available";
}

export type Slot = { hour: number; label: string; start: Date | null; status: SlotStatus };

/** Every start hour on a Brussels calendar day, with its status for a session of `hours`. */
export function slotsForDay(date: string, hours: number, now: number, busy: readonly Busy[]): Slot[] {
  const slots: Slot[] = [];
  for (let hour = rules.firstStartHour; hour <= rules.lastStartHour; hour++) {
    const start = fromLocal(date, hour);
    slots.push({
      hour,
      label: formatHour(hour),
      start,
      status: start ? checkSession(start, hours, now, busy) : "closed",
    });
  }
  return slots;
}

export function dayHasAvailableSlot(date: string, hours: number, now: number, busy: readonly Busy[]): boolean {
  return slotsForDay(date, hours, now, busy).some((s) => s.status === "available");
}
