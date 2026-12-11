import { bookingCopy } from "@/content/booking";
import { formatEuros, getService, type ServiceId } from "@/lib/booking/catalog";
import { quote } from "@/lib/booking/pricing";
import { addHours, formatLongDate, formatTime } from "@/lib/booking/time";

const copy = bookingCopy.summary;

type PriceSummaryProps = {
  service?: ServiceId;
  hours: number;
  technician: boolean;
  start: Date | null;
  now: number | null;
};

/** Live summary panel next to the wizard. Indicative: the server recomputes the price on submit. */
export function PriceSummary({ service, hours, technician, start, now }: PriceSummaryProps) {
  const q = service && now !== null ? quote({ service, hours, technician, start }, now) : null;
  return (
    <aside
      aria-labelledby="summary-title"
      className="flex flex-col gap-5 rounded-collage border border-line bg-bg-deep p-6 sm:p-8 lg:sticky lg:top-6"
    >
      <h2 id="summary-title" className="font-display text-xl font-extrabold">
        {copy.title}
      </h2>

      <div className="flex flex-col gap-1 border-b border-line pb-5">
        <p className="font-display text-lg font-bold">{service ? getService(service).name : "—"}</p>
        {service && (
          <p className="text-sm text-text-muted">
            {formatEuros(getService(service).hourlyRate)} / h · {hours} h
          </p>
        )}
        <p className="mt-2 text-sm text-text">
          {start ? (
            <>
              <span className="first-letter:uppercase">{formatLongDate(start)}</span>
              <br />
              {formatTime(start)} – {formatTime(addHours(start, hours))}
            </>
          ) : (
            <span className="text-text-subtle">{copy.dateMissing}</span>
          )}
        </p>
      </div>

      <dl className="flex flex-col gap-2.5 text-sm" aria-live="polite">
        {q?.lines.map((line) => (
          <div key={line.label} className="flex justify-between gap-4">
            <dt className="text-text-muted">
              {line.label}
              <span className="block text-xs text-text-faint">{line.detail}</span>
            </dt>
            <dd className="tabular-nums">{formatEuros(line.amount)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4">
          <dt className="text-text-muted">{copy.included}</dt>
          <dd>{copy.includedValue}</dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <dt className="font-display font-bold">{copy.total}</dt>
          <dd className="font-display text-2xl font-extrabold text-gold tabular-nums">
            {q ? formatEuros(q.total) : "—"}
          </dd>
        </div>
      </dl>

      <p className="inline-flex self-start rounded-full border border-gold/60 px-3.5 py-1.5 text-xs tracking-[0.08em] text-gold uppercase">
        {copy.validation}
      </p>
      <p className="text-[13px] leading-[1.5] text-text-subtle">{copy.note}</p>
    </aside>
  );
}
