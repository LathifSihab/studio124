"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Chip } from "@/components/ui/Chip";
import {
  contactSchema,
  projectTypes,
  todayInBrussels,
  toFieldErrors,
  type ContactField,
  type FieldErrors,
} from "@/lib/contact-schema";
import { cx } from "@/lib/cx";

type Status = "idle" | "sending" | "success" | "error";
type TextField = Exclude<ContactField, "type" | "company">;

const inputClasses =
  "w-full rounded-input border bg-bg px-3.5 text-[15px] text-white placeholder:text-text-faint aria-[invalid=true]:border-[#ff8a80]";

export function ContactForm() {
  const { form } = home.contact;
  const [type, setType] = useState<(typeof projectTypes)[number]>(projectTypes[0]);
  const [values, setValues] = useState<Record<TextField, string>>({ name: "", email: "", date: "", message: "" });
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const dateInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Unique per instance: visited pages stay mounted (hidden), so the form can exist twice in the DOM.
  const uid = useId();

  // Set the date picker's minimum after hydration (no clock reads during render).
  useEffect(() => {
    if (dateInput.current) dateInput.current.min = todayInBrussels();
  }, []);

  function update(field: TextField, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { type, ...values, company };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = toFieldErrors(parsed.error);
      setErrors(fieldErrors);
      const first = Object.keys(fieldErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.status === 400) {
        const body = (await response.json()) as { errors?: FieldErrors };
        setErrors(body.errors ?? {});
        setStatus("idle");
        return;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
      setValues({ name: "", email: "", date: "", message: "" });
      setType(projectTypes[0]);
    } catch {
      setStatus("error");
    }
  }

  const describedBy = (field: ContactField) => (errors[field] ? `${uid}-${field}-error` : undefined);
  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <span id={`${uid}-${field}-error`} className="text-[13px] text-[#ff8a80]">
        {errors[field]}
      </span>
    ) : null;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-title`}
      className="relative flex min-w-0 flex-[1_1_480px] flex-col gap-[22px] rounded-collage bg-surface p-6 sm:p-10"
    >
      <div className="flex flex-col gap-2">
        <h3 id={`${uid}-title`} className="font-display text-2xl font-extrabold">
          {form.title}
        </h3>
        <p className="text-sm leading-[1.55] text-text-muted">
          {form.requestNote.before}
          <a href={site.bookingUrl} className="underline underline-offset-2">
            {form.requestNote.link}
          </a>
          {form.requestNote.after}
        </p>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-[13px] text-text-muted">{form.legend}</legend>
        <div className="flex flex-wrap gap-2.5">
          {projectTypes.map((t) => (
            <Chip key={t} pressed={type === t} onClick={() => setType(t)}>
              {t}
            </Chip>
          ))}
        </div>
        <input type="hidden" name="type" value={type} />
      </fieldset>

      <div className="flex flex-wrap gap-4">
        <label className="flex flex-[1_1_200px] flex-col gap-2 text-[13px] text-text-muted">
          {form.labels.name}
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={cx(inputClasses, "h-12 border-line-strong")}
          />
          {fieldError("name")}
        </label>
        <label className="flex flex-[1_1_200px] flex-col gap-2 text-[13px] text-text-muted">
          {form.labels.email}
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={cx(inputClasses, "h-12 border-line-strong")}
          />
          {fieldError("email")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-[13px] text-text-muted">
        {form.labels.date}
        <input
          ref={dateInput}
          name="date"
          type="date"
          value={values.date}
          onChange={(e) => update("date", e.target.value)}
          aria-invalid={errors.date ? true : undefined}
          aria-describedby={describedBy("date")}
          className={cx(inputClasses, "h-12 border-line-strong [color-scheme:dark]")}
        />
        {fieldError("date")}
      </label>

      <label className="flex flex-col gap-2 text-[13px] text-text-muted">
        {form.labels.message}
        <textarea
          name="message"
          rows={4}
          maxLength={2000}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
          className={cx(inputClasses, "resize-y border-line-strong py-3 font-sans")}
        />
        {fieldError("message")}
      </label>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Société
          <input
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-14 rounded-full bg-gold font-display text-sm font-extrabold tracking-[0.06em] text-ink uppercase transition-colors hover:bg-gold-hover disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? form.sending : form.submit}
      </button>

      <p role="status" aria-live="polite" className={cx("text-sm empty:hidden", status === "error" ? "text-[#ff8a80]" : "text-gold")}>
        {status === "success" ? form.success : status === "error" ? form.error : ""}
      </p>

      <p className="text-[13px] text-text-subtle">{site.notes}</p>
    </form>
  );
}
