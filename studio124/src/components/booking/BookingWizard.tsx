"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { bookingCopy } from "@/content/booking";
import { checkSession, type Busy } from "@/lib/booking/availability";
import { rules } from "@/lib/booking/catalog";
import {
  bookingRequestSchema,
  stepFields,
  toBookingFieldErrors,
  validateStep,
  type BookingField,
  type BookingFieldErrors,
  type BookingRequestInput,
  type StepKey,
} from "@/lib/booking/schema";
import { fromLocal } from "@/lib/booking/time";
import { buttonClasses } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { StepTitle } from "./fields";
import { PriceSummary } from "./PriceSummary";
import { ScheduleStep } from "./ScheduleStep";
import { Stepper } from "./Stepper";
import { useNow } from "./useNow";
import { ContactStep, ProjectStep, ReviewStep, SessionStep, type Draft } from "./steps";

const steps = bookingCopy.steps;
const LAST = steps.length - 1;

const initialDraft: Draft = {
  service: "location",
  hours: rules.minHours,
  technician: false,
  description: "",
  people: "",
  references: "",
  name: "",
  email: "",
  phone: "",
  organisation: "",
  vatNumber: "",
  acceptTerms: false,
  website: "",
};

function toPayload(d: Draft): Partial<BookingRequestInput> {
  const optional = (v: string) => (v.trim() ? v : undefined);
  return {
    service: d.service,
    hours: d.hours,
    technician: d.technician,
    date: d.date,
    startHour: d.startHour,
    projectType: d.projectType,
    description: d.description,
    people: d.people.trim() ? Number(d.people) : undefined,
    references: optional(d.references),
    name: d.name,
    email: d.email,
    phone: d.phone,
    organisation: optional(d.organisation),
    vatNumber: optional(d.vatNumber),
    acceptTerms: d.acceptTerms as true,
    website: optional(d.website),
  };
}

/** Wizard step that holds a field, for routing server-side errors back to the right step. */
const stepOfField = (field: BookingField): number =>
  steps.findIndex((s) => s.key !== "review" && (stepFields[s.key as StepKey] as readonly string[]).includes(field));

