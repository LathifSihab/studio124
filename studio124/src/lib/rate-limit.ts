/**
 * Best-effort in-memory rate limit per key (usually the client IP).
 * Each server instance — or Cloudflare isolate — keeps its own counts, so this only slows down
 * casual abuse. Use Cloudflare's rate-limiting rules or a shared store for anything stronger.
 */
export function createRateLimiter({ windowMs, max }: { windowMs: number; max: number }) {
  const hits = new Map<string, number[]>();
  return function limited(key: string, now = Date.now()): boolean {
    if (hits.size > 5000) {
      for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > max;
  };
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}
