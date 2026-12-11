import { slotStatusLabel } from "@/lib/booking/availability";
import { bookingRequestSchema, toBookingFieldErrors } from "@/lib/booking/schema";
import { createRequest } from "@/lib/booking/service";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });

/**
 * POST /api/booking/requests — booking request from the /reserver wizard.
 * 201 { reference, trackingPath } · 400 { errors } · 409 { error } when the slot is gone · 429.
 */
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

  // Honeypot filled in: pretend it worked, store nothing.
  if (body && typeof body === "object" && (body as { website?: unknown }).website) {
    return Response.json({ reference: "S124-0000", trackingPath: "/reserver" }, { status: 201 });
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ errors: toBookingFieldErrors(parsed.error) }, { status: 400 });
  }

  const result = await createRequest(parsed.data);
  if (!result.ok) {
    return Response.json(
      {
        error: `Ce créneau n'est plus disponible (${slotStatusLabel[result.reason].toLowerCase()}). Choisissez-en un autre.`,
        reason: result.reason,
      },
      { status: 409 },
    );
  }

  return Response.json(
    { reference: result.booking.reference, trackingPath: result.trackingPath },
    { status: 201 },
  );
}
