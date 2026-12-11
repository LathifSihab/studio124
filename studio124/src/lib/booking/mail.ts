import "server-only";
import { site } from "@/content/site";
import { formatEuros, getService, technician } from "./catalog";
import { bookingConfig } from "./config";
import { formatDateTime, formatSession } from "./time";
import type { Booking } from "./types";

type Mail = { to: string; subject: string; text: string };

/** Sends through Resend when RESEND_API_KEY is set; otherwise prints the email to the server log. */
async function send(mail: Mail): Promise<void> {
  const { resendApiKey, from, replyTo } = bookingConfig().mail;
  if (!resendApiKey) {
    console.info(`\n[booking:mail] → ${mail.to}\nObjet : ${mail.subject}\n\n${mail.text}\n`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [mail.to],
      reply_to: replyTo,
      subject: mail.subject,
      text: mail.text,
      html: toHtml(mail.text),
    }),
  });
  if (!response.ok) {
    console.error("[booking:mail] sending failed", response.status, await response.text().catch(() => ""));
  }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Plain, readable HTML version: paragraphs, links made clickable. */
function toHtml(text: string): string {
  const body = text
    .split(/\n{2,}/)
    .map((para) =>
      `<p>${escapeHtml(para)
        .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')
        .replace(/\n/g, "<br>")}</p>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1c1c1c;max-width:560px">${body}</div>`;
}

export function trackingUrl(booking: Booking, accessToken: string): string {
  return `${bookingConfig().appUrl}/reserver/suivi?ref=${booking.reference}&k=${encodeURIComponent(accessToken)}`;
}

function sessionSummary(b: Booking): string {
  const lines = [
    `Référence : ${b.reference}`,
    `Formule : ${b.service ? getService(b.service).name : "—"}${b.technician ? ` + ${technician.name}` : ""}`,
    `Séance : ${formatSession(b.startsAt, b.endsAt)} (${b.hours} h)`,
  ];
  return lines.join("\n");
}

const signature = `Studio 124\n${site.address.street}, ${site.address.city}\n${site.phone.display} · ${site.email}`;

export function mailRequestReceived(b: Booking, link: string) {
  if (!b.email) return Promise.resolve();
  return send({
    to: b.email,
    subject: `Demande reçue — ${b.reference}`,
    text: `Bonjour ${b.name},

Merci ! Nous avons bien reçu votre demande de réservation. Le créneau est mis de côté pendant que nous examinons votre projet.

${sessionSummary(b)}
Montant indicatif : ${formatEuros(b.quoteTotal)}

Nous revenons vers vous rapidement. Si votre demande est validée, vous recevrez les instructions de paiement par virement. La réservation est confirmée à réception du paiement.

Suivre votre demande : ${link}

${signature}`,
  });
}

export function mailStudioNewRequest(b: Booking) {
  const { studioInbox } = bookingConfig().mail;
  return send({
    to: studioInbox,
    subject: `Nouvelle demande ${b.reference} — ${formatDateTime(b.startsAt)}`,
    text: `${sessionSummary(b)}
Montant indicatif : ${formatEuros(b.quoteTotal)}

Client : ${b.name}${b.organisation ? ` (${b.organisation})` : ""}
E-mail : ${b.email}
Téléphone : ${b.phone}
Projet : ${b.projectType}${b.people ? ` · ${b.people} pers.` : ""}

${b.description ?? ""}
${b.references ? `\nRéférences : ${b.references}\n` : ""}
Traiter la demande : ${bookingConfig().appUrl}/studio/demande?id=${b.id}`,
  });
}

export function mailPaymentInstructions(b: Booking, link: string) {
  if (!b.email || b.finalAmount == null || !b.paymentDueAt) return Promise.resolve();
  const { bank } = bookingConfig();
  const bankLines = bank.ready
    ? `Bénéficiaire : ${bank.holder}\nIBAN : ${bank.iban}${bank.bic ? `\nBIC : ${bank.bic}` : ""}`
    : `Bénéficiaire : ${bank.holder}\nIBAN : communiqué par le studio`;
  return send({
    to: b.email,
    subject: `Votre réservation est validée — paiement ${b.reference}`,
    text: `Bonjour ${b.name},

Bonne nouvelle : votre demande est validée.
${b.studioMessage ? `\n${b.studioMessage}\n` : ""}
${sessionSummary(b)}

Pour confirmer la réservation, faites un virement de ${formatEuros(b.finalAmount)} avant le ${formatDateTime(b.paymentDueAt)} :

${bankLines}
Communication : ${b.communication}

Utilisez exactement cette communication structurée : elle nous permet de relier votre paiement à votre réservation. Sans paiement dans ce délai, le créneau est libéré.

Le QR code de paiement est sur votre page de suivi : ${link}

${signature}`,
  });
}

export function mailConfirmed(b: Booking, link: string) {
  if (!b.email) return Promise.resolve();
  return send({
    to: b.email,
    subject: `Réservation confirmée — ${b.reference}`,
    text: `Bonjour ${b.name},

Paiement reçu : votre réservation est confirmée.

${sessionSummary(b)}

Adresse : ${site.address.street}, ${site.address.city} (${site.access.toLowerCase()}).
Merci d'arriver 15 minutes avant le début de la séance.

Bon à savoir :
- Tout dépassement de l'horaire réservé est facturé comme une heure supplémentaire.
- Toute réservation confirmée est ferme et définitive.
- En cas de dégradation ou de casse, le studio peut facturer la réparation ou le remplacement du matériel.

Votre réservation : ${link}

À bientôt,
${signature}`,
  });
}

export function mailRejected(b: Booking) {
  if (!b.email) return Promise.resolve();
  return send({
    to: b.email,
    subject: `Votre demande ${b.reference}`,
    text: `Bonjour ${b.name},

Merci pour votre demande. Malheureusement, nous ne pouvons pas l'accepter pour ce créneau.
${b.studioMessage ? `\n${b.studioMessage}\n` : ""}
${sessionSummary(b)}

N'hésitez pas à proposer une autre date sur ${bookingConfig().appUrl}/reserver ou à nous appeler au ${site.phone.display}.

${signature}`,
  });
}

export function mailCancelled(b: Booking) {
  if (!b.email) return Promise.resolve();
  return send({
    to: b.email,
    subject: `Réservation annulée — ${b.reference}`,
    text: `Bonjour ${b.name},

Votre réservation a été annulée.
${b.studioMessage ? `\n${b.studioMessage}\n` : ""}
${sessionSummary(b)}

Pour toute question : ${site.phone.display} · ${site.email}

${signature}`,
  });
}
