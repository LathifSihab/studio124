import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { bookingConfig } from "./config";

/**
 * Staff access for /studio: one shared password (STUDIO_PASSWORD), then an HMAC-signed,
 * HTTP-only cookie valid 12 hours. Enough for a small team; swap for per-person accounts later.
 */
const COOKIE = "s124_staff";
const TTL_SECONDS = 12 * 60 * 60;

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function staffLoginConfigured(): boolean {
  const { password, sessionSecret } = bookingConfig().staff;
  return Boolean(password && sessionSecret);
}

export function checkStaffPassword(candidate: string): boolean {
  const { password } = bookingConfig().staff;
  return Boolean(password) && safeEqual(candidate, password);
}

/** Call from a Server Action or Route Handler only (sets a cookie). */
export async function startStaffSession(): Promise<void> {
  const { sessionSecret } = bookingConfig().staff;
  const expires = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  (await cookies()).set(COOKIE, `${expires}.${sign(String(expires), sessionSecret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL_SECONDS,
  });
}

export async function endStaffSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function isStaff(): Promise<boolean> {
  // Read the cookie first: it makes the caller request-time. Checking the secret first would let a build
  // without SESSION_SECRET (Cloudflare secrets exist only at runtime) prerender the login redirect.
  const value = (await cookies()).get(COOKIE)?.value;
  const { sessionSecret } = bookingConfig().staff;
  if (!sessionSecret) return false;
  if (!value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature || !safeEqual(signature, sign(expires, sessionSecret))) return false;
  return Number(expires) * 1000 > Date.now();
}

/** Guard for every staff page and Server Action: Server Actions are reachable by direct POST. */
export async function requireStaff(): Promise<void> {
  if (!(await isStaff())) redirect("/studio/connexion");
}
