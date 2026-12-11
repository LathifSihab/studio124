import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import {
  cancelAction,
  markPaidAction,
  noteAction,
  rejectAction,
  validateAction,
} from "@/app/studio/actions";
import { ActionForm } from "@/components/studio/ActionForm";
import { StatusBadge } from "@/components/studio/StatusBadge";
import { PaymentDetails } from "@/components/booking/PaymentDetails";
import { inputClasses } from "@/components/booking/fields";
import { formatEuros, getService, technician } from "@/lib/booking/catalog";
import { trackingUrl } from "@/lib/booking/mail";
import { findOverlaps, getBooking, listBookings, trackingToken } from "@/lib/booking/service";
import { requireStaff } from "@/lib/booking/staff-auth";
import { formatDateTime, formatSession } from "@/lib/booking/time";
import { blockingStatuses } from "@/lib/booking/types";
import { cx } from "@/lib/cx";

export default function BookingDetailPage(props: PageProps<"/studio/demande">) {
  return (
    <Suspense fallback={<p className="text-text-subtle">Chargement…</p>}>
      <Detail searchParams={props.searchParams} />
    </Suspense>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6">
      <dt className="text-sm text-text-faint">{label}</dt>
      <dd className="break-words text-text">{children}</dd>
    </div>
  );
}

function Panel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cx("flex flex-col gap-5 rounded-collage bg-surface p-6 sm:p-8", className)}>
      <h2 className="font-display text-xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

const textareaClasses = cx(inputClasses, "resize-y py-3 font-sans");

