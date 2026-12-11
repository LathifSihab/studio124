/**
 * Studio-local time (Europe/Brussels) without a date library.
 * Customers pick a calendar day and an hour in Brussels; we store instants in UTC.
 */

const TZ = "Europe/Brussels";
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const partsFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export type LocalParts = { date: string; hour: number; minute: number };

/** Brussels calendar date (yyyy-mm-dd), hour and minute of an instant. */
export function toLocal(instant: Date | number): LocalParts {
  const parts = Object.fromEntries(
    partsFormatter.formatToParts(new Date(instant)).map((p) => [p.type, p.value]),
  ) as Record<string, string>;
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

/** Offset of Brussels from UTC at an instant, in ms (3 600 000 in winter, 7 200 000 in summer). */
function offsetAt(ms: number): number {
  const { date, hour, minute } = toLocal(ms);
  const [y, m, d] = date.split("-").map(Number);
  const asUtc = Date.UTC(y, m - 1, d, hour, minute);
  return asUtc - Math.floor(ms / 60_000) * 60_000;
}

/**
 * The instant at which Brussels shows `date` at `hour`:00.
 * Returns null for an hour that does not exist (the spring-forward gap).
 */
export function fromLocal(date: string, hour: number): Date | null {
  if (!isIsoDate(date) || !Number.isInteger(hour) || hour < 0 || hour > 23) return null;
  const [y, m, d] = date.split("-").map(Number);
  const naive = Date.UTC(y, m - 1, d, hour);
  let ms = naive - offsetAt(naive);
  const second = naive - offsetAt(ms);
  if (second !== ms) ms = second;
  const check = toLocal(ms);
  return check.date === date && check.hour === hour ? new Date(ms) : null;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Calendar arithmetic on yyyy-mm-dd strings (no time zone involved). */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * DAY).toISOString().slice(0, 10);
}

/** 0 = Monday … 6 = Sunday. */
export function weekdayIndex(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

export function addHours(instant: Date, hours: number): Date {
  return new Date(instant.getTime() + hours * HOUR);
}

export function hoursBetween(from: Date | number, to: Date | number): number {
  return (new Date(to).getTime() - new Date(from).getTime()) / HOUR;
}

const longDate = new Intl.DateTimeFormat("fr-BE", {
  timeZone: TZ,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const shortTime = new Intl.DateTimeFormat("fr-BE", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
const dateTime = new Intl.DateTimeFormat("fr-BE", {
  timeZone: TZ,
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

/** "samedi 12 décembre 2026" */
export function formatLongDate(instant: Date | number): string {
  return longDate.format(new Date(instant));
}

/** "14:00" */
export function formatTime(instant: Date | number): string {
  return shortTime.format(new Date(instant));
}

/** "12 déc., 14:00" */
export function formatDateTime(instant: Date | number): string {
  return dateTime.format(new Date(instant));
}

/** "samedi 12 décembre 2026 · 14:00 – 17:00" (adds the end date when the session ends on another day). */
export function formatSession(start: Date | number, end: Date | number): string {
  const sameDay = toLocal(start).date === toLocal(end).date;
  return `${formatLongDate(start)} · ${formatTime(start)} – ${sameDay ? "" : `${formatLongDate(end)} · `}${formatTime(end)}`;
}

/** "décembre 2026" for any yyyy-mm-dd in that month. */
export function formatMonth(date: string): string {
  const [y, m] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-BE", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
}

export function formatHour(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}
