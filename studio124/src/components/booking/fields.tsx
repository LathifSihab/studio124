import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export const inputClasses =
  "w-full rounded-input border border-line-strong bg-bg px-3.5 text-[15px] text-white placeholder:text-text-faint aria-[invalid=true]:border-[#ff8a80]";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="text-[13px] text-[#ff8a80]">
      {message}
    </span>
  );
}

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (aria: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
};

/** Label + control + hint + error, with the ARIA wiring done once. */
export function Field({ id, label, hint, error, className, children }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[13px] text-text-muted">
        {label}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && (
        <span id={`${id}-hint`} className="text-[13px] text-text-subtle">
          {hint}
        </span>
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/** Section title inside a step card. */
export function StepTitle({ number, children }: { number: string; children: ReactNode }) {
  return (
    <h2 className="flex items-baseline gap-4 font-display text-[26px] leading-tight font-extrabold sm:text-[32px]">
      <span className="text-stroke-gold font-black [--stroke:1px]" aria-hidden="true">
        {number}
      </span>
      {children}
    </h2>
  );
}
