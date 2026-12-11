import "server-only";
import QRCode from "qrcode";
import { bookingCopy } from "@/content/booking";
import { formatEuros } from "@/lib/booking/catalog";
import { bookingConfig } from "@/lib/booking/config";
import { epcPayload } from "@/lib/booking/reference";
import { formatDateTime } from "@/lib/booking/time";
import type { Booking } from "@/lib/booking/types";

const copy = bookingCopy.tracking.payment;

/** Bank-transfer instructions with an EPC QR code ("scan to pay" in Belgian banking apps). */
export async function PaymentDetails({ booking }: { booking: Booking }) {
  const { bank } = bookingConfig();
  const amount = booking.finalAmount ?? booking.quoteTotal;
  const qr = bank.ready
    ? await QRCode.toString(
        epcPayload({
          bic: bank.bic,
          holder: bank.holder,
          iban: bank.iban,
          amountCents: amount,
          communication: booking.communication,
        }),
        { type: "svg", margin: 2, errorCorrectionLevel: "M", color: { dark: "#1c1c1c", light: "#ffffff" } },
      )
    : null;

  const rows: Array<[string, string]> = [
    [copy.amount, formatEuros(amount)],
    [copy.holder, bank.holder],
    [copy.iban, bank.ready ? bank.iban : copy.ibanPending],
    ...(bank.ready && bank.bic ? [[copy.bic, bank.bic] as [string, string]] : []),
    [copy.communication, booking.communication],
    ...(booking.paymentDueAt ? [[copy.dueBy, formatDateTime(booking.paymentDueAt)] as [string, string]] : []),
  ];

  return (
    <section aria-labelledby="payment-title" className="flex flex-col gap-6 rounded-collage border border-gold/50 p-6 sm:p-8">
      <h2 id="payment-title" className="font-display text-2xl font-extrabold">
        {copy.title}
      </h2>
      <div className="flex flex-wrap items-start gap-8">
        <dl className="grid min-w-0 flex-[1_1_320px] grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 text-[15px]">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-text-muted">{label}</dt>
              <dd
                className={
                  label === copy.amount || label === copy.communication
                    ? "font-display font-extrabold break-all text-gold"
                    : "break-all"
                }
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {qr && (
          <figure className="flex flex-col items-center gap-2">
            <div
              className="size-44 overflow-hidden rounded-[12px] bg-white"
              role="img"
              aria-label={copy.qr}
              dangerouslySetInnerHTML={{ __html: qr }}
            />
            <figcaption className="max-w-44 text-center text-xs text-text-subtle">{copy.qr}</figcaption>
          </figure>
        )}
      </div>
      <p className="text-sm text-text-muted">{copy.warning}</p>
    </section>
  );
}
