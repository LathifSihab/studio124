import { z } from "zod";
import { projectTypes, rules, serviceIds } from "./catalog";
import { isIsoDate } from "./time";

const REQUIRED = "Ce champ est obligatoire.";

/** A booking request as sent by the wizard. Shared by the browser (per-step checks) and the API. */
export const bookingRequestSchema = z.object({
  // 01 Votre session
  service: z.enum(serviceIds, { error: "Choisissez une formule." }),
  hours: z
    .number({ error: "Choisissez une durée." })
    .int()
    .min(rules.minHours, `${rules.minHours} heures minimum.`)
    .max(rules.maxHours, `${rules.maxHours} heures maximum.`),
  technician: z.boolean(),
  // 02 Date & heure
  date: z.string({ error: "Choisissez une date." }).refine(isIsoDate, "Choisissez une date."),
  startHour: z
    .number({ error: "Choisissez une heure de début." })
    .int()
    .min(0, "Choisissez une heure de début.")
    .max(23, "Choisissez une heure de début."),
  // 03 Votre projet
  projectType: z.enum(projectTypes, { error: "Choisissez un type de projet." }),
  description: z
    .string({ error: REQUIRED })
    .trim()
    .min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).")
    .max(2000, "2000 caractères maximum."),
  people: z
    .number()
    .int()
    .min(1, "1 personne minimum.")
    .max(50, "50 personnes maximum.")
    .optional(),
  references: z.string().trim().max(1000, "1000 caractères maximum.").optional(),
  // 04 Vos coordonnées
  name: z.string({ error: REQUIRED }).trim().min(2, REQUIRED).max(120),
  email: z.string({ error: REQUIRED }).trim().min(1, REQUIRED).pipe(z.email("Adresse e-mail invalide.")),
  phone: z
    .string({ error: REQUIRED })
    .trim()
    .min(1, REQUIRED)
    .regex(/^\+?[\d\s().\/-]{8,20}$/, "Numéro de téléphone invalide."),
  organisation: z.string().trim().max(120).optional(),
  vatNumber: z.string().trim().max(30).optional(),
  acceptTerms: z.literal(true, { error: "Vous devez accepter les conditions de réservation." }),
  // Honeypot: hidden field, must stay empty.
  website: z.string().max(0).optional(),
});

export type BookingRequestInput = z.input<typeof bookingRequestSchema>;
export type BookingRequest = z.output<typeof bookingRequestSchema>;
export type BookingField = keyof BookingRequestInput;
export type BookingFieldErrors = Partial<Record<BookingField, string>>;

/** Fields checked before leaving each wizard step. */
export const stepFields = {
  session: ["service", "hours", "technician"],
  schedule: ["date", "startHour"],
  project: ["projectType", "description", "people", "references"],
  contact: ["name", "email", "phone", "organisation", "vatNumber", "acceptTerms"],
} as const satisfies Record<string, readonly BookingField[]>;

export type StepKey = keyof typeof stepFields;

export function toBookingFieldErrors(error: z.ZodError): BookingFieldErrors {
  const out: BookingFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as BookingField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** Errors for one step only, so the wizard doesn't flag fields the customer hasn't reached yet. */
export function validateStep(step: StepKey, values: Partial<BookingRequestInput>): BookingFieldErrors {
  const shape = Object.fromEntries(stepFields[step].map((f) => [f, true])) as Record<BookingField, true>;
  const parsed = bookingRequestSchema.pick(shape).safeParse(values);
  return parsed.success ? {} : toBookingFieldErrors(parsed.error);
}
