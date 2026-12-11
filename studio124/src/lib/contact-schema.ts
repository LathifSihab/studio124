import { z } from "zod";

export const projectTypes = ["Shooting photo", "Tournage vidéo", "Podcast", "Communication"] as const;

const REQUIRED = "Ce champ est obligatoire.";

/** Today's date in Brussels as yyyy-mm-dd, so "not in the past" matches the studio's calendar. */
export function todayInBrussels(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Brussels" }).format(now);
}

export const contactSchema = z.object({
  type: z.enum(projectTypes, { error: REQUIRED }),
  name: z.string({ error: REQUIRED }).trim().min(2, REQUIRED).max(120),
  email: z.string({ error: REQUIRED }).trim().min(1, REQUIRED).pipe(z.email("Adresse e-mail invalide.")),
  date: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Date invalide.")
    .refine((v) => !v || v >= todayInBrussels(), "Choisissez une date à venir."),
  message: z.string().trim().max(2000, "2000 caractères maximum.").optional(),
  // Honeypot: hidden field, must stay empty.
  company: z.string().max(0).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
