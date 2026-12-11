"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { rules } from "@/lib/booking/catalog";
import {
  cancelBooking,
  createBlock,
  markPaid,
  rejectRequest,
  saveInternalNote,
  validateRequest,
  type StaffResult,
} from "@/lib/booking/service";
import {
  checkStaffPassword,
  endStaffSession,
  requireStaff,
  staffLoginConfigured,
  startStaffSession,
} from "@/lib/booking/staff-auth";
import { isIsoDate } from "@/lib/booking/time";
import { createRateLimiter } from "@/lib/rate-limit";

/** Returned to the form that called the action (via useActionState). */
export type ActionState = { error?: string; ok?: string };

const loginLimited = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!staffLoginConfigured()) return { error: "Accès non configuré." };
  const h = await headers();
  const ip = h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (loginLimited(ip)) return { error: "Trop de tentatives. Réessayez dans 15 minutes." };
  if (!checkStaffPassword(String(formData.get("password") ?? ""))) return { error: "Mot de passe incorrect." };
  await startStaffSession();
  redirect("/studio");
}

export async function logout(): Promise<void> {
  await endStaffSession();
  redirect("/studio/connexion");
}

// ---------------------------------------------------------------------------------------------

const text = (value: FormDataEntryValue | null) => {
  const s = String(value ?? "").trim();
  return s ? s.slice(0, 2000) : null;
};

function done(result: StaffResult, ok: string): ActionState {
  if (!result.ok) return { error: result.error };
  refresh();
  return { ok };
}

/** "125", "125,50" or "125.50" € → cents. */
function parseEuros(value: FormDataEntryValue | null): number | null {
  const s = String(value ?? "").replace(/\s|€/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  return Math.round(Number(s) * 100);
}

export async function validateAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const amount = parseEuros(formData.get("amount"));
  if (amount === null || amount <= 0) return { error: "Montant invalide (exemple : 150 ou 150,50)." };
  return done(
    await validateRequest(String(formData.get("id")), amount, text(formData.get("message"))),
    "Demande validée : les instructions de paiement sont envoyées.",
  );
}

export async function markPaidAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  return done(await markPaid(String(formData.get("id"))), "Paiement enregistré : la confirmation est envoyée.");
}

export async function rejectAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  return done(await rejectRequest(String(formData.get("id")), text(formData.get("message"))), "Demande refusée.");
}

export async function cancelAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  return done(
    await cancelBooking(String(formData.get("id")), text(formData.get("message")), formData.get("notify") === "on"),
    "Réservation annulée : le créneau est libéré.",
  );
}

export async function noteAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  return done(await saveInternalNote(String(formData.get("id")), text(formData.get("note"))), "Note enregistrée.");
}

const blockSchema = z.object({
  date: z.string().refine(isIsoDate, "Date invalide."),
  startHour: z.coerce.number().int().min(0).max(23),
  hours: z.coerce.number().int().min(1).max(rules.maxHours),
  name: z.string().trim().min(2, "Indiquez un nom ou un motif."),
  note: z.string().trim().max(2000).optional(),
});

export async function blockAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const parsed = blockSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Formulaire invalide." };
  return done(
    await createBlock({ ...parsed.data, note: parsed.data.note || null }),
    "Créneau bloqué.",
  );
}
