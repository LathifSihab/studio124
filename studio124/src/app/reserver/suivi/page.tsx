import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { bookingCopy } from "@/content/booking";
import { site } from "@/content/site";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { PaymentDetails } from "@/components/booking/PaymentDetails";
import { formatEuros, getService, technician } from "@/lib/booking/catalog";
import { getTrackedBooking } from "@/lib/booking/service";
import { formatSession } from "@/lib/booking/time";
import { cx } from "@/lib/cx";

const copy = bookingCopy.tracking;

export const metadata: Metadata = {
  title: "Suivi de votre demande | Studio 124",
  robots: { index: false, follow: false },
};

/** Customer status page, reached from the link in every email (/reserver/suivi?ref=S124-0042&k=…). */
export default function TrackingPage(props: PageProps<"/reserver/suivi">) {
  return (
    <>
      <main>
        <Container className="flex flex-col gap-10 pt-6 pb-24 md:pt-10">
          <Suspense fallback={<p className="text-text-subtle">Chargement…</p>}>
            <Tracking searchParams={props.searchParams} />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </>
  );
}

async function Tracking({ searchParams }: Pick<PageProps<"/reserver/suivi">, "searchParams">) {
  // Request time only: the lookup reads the clock (payment expiry) and the database.
  await connection();
  const query = await searchParams;
  const reference = typeof query.ref === "string" ? query.ref : "";
  const token = typeof query.k === "string" ? query.k : "";
  const justSent = query.envoyee === "1";
  const booking = await getTrackedBooking(reference, token);

  if (!booking) {
    return (
      <div className="flex max-w-[640px] flex-col gap-6">
        <Eyebrow tone="muted">{copy.eyebrow}</Eyebrow>
        <h1 className="font-display text-4xl font-black uppercase">Lien invalide</h1>
        <p className="text-text">{copy.notFound}</p>
        <p className="text-text-muted">
          {site.phone.display} · {site.email}
        </p>
      </div>
    );
  }

  const status = copy.status[booking.status];
  const closed = ["rejected", "cancelled", "expired"].includes(booking.status);

  return (
    <>
      {justSent && (
        <p role="status" className="rounded-input border border-gold/50 bg-gold/[0.08] px-5 py-4 text-gold">
          {copy.sentBanner}
        </p>
      )}

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="muted">{copy.eyebrow}</Eyebrow>
          <h1 className="font-display text-[clamp(36px,7vw,88px)] leading-[0.95] font-black tracking-[-0.02em] uppercase">
            {booking.reference}
          </h1>
        </div>
        <p
          className={cx(
            "rounded-full px-5 py-2.5 font-display text-sm font-extrabold tracking-[0.06em] uppercase",
            booking.status === "confirmed" ? "bg-gold text-ink" : closed ? "border border-line-strong text-text-muted" : "border border-gold text-gold",
          )}
        >
          {status.title}
        </p>
      </div>

      <p className="max-w-[720px] text-lg leading-[1.55] text-text">{status.body}</p>

      {booking.studioMessage && (
        <blockquote className="max-w-[720px] border-l-2 border-gold pl-5">
          <p className="text-xs tracking-[0.12em] text-text-faint uppercase">{copy.studioMessage}</p>
          <p className="mt-2 whitespace-pre-line text-text">{booking.studioMessage}</p>
        </blockquote>
      )}

      {booking.status === "awaiting_payment" && <PaymentDetails booking={booking} />}

      <dl className="grid gap-x-10 gap-y-5 rounded-collage bg-surface p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <dt className="text-xs tracking-[0.12em] text-text-faint uppercase">Formule</dt>
          <dd className="mt-1 font-display text-lg font-bold">
            {booking.service ? getService(booking.service).name : "—"}
            {booking.technician && ` + ${technician.name}`}
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.12em] text-text-faint uppercase">Séance</dt>
          <dd className="mt-1 first-letter:uppercase">
            {formatSession(booking.startsAt, booking.endsAt)} ({booking.hours} h)
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.12em] text-text-faint uppercase">
            {booking.finalAmount != null ? "Montant" : "Montant indicatif"}
          </dt>
          <dd className="mt-1 font-display text-lg font-bold text-gold">
            {formatEuros(booking.finalAmount ?? booking.quoteTotal)}
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.12em] text-text-faint uppercase">Adresse</dt>
          <dd className="mt-1">
            {site.address.street}, {site.address.city} · {site.access}
          </dd>
        </div>
      </dl>

      {closed && (
        <ButtonLink href="/reserver" arrow className="self-start">
          {copy.newRequest}
        </ButtonLink>
      )}
    </>
  );
}
