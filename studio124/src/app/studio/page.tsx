import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { logout, blockAction } from "@/app/studio/actions";
import { studioCopy } from "@/content/booking";
import { ActionForm } from "@/components/studio/ActionForm";
import { StatusBadge } from "@/components/studio/StatusBadge";
import { inputClasses } from "@/components/booking/fields";
import { formatEuros, getService, rules } from "@/lib/booking/catalog";
import { getStaffOverview } from "@/lib/booking/service";
import { requireStaff } from "@/lib/booking/staff-auth";
import { formatDateTime, formatHour, formatTime, toLocal } from "@/lib/booking/time";
import type { Booking } from "@/lib/booking/types";
import { cx } from "@/lib/cx";

const views = [
  { key: "a-traiter", label: "À traiter", match: (b: Booking) => b.status === "pending" },
  { key: "paiement", label: "Paiement attendu", match: (b: Booking) => b.status === "awaiting_payment" },
  {
    key: "a-venir",
    label: "Confirmées à venir",
    match: (b: Booking, now: number) => b.status === "confirmed" && b.endsAt.getTime() >= now,
  },
  {
    key: "archives",
    label: "Archives",
    match: (b: Booking, now: number) =>
      ["rejected", "cancelled", "expired"].includes(b.status) || (b.status === "confirmed" && b.endsAt.getTime() < now),
  },
] as const;

type ViewKey = (typeof views)[number]["key"];

export default function StudioDashboardPage(props: PageProps<"/studio">) {
  return (
    <Suspense fallback={<p className="text-text-subtle">Chargement…</p>}>
      <Dashboard searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/studio">, "searchParams">) {
  await requireStaff();
  // Request time only: the overview reads the clock and the database.
  await connection();
  const query = await searchParams;
  const viewKey = (views.some((v) => v.key === query.vue) ? query.vue : "a-traiter") as ViewKey;
  const view = views.find((v) => v.key === viewKey)!;

  const { bookings: all, now } = await getStaffOverview();
  const rows = all.filter((b) => view.match(b, now));
  if (viewKey === "archives") rows.reverse();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-[clamp(40px,7vw,88px)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
          Réservations
        </h1>
        <form action={logout}>
          <button type="submit" className="min-h-11 text-sm text-text-muted underline underline-offset-2 hover:text-gold-hover">
            {studioCopy.logout}
          </button>
        </form>
      </div>

      <nav aria-label="Vues">
        <ul className="flex flex-wrap gap-2.5">
          {views.map((v) => {
            const count = all.filter((b) => v.match(b, now)).length;
            const active = v.key === viewKey;
            return (
              <li key={v.key}>
                <Link
                  href={`/studio?vue=${v.key}`}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm no-underline",
                    active ? "bg-gold font-semibold text-ink hover:text-ink" : "border border-line-button text-white hover:border-gold hover:text-white",
                  )}
                >
                  {v.label}
                  {v.key !== "archives" && <span className="tabular-nums opacity-80">{count}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {rows.length === 0 ? (
        <p className="rounded-collage bg-surface p-8 text-text-muted">Rien ici pour l&apos;instant.</p>
      ) : (
        <div className="overflow-x-auto rounded-collage bg-surface">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="text-xs tracking-[0.1em] text-text-faint uppercase">
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-4 font-normal">Réf.</th>
                <th scope="col" className="px-5 py-4 font-normal">Séance</th>
                <th scope="col" className="px-5 py-4 font-normal">Client</th>
                <th scope="col" className="px-5 py-4 font-normal">Formule</th>
                <th scope="col" className="px-5 py-4 text-right font-normal">Montant</th>
                <th scope="col" className="px-5 py-4 font-normal">Statut</th>
                <th scope="col" className="px-5 py-4 font-normal">Reçue</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((b) => (
                <tr key={b.id} className="border-b border-line last:border-b-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-4 font-display font-bold">
                    <Link href={`/studio/demande?id=${b.id}`}>{b.reference}</Link>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    {formatDateTime(b.startsAt)} – {formatTime(b.endsAt)}
                    <span className="block text-xs text-text-faint">{b.hours} h</span>
                  </td>
                  <td className="px-5 py-4">
                    {b.name}
                    {b.organisation && <span className="block text-xs text-text-faint">{b.organisation}</span>}
                  </td>
                  <td className="px-5 py-4">
                    {b.service ? getService(b.service).name : "—"}
                    {b.technician && <span className="block text-xs text-text-faint">+ technicien</span>}
                  </td>
                  <td className="px-5 py-4 text-right tabular-nums">
                    {b.kind === "block" ? "—" : formatEuros(b.finalAmount ?? b.quoteTotal)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={b.status} block={b.kind === "block"} />
                    {b.status === "awaiting_payment" && b.paymentDueAt && (
                      <span className="mt-1 block text-xs text-text-faint">avant {formatDateTime(b.paymentDueAt)}</span>
                    )}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-text-muted">{formatDateTime(b.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <section aria-labelledby="block-title" className="flex max-w-[860px] flex-col gap-5 rounded-collage border border-line p-6 sm:p-8">
        <div className="flex flex-col gap-1">
          <h2 id="block-title" className="font-display text-2xl font-extrabold">
            Bloquer un créneau
          </h2>
          <p className="text-sm text-text-muted">
            Réservation par téléphone, entretien, événement privé… Le créneau disparaît du calendrier public.
          </p>
        </div>
        <ActionForm action={blockAction} submit="Bloquer" pending="Enregistrement…">
          <div className="grid gap-4 sm:grid-cols-4">
            <label className="flex flex-col gap-2 text-[13px] text-text-muted">
              Date
              <input name="date" type="date" required defaultValue={toLocal(now).date} className={cx(inputClasses, "h-12 [color-scheme:dark]")} />
            </label>
            <label className="flex flex-col gap-2 text-[13px] text-text-muted">
              Début
              <select name="startHour" defaultValue={10} className={cx(inputClasses, "h-12 [color-scheme:dark]")}>
                {Array.from({ length: 24 }, (_, h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-[13px] text-text-muted">
              Durée (h)
              <input name="hours" type="number" min={1} max={rules.maxHours} defaultValue={2} required className={cx(inputClasses, "h-12")} />
            </label>
            <label className="flex flex-col gap-2 text-[13px] text-text-muted">
              Nom ou motif
              <input name="name" type="text" required className={cx(inputClasses, "h-12")} />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-[13px] text-text-muted">
            Note interne (facultatif)
            <input name="note" type="text" maxLength={2000} className={cx(inputClasses, "h-12")} />
          </label>
        </ActionForm>
      </section>
    </>
  );
}
