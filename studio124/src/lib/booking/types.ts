import type { ProjectType, ServiceId } from "./catalog";
import type { QuoteLine } from "./pricing";

/**
 * pending           request received, the studio hasn't answered yet
 * awaiting_payment  validated by the studio, bank transfer expected before `paymentDueAt`
 * confirmed         paid (or a slot the studio blocked itself)
 * rejected | cancelled | expired  closed; the slot is free again
 */
export const bookingStatuses = ["pending", "awaiting_payment", "confirmed", "rejected", "cancelled", "expired"] as const;
export type BookingStatus = (typeof bookingStatuses)[number];

/** Statuses that hold the slot. Kept in sync with the exclusion constraint in sql/001_bookings.sql. */
export const blockingStatuses: readonly BookingStatus[] = ["pending", "awaiting_payment", "confirmed"];

export const statusLabel: Record<BookingStatus, string> = {
  pending: "À traiter",
  awaiting_payment: "Paiement attendu",
  confirmed: "Confirmée",
  rejected: "Refusée",
  cancelled: "Annulée",
  expired: "Expirée",
};

/** `request` comes from the public wizard; `block` is time the studio reserved itself (phone booking, maintenance…). */
export type BookingKind = "request" | "block";

export type Booking = {
  id: string;
  seq: number;
  /** "S124-0042", derived from seq. */
  reference: string;
  /** "+++124/0000/04297+++", derived from seq. */
  communication: string;
  kind: BookingKind;
  status: BookingStatus;
  service: ServiceId | null;
  hours: number;
  technician: boolean;
  startsAt: Date;
  endsAt: Date;
  projectType: ProjectType | null;
  description: string | null;
  people: number | null;
  references: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  organisation: string | null;
  vatNumber: string | null;
  quoteLines: QuoteLine[];
  /** Indicative total computed by the server when the request was sent, in cents. */
  quoteTotal: number;
  /** Amount the studio asks for when validating, in cents. */
  finalAmount: number | null;
  paymentDueAt: Date | null;
  /** Message shown to the customer with the studio's answer. */
  studioMessage: string | null;
  internalNote: string | null;
  createdAt: Date;
  updatedAt: Date;
  validatedAt: Date | null;
  paidAt: Date | null;
  closedAt: Date | null;
};

export type NewBooking = Omit<
  Booking,
  "id" | "seq" | "reference" | "communication" | "createdAt" | "updatedAt" | "validatedAt" | "paidAt" | "closedAt"
>;

export type BookingPatch = Partial<
  Pick<
    Booking,
    "status" | "finalAmount" | "paymentDueAt" | "studioMessage" | "internalNote" | "validatedAt" | "paidAt" | "closedAt"
  >
>;
