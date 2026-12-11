import "server-only";
import { site } from "@/content/site";
import { isValidIban } from "./reference";

/**
 * Booking settings from the environment (see .env.example). Read on each call, not at import:
 * on Cloudflare the variables come from the Worker's bindings.
 */
export function bookingConfig() {
  const env = process.env;
  const dev = env.NODE_ENV !== "production";
  const iban = env.BANK_IBAN?.trim() ?? "";
  return {
    /** Absolute origin for links in emails, e.g. https://booking.studio124.be */
    appUrl: (env.APP_URL ?? (dev ? "http://localhost:3000" : site.url)).replace(/\/$/, ""),
    bank: {
      holder: env.BANK_HOLDER?.trim() || "CEICRP ASBL",
      iban,
      bic: env.BANK_BIC?.trim() || "",
      /** False until a real IBAN is configured: the pages then say "IBAN communiqué par e-mail". */
      ready: isValidIban(iban),
    },
    mail: {
      /** Without a key, emails are printed to the server log instead of being sent. */
      resendApiKey: env.RESEND_API_KEY ?? "",
      from: env.MAIL_FROM ?? "Studio 124 <reservations@studio124.be>",
      replyTo: env.MAIL_REPLY_TO ?? site.email,
      /** Where new-request notifications go. */
      studioInbox: env.BOOKING_NOTIFY_TO ?? site.email,
    },
    staff: {
      /** Dev fallback so the demo works out of the box. Never used in production. */
      password: env.STUDIO_PASSWORD ?? (dev ? "studio124" : ""),
      sessionSecret: env.SESSION_SECRET ?? (dev ? "dev-only-secret-change-me" : ""),
    },
  };
}
