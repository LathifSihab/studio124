"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { bookingCopy } from "@/content/booking";
import {
  durationOptions,
  formatEuros,
  getService,
  projectTypes,
  services,
  technician,
  type ProjectType,
  type ServiceId,
} from "@/lib/booking/catalog";
import type { BookingFieldErrors } from "@/lib/booking/schema";
import { addHours, formatLongDate, formatTime } from "@/lib/booking/time";
import { Chip } from "@/components/ui/Chip";
import { cx } from "@/lib/cx";
import { Field, FieldError, inputClasses } from "./fields";

/** Everything the wizard collects. Strings stay strings until the payload is built. */
export type Draft = {
  service?: ServiceId;
  hours: number;
  technician: boolean;
  date?: string;
  startHour?: number;
  projectType?: ProjectType;
  description: string;
  people: string;
  references: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  vatNumber: string;
  acceptTerms: boolean;
  website: string;
};

type StepProps = {
  draft: Draft;
  errors: BookingFieldErrors;
  update: (patch: Partial<Draft>) => void;
};

// ---------------------------------------------------------------------------------------------
// 01 Votre session

export function SessionStep({ draft, errors, update }: StepProps) {
  const copy = bookingCopy.session;
  return (
    <div className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-[13px] text-text-muted">{copy.servicesLegend}</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {services.map((service) => {
            const selected = draft.service === service.id;
            return (
              <label
                key={service.id}
                className={cx(
                  "relative flex cursor-pointer flex-col gap-3 rounded-card border-[1.5px] p-5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
                  selected ? "border-gold bg-gold/[0.06]" : "border-line-strong hover:border-gold/70",
                )}
              >
                <input
                  type="radio"
                  name="service"
                  value={service.id}
                  checked={selected}
                  onChange={() => update({ service: service.id })}
                  className="sr-only"
                />
                <span className="font-display text-lg font-extrabold">{service.name}</span>
                <span className="text-sm leading-[1.5] text-text-muted">{service.body}</span>
                <span className="mt-auto flex flex-col gap-0.5 pt-2">
                  <span className="text-xs tracking-[0.08em] text-text-faint uppercase">{copy.from}</span>
                  <span className="font-display text-2xl font-extrabold text-gold">
                    {formatEuros(service.hourlyRate)}
                    <span className="text-sm font-bold text-text-muted"> {copy.perHour}</span>
                  </span>
                  {"previousHourlyRate" in service && (
                    <span className="text-xs text-text-subtle">
                      {copy.previous} <s>{formatEuros(service.previousHourlyRate)} / h</s>
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
        <FieldError id="service-error" message={errors.service} />
        <p className="text-sm text-text-muted">{copy.included}</p>
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id="hours" label={copy.durationLabel} error={errors.hours}>
          {(aria) => (
            <select
              {...aria}
              value={draft.hours}
              onChange={(e) => update({ hours: Number(e.target.value) })}
              className={cx(inputClasses, "h-12 [color-scheme:dark]")}
            >
              {durationOptions().map((h) => (
                <option key={h} value={h}>
                  {copy.hours(h)}
                </option>
              ))}
            </select>
          )}
        </Field>

        <label
          className={cx(
            "flex cursor-pointer gap-4 rounded-card border-[1.5px] p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
            draft.technician ? "border-gold bg-gold/[0.06]" : "border-line-strong hover:border-gold/70",
          )}
        >
          <input
            type="checkbox"
            checked={draft.technician}
            onChange={(e) => update({ technician: e.target.checked })}
            className="mt-1 size-5 shrink-0 accent-gold"
          />
          <span className="flex flex-col gap-1">
            <span className="flex flex-wrap items-baseline justify-between gap-x-3 font-display font-bold">
              {technician.name}
              <span className="text-sm text-gold">
                + {formatEuros(technician.hourlyRate * draft.hours)}{" "}
                <span className="text-text-subtle">({copy.technicianPrice})</span>
              </span>
            </span>
            <span className="text-sm leading-[1.5] text-text-muted">{technician.body}</span>
          </span>
        </label>
      </div>

      <p className="text-[13px] text-text-subtle">{copy.rushNote}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// 03 Votre projet

export function ProjectStep({ draft, errors, update }: StepProps) {
  const copy = bookingCopy.project;
  return (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="mb-3 text-[13px] text-text-muted">{copy.typeLegend}</legend>
        <div className="flex flex-wrap gap-2.5">
          {projectTypes.map((t) => (
            <Chip key={t} pressed={draft.projectType === t} onClick={() => update({ projectType: t })}>
              {t}
            </Chip>
          ))}
        </div>
        <FieldError id="projectType-error" message={errors.projectType} />
      </fieldset>

      <Field id="description" label={copy.description} hint={copy.descriptionHint} error={errors.description}>
        {(aria) => (
          <textarea
            {...aria}
            rows={5}
            maxLength={2000}
            value={draft.description}
            onChange={(e) => update({ description: e.target.value })}
            className={cx(inputClasses, "resize-y py-3 font-sans")}
          />
        )}
      </Field>

      <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
        <Field id="people" label={copy.people} error={errors.people}>
          {(aria) => (
            <input
              {...aria}
              type="number"
              inputMode="numeric"
              min={1}
              max={50}
              value={draft.people}
              onChange={(e) => update({ people: e.target.value })}
              className={cx(inputClasses, "h-12")}
            />
          )}
        </Field>
        <Field id="references" label={copy.references} hint={copy.referencesHint} error={errors.references}>
          {(aria) => (
            <input
              {...aria}
              type="text"
              maxLength={1000}
              value={draft.references}
              onChange={(e) => update({ references: e.target.value })}
              className={cx(inputClasses, "h-12")}
            />
          )}
        </Field>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// 04 Vos coordonnées

export function ContactStep({ draft, errors, update }: StepProps) {
  const copy = bookingCopy.contact;
  const text = (
    field: "name" | "email" | "phone" | "organisation" | "vatNumber",
    type: string,
    autoComplete: string,
    extra?: { inputMode?: "email" | "tel" },
  ) => (
    <Field id={field} label={copy[field]} error={errors[field]}>
      {(aria) => (
        <input
          {...aria}
          name={field}
          type={type}
          autoComplete={autoComplete}
          {...extra}
          value={draft[field]}
          onChange={(e) => update({ [field]: e.target.value })}
          className={cx(inputClasses, "h-12")}
        />
      )}
    </Field>
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        {text("name", "text", "name")}
        {text("email", "email", "email", { inputMode: "email" })}
        {text("phone", "tel", "tel", { inputMode: "tel" })}
        {text("organisation", "text", "organization")}
        {text("vatNumber", "text", "off")}
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Site web
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={draft.website}
            onChange={(e) => update({ website: e.target.value })}
          />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-[1.5] text-text">
          <input
            id="acceptTerms"
            type="checkbox"
            checked={draft.acceptTerms}
            onChange={(e) => update({ acceptTerms: e.target.checked })}
            aria-invalid={errors.acceptTerms ? true : undefined}
            aria-describedby={errors.acceptTerms ? "acceptTerms-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-gold"
          />
          <span>
            {copy.acceptTerms.before}
            <Link href="/reserver/conditions" target="_blank" className="underline underline-offset-2">
              {copy.acceptTerms.link}
            </Link>
            {copy.acceptTerms.after}
          </span>
        </label>
        <FieldError id="acceptTerms-error" message={errors.acceptTerms} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// 05 Envoi de la demande

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-b border-line pb-5 last:border-b-0">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs tracking-[0.12em] text-text-faint uppercase">{title}</h3>
        <button type="button" onClick={onEdit} className="min-h-11 px-2 text-sm text-gold underline-offset-2 hover:underline">
          {bookingCopy.review.edit}
          <span className="sr-only"> : {title}</span>
        </button>
      </div>
      <div className="text-[15px] leading-[1.6] text-text">{children}</div>
    </div>
  );
}

export function ReviewStep({
  draft,
  start,
  goTo,
}: {
  draft: Draft;
  start: Date | null;
  goTo: (step: number) => void;
}) {
  const copy = bookingCopy.review;
  return (
    <div className="flex flex-col gap-5">
      <p className="text-text-muted">{copy.intro}</p>
      <ReviewBlock title={copy.session} onEdit={() => goTo(0)}>
        {draft.service ? getService(draft.service).name : "—"} · {draft.hours} h
        {draft.technician && ` · ${technician.name}`}
      </ReviewBlock>
      <ReviewBlock title={copy.schedule} onEdit={() => goTo(1)}>
        {start ? (
          <span className="first-letter:uppercase">
            {formatLongDate(start)} · {formatTime(start)} – {formatTime(addHours(start, draft.hours))}
          </span>
        ) : (
          "—"
        )}
      </ReviewBlock>
      <ReviewBlock title={copy.project} onEdit={() => goTo(2)}>
        <strong className="font-semibold text-white">{draft.projectType}</strong>
        {draft.people && ` · ${draft.people} pers.`}
        <span className="mt-1 block whitespace-pre-line text-text-muted">{draft.description}</span>
        {draft.references && <span className="mt-1 block break-words text-text-subtle">{draft.references}</span>}
      </ReviewBlock>
      <ReviewBlock title={copy.contact} onEdit={() => goTo(3)}>
        {draft.name}
        {draft.organisation && ` · ${draft.organisation}`}
        <br />
        {draft.email} · {draft.phone}
        {draft.vatNumber && (
          <>
            <br />
            TVA {draft.vatNumber}
          </>
        )}
      </ReviewBlock>
      <p className="text-[13px] leading-[1.55] text-text-subtle">{copy.afterSubmit}</p>
    </div>
  );
}
