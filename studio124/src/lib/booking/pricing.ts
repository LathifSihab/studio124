import { getService, rules, technician, type ServiceId } from "./catalog";
import { hoursBetween } from "./time";

export type QuoteInput = {
  service: ServiceId;
  hours: number;
  technician: boolean;
  /** Session start, once chosen. Needed to know whether the rush supplement applies. */
  start?: Date | null;
};

export type QuoteLine = { label: string; detail: string; amount: number };

export type Quote = {
  lines: QuoteLine[];
  /** Indicative total in cents. The studio confirms the final amount after reviewing the project. */
  total: number;
  rush: boolean;
};

/** True when the session starts within the rush window after `now`. */
export function isRush(start: Date, now: number): boolean {
  return hoursBetween(now, start) < rules.rushWindowHours;
}

/** Indicative price of a request. Same function in the browser and on the server. */
export function quote(input: QuoteInput, now: number): Quote {
  const service = getService(input.service);
  const lines: QuoteLine[] = [
    {
      label: service.name,
      detail: `${input.hours} h × ${service.hourlyRate / 100} €`,
      amount: service.hourlyRate * input.hours,
    },
  ];
  if (input.technician) {
    lines.push({
      label: technician.name,
      detail: `${input.hours} h × ${technician.hourlyRate / 100} €`,
      amount: technician.hourlyRate * input.hours,
    });
  }
  const rush = input.start ? isRush(input.start, now) : false;
  if (rush) {
    lines.push({ label: "Session dans les 24 h", detail: "Supplément", amount: rules.rushFee });
  }
  return { lines, total: lines.reduce((sum, line) => sum + line.amount, 0), rush };
}
