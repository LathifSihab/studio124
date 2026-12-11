import { contactSchema, toFieldErrors } from "@/lib/contact-schema";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

/**
 * POST /api/contact — slot request from the home page form.
 * Demo: validates and logs the request. Production: send it to CONTACT_TO through a
 * transactional email provider (Resend, Postmark…), see IMPLEMENTATION.md § 8.
 */

const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: "Trop de demandes. Réessayez dans quelques minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked, drop it silently.
  if (body && typeof body === "object" && "company" in body && (body as { company?: unknown }).company) {
    return Response.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ errors: toFieldErrors(parsed.error) }, { status: 400 });
  }

  const { company: _honeypot, ...data } = parsed.data;
  void _honeypot;
  console.info("[contact] nouvelle demande", { ...data, receivedAt: new Date().toISOString() });

  return Response.json({ ok: true });
}
