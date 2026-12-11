import { getBusy } from "@/lib/booking/service";
import { addDays, fromLocal, isIsoDate } from "@/lib/booking/time";

const MAX_RANGE_DAYS = 62;

/**
 * GET /api/booking/availability?from=2026-12-01&to=2026-12-31
 * Periods the studio is already held (start/end in epoch ms), with no personal data.
 * The wizard turns them into free slots with the same rules the server applies on submit.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  if (!isIsoDate(from) || !isIsoDate(to) || to < from || addDays(from, MAX_RANGE_DAYS) < to) {
    return Response.json({ error: "Période invalide." }, { status: 400 });
  }
  // A session can start up to 24 h before the range and still overlap it.
  const start = fromLocal(addDays(from, -1), 0)!;
  const end = fromLocal(addDays(to, 2), 0)!;
  const busy = await getBusy(start, end);
  return Response.json({ busy, now: Date.now() }, { headers: { "Cache-Control": "no-store" } });
}
