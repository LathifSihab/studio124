/**
 * What can be booked and how it is priced — taken from the current booking.studio124.be.
 * Amounts are in euro cents. Pure data: shared by the browser (live price panel) and the server
 * (which recomputes every price itself and never trusts the client's total).
 */

export const services = [
  {
    id: "location",
    name: "Location studio",
    body: "Plateau et matériel inclus.",
    hourlyRate: 50_00,
    previousHourlyRate: 65_00,
  },
  {
    id: "shooting",
    name: "Shooting photo",
    body: "Votre shooting avec un photographe.",
    hourlyRate: 250_00,
  },
  {
    id: "video",
    name: "Production vidéo",
    body: "Votre projet vidéo au studio.",
    hourlyRate: 250_00,
  },
] as const satisfies ReadonlyArray<{
  id: string;
  name: string;
  body: string;
  hourlyRate: number;
  previousHourlyRate?: number;
}>;

export type ServiceId = (typeof services)[number]["id"];
export const serviceIds = services.map((s) => s.id) as [ServiceId, ...ServiceId[]];

export function getService(id: ServiceId) {
  return services.find((s) => s.id === id)!;
}

/** Optional add-on, billed per hour of the session. */
export const technician = {
  name: "Technicien dédié",
  body: "Un professionnel dédié à votre éclairage, au-delà de l'aide courante du staff.",
  hourlyRate: 35_00,
} as const;

export const rules = {
  timeZone: "Europe/Brussels",
  /** Session lengths offered, in whole hours. */
  minHours: 2,
  maxHours: 24,
  /** Start times are on the hour. The current site says the studio is open 24/7. [À CONFIRMER] */
  firstStartHour: 0,
  lastStartHour: 23,
  /** A request must start at least this long after it is sent. [À CONFIRMER] */
  minLeadHours: 2,
  /** How far ahead the calendar opens, in days. [À CONFIRMER] */
  horizonDays: 90,
  /** Sessions starting within this window pay the rush supplement. */
  rushWindowHours: 24,
  rushFee: 15_00,
  /** Any part of a session between 20:00 and 08:00 must be booked at least 24 h ahead (Tarifs page). */
  night: { fromHour: 20, toHour: 8, noticeHours: 24 },
  /** Time the customer has to pay by bank transfer once the studio validates the request. */
  paymentDueHours: 24,
} as const;

export const projectTypes = [
  "Shooting photo",
  "Tournage vidéo",
  "Podcast",
  "Communication",
  "Autre",
] as const;
export type ProjectType = (typeof projectTypes)[number];

export function durationOptions(): number[] {
  const out: number[] = [];
  for (let h = rules.minHours; h <= rules.maxHours; h++) out.push(h);
  return out;
}

export function formatEuros(cents: number): string {
  const euros = cents / 100;
  return new Intl.NumberFormat("fr-BE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(euros);
}