export function BookingWizard() {
  const router = useRouter();
  // Null until hydrated (no clock reads during prerender), then ticks every minute.
  const now = useNow();
  const [draft, setDraft] = useState<Draft>(initialDraft);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [scheduleKey, setScheduleKey] = useState(0);
  const busy = useRef<Busy[] | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to the step title after each step change (not on first load).
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus();
    form.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [step]);

  const update = useCallback((patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors((e) => {
      const next = { ...e };
      for (const key of Object.keys(patch)) delete next[key as BookingField];
      return next;
    });
    setFormError(null);
  }, []);

  const onBusy = useCallback((value: Busy[] | null) => {
    busy.current = value;
  }, []);

  const start = draft.date !== undefined && draft.startHour !== undefined ? fromLocal(draft.date, draft.startHour) : null;

  function checkStep(index: number): BookingFieldErrors {
    const key = steps[index].key;
    if (key === "review") return {};
    const errs = validateStep(key, toPayload(draft));
    if (key === "schedule" && !errs.date && !errs.startHour && start && now !== null) {
      if (checkSession(start, draft.hours, now, busy.current ?? []) !== "available") {
        errs.startHour = "Ce créneau n'est pas disponible pour cette durée. Choisissez-en un autre.";
      }
    }
    return errs;
  }

  function focusField(field: string) {
    requestAnimationFrame(() => {
      const target =
        form.current?.querySelector<HTMLElement>(`#${field}`) ??
        form.current?.querySelector<HTMLElement>(`[name="${field}"]`) ??
        form.current?.querySelector<HTMLElement>(`#${field}-error`);
      target?.focus();
      target?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  function goTo(index: number) {
    if (index > reached || index === step) return;
    moved.current = true;
    setErrors({});
    setStep(index);
  }

  function next() {
    const errs = checkStep(step);
    if (Object.keys(errs).length) {
      setErrors(errs);
      focusField(Object.keys(errs)[0]);
      return;
    }
    moved.current = true;
    setErrors({});
    setStep(step + 1);
    setReached((r) => Math.max(r, step + 1));
  }

  async function submit() {
    const payload = toPayload(draft);
    const parsed = bookingRequestSchema.safeParse(payload);
    if (!parsed.success) {
      const errs = toBookingFieldErrors(parsed.error);
      const first = Object.keys(errs)[0] as BookingField;
      moved.current = true;
      setErrors(errs);
      setStep(Math.max(0, stepOfField(first)));
      return;
    }

    setSending(true);
    setFormError(null);
    try {
      const response = await fetch("/api/booking/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        trackingPath?: string;
        errors?: BookingFieldErrors;
        error?: string;
      };
      if (response.status === 201 && body.trackingPath) {
        router.push(`${body.trackingPath}${body.trackingPath.includes("?") ? "&" : "?"}envoyee=1`);
        return;
      }
      if (response.status === 400 && body.errors) {
        const first = Object.keys(body.errors)[0] as BookingField;
        moved.current = true;
        setErrors(body.errors);
        setStep(Math.max(0, stepOfField(first)));
      } else if (response.status === 409) {
        // Someone else took the slot meanwhile: back to the calendar with fresh availability.
        moved.current = true;
        setDraft((d) => ({ ...d, startHour: undefined }));
        setErrors({ startHour: body.error });
        setScheduleKey((k) => k + 1);
        setStep(1);
      } else {
        setFormError(body.error ?? bookingCopy.review.error);
      }
    } catch {
      setFormError(bookingCopy.review.error);
    } finally {
      setSending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (step < LAST) next();
    else void submit();
  }

  const current = steps[step];
  const stepProps = { draft, errors, update };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form
        ref={form}
        noValidate
        onSubmit={onSubmit}
        aria-labelledby="step-title"
        className="relative flex min-w-0 scroll-mt-6 flex-col gap-8 rounded-collage bg-surface p-5 sm:p-10"
      >
        <Stepper current={step} reached={reached} onSelect={goTo} />

        <div className="flex flex-col gap-2">
          <p className="text-[13px] tracking-[0.12em] text-text-faint uppercase">
            {bookingCopy.nav.stepOf(step + 1, steps.length)}
          </p>
          <div id="step-title" ref={heading} tabIndex={-1} className="outline-none">
            <StepTitle number={current.number}>{current.title}</StepTitle>
          </div>
        </div>

        {now === null ? (
          <p className="text-text-subtle">{bookingCopy.schedule.loading}</p>
        ) : (
          <>
            {current.key === "session" && <SessionStep {...stepProps} />}
            {current.key === "schedule" && (
              <ScheduleStep
                key={scheduleKey}
                now={now}
                hours={draft.hours}
                date={draft.date}
                startHour={draft.startHour}
                errors={{ date: errors.date, startHour: errors.startHour }}
                onChange={update}
                onBusy={onBusy}
              />
            )}
            {current.key === "project" && <ProjectStep {...stepProps} />}
            {current.key === "contact" && <ContactStep {...stepProps} />}
            {current.key === "review" && <ReviewStep draft={draft} start={start} goTo={goTo} />}
          </>
        )}

        <p role="alert" className="text-sm text-[#ff8a80] empty:hidden">
          {formError ?? ""}
        </p>

        <div className="flex flex-wrap-reverse items-center justify-between gap-4 border-t border-line pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className={buttonClasses("secondary", "sm")}>
              <ArrowLeft size={16} aria-hidden="true" />
              {bookingCopy.nav.back}
            </button>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={sending || now === null}
            className={cx(buttonClasses("primary", "md"), "disabled:cursor-wait disabled:opacity-70")}
          >
            {step === 0
              ? bookingCopy.session.cta
              : step === LAST
                ? sending
                  ? bookingCopy.review.sending
                  : bookingCopy.review.submit
                : bookingCopy.nav.next}
            <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </form>

      <PriceSummary service={draft.service} hours={draft.hours} technician={draft.technician} start={start} now={now} />
    </div>
  );
}