async function Detail({ searchParams }: Pick<PageProps<"/studio/demande">, "searchParams">) {
  await requireStaff();
  // Request time only: reads the clock (payment expiry) and the database.
  await connection();
  const { id } = await searchParams;
  const booking = typeof id === "string" ? await getBooking(id) : null;
  if (!booking) notFound();

  const holding = await listBookings(blockingStatuses, "start");
  const overlaps = blockingStatuses.includes(booking.status) ? findOverlaps(booking, holding) : [];
  const link = booking.kind === "request" ? trackingUrl(booking, trackingToken(booking)) : null;
  const euros = ((booking.finalAmount ?? booking.quoteTotal) / 100).toFixed(2).replace(".", ",").replace(/,00$/, "");

  return (
    <>
      <Link href="/studio" className="self-start text-sm">
        ← Toutes les réservations
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-[clamp(40px,7vw,80px)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
            {booking.reference}
          </h1>
          <p className="text-lg text-text first-letter:uppercase">
            {formatSession(booking.startsAt, booking.endsAt)} · {booking.hours} h
          </p>
        </div>
        <StatusBadge status={booking.status} block={booking.kind === "block"} />
      </div>

      {overlaps.length > 0 && (
        <p role="alert" className="rounded-input border border-[#ff8a80] px-5 py-4 text-[#ff8a80]">
          Chevauche : {overlaps.map((o) => o.reference).join(", ")}
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <Panel title={booking.kind === "block" ? "Créneau bloqué" : "Demande"}>
            <dl className="flex flex-col gap-4">
              {booking.kind === "request" && (
                <>
                  <Row label="Formule">
                    {booking.service ? getService(booking.service).name : "—"}
                    {booking.technician && ` + ${technician.name}`}
                  </Row>
                  <Row label="Projet">
                    {booking.projectType}
                    {booking.people ? ` · ${booking.people} pers.` : ""}
                  </Row>
                  <Row label="Description">
                    <span className="whitespace-pre-line">{booking.description}</span>
                  </Row>
                  {booking.references && <Row label="Références">{booking.references}</Row>}
                </>
              )}
              <Row label={booking.kind === "block" ? "Motif" : "Client"}>
                {booking.name}
                {booking.organisation && ` · ${booking.organisation}`}
              </Row>
              {booking.email && (
                <Row label="E-mail">
                  <a href={`mailto:${booking.email}`}>{booking.email}</a>
                </Row>
              )}
              {booking.phone && (
                <Row label="Téléphone">
                  <a href={`tel:${booking.phone.replace(/[^\d+]/g, "")}`}>{booking.phone}</a>
                </Row>
              )}
              {booking.vatNumber && <Row label="TVA">{booking.vatNumber}</Row>}
              <Row label="Reçue le">{formatDateTime(booking.createdAt)}</Row>
              {booking.validatedAt && <Row label="Validée le">{formatDateTime(booking.validatedAt)}</Row>}
              {booking.paidAt && <Row label="Payée le">{formatDateTime(booking.paidAt)}</Row>}
              {booking.closedAt && <Row label="Clôturée le">{formatDateTime(booking.closedAt)}</Row>}
              {booking.studioMessage && (
                <Row label="Message au client">
                  <span className="whitespace-pre-line">{booking.studioMessage}</span>
                </Row>
              )}
              {link && (
                <Row label="Lien de suivi client">
                  <a href={link} className="text-sm break-all">
                    {link}
                  </a>
                </Row>
              )}
            </dl>
          </Panel>

          {booking.kind === "request" && (
            <Panel title="Prix">
              <dl className="flex flex-col gap-2.5 text-sm">
                {booking.quoteLines.map((line) => (
                  <div key={line.label} className="flex justify-between gap-4">
                    <dt className="text-text-muted">
                      {line.label} <span className="text-text-faint">· {line.detail}</span>
                    </dt>
                    <dd className="tabular-nums">{formatEuros(line.amount)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-t border-line pt-3">
                  <dt>Total indicatif</dt>
                  <dd className="tabular-nums">{formatEuros(booking.quoteTotal)}</dd>
                </div>
                {booking.finalAmount != null && (
                  <div className="flex justify-between gap-4 font-display font-bold text-gold">
                    <dt>Montant demandé</dt>
                    <dd className="tabular-nums">{formatEuros(booking.finalAmount)}</dd>
                  </div>
                )}
              </dl>
            </Panel>
          )}

          {booking.status === "awaiting_payment" && <PaymentDetails booking={booking} />}
        </div>

        <div className="flex flex-col gap-6">
          {booking.status === "pending" && (
            <>
              <Panel title="Valider la demande">
                <p className="text-sm text-text-muted">
                  Le client reçoit les instructions de virement et a 24 h pour payer. Le créneau reste bloqué.
                </p>
                <ActionForm action={validateAction} hidden={{ id: booking.id }} submit="Valider et demander le paiement" pending="Envoi…">
                  <label className="flex flex-col gap-2 text-[13px] text-text-muted">
                    Montant à payer (€)
                    <input name="amount" type="text" inputMode="decimal" required defaultValue={euros} className={cx(inputClasses, "h-12 max-w-[200px]")} />
                  </label>
                  <label className="flex flex-col gap-2 text-[13px] text-text-muted">
                    Message au client (facultatif)
                    <textarea name="message" rows={3} maxLength={2000} className={textareaClasses} />
                  </label>
                </ActionForm>
              </Panel>
              <Panel title="Refuser">
                <ActionForm
                  action={rejectAction}
                  hidden={{ id: booking.id }}
                  submit="Refuser la demande"
                  variant="secondary"
                  confirm="Refuser cette demande ? Le client sera prévenu par e-mail."
                >
                  <label className="flex flex-col gap-2 text-[13px] text-text-muted">
                    Motif envoyé au client (facultatif)
                    <textarea name="message" rows={3} maxLength={2000} className={textareaClasses} />
                  </label>
                </ActionForm>
              </Panel>
            </>
          )}

          {(booking.status === "pending" || booking.status === "awaiting_payment") && booking.kind === "request" && (
            <Panel title="Paiement reçu">
              <p className="text-sm text-text-muted">
                Vérifiez le virement ({booking.communication}) puis confirmez : le client reçoit la confirmation.
              </p>
              <ActionForm
                action={markPaidAction}
                hidden={{ id: booking.id }}
                submit="Marquer comme payée"
                variant="outline-gold"
                confirm="Confirmer la réception du paiement ?"
              />
            </Panel>
          )}

          {blockingStatuses.includes(booking.status) && (
            <Panel title="Annuler">
              <ActionForm
                action={cancelAction}
                hidden={{ id: booking.id }}
                submit="Annuler et libérer le créneau"
                variant="secondary"
                confirm="Annuler cette réservation et libérer le créneau ?"
              >
                {booking.kind === "request" && (
                  <>
                    <label className="flex flex-col gap-2 text-[13px] text-text-muted">
                      Message au client (facultatif)
                      <textarea name="message" rows={2} maxLength={2000} className={textareaClasses} />
                    </label>
                    <label className="flex items-center gap-3 text-sm text-text">
                      <input type="checkbox" name="notify" defaultChecked className="size-5 accent-gold" />
                      Prévenir le client par e-mail
                    </label>
                  </>
                )}
              </ActionForm>
            </Panel>
          )}

          <Panel title="Note interne">
            <ActionForm action={noteAction} hidden={{ id: booking.id }} submit="Enregistrer" variant="secondary">
              <label className="sr-only" htmlFor="note">
                Note interne
              </label>
              <textarea id="note" name="note" rows={4} maxLength={2000} defaultValue={booking.internalNote ?? ""} className={textareaClasses} />
            </ActionForm>
          </Panel>
        </div>
      </div>
    </>
  );
}
