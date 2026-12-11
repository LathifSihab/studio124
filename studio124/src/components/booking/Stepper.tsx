import { Check } from "lucide-react";
import { bookingCopy } from "@/content/booking";
import { cx } from "@/lib/cx";

type StepperProps = {
  current: number;
  /** Highest step reached; earlier steps can be revisited. */
  reached: number;
  onSelect: (index: number) => void;
};

/** 01 Session · 02 Horaire · 03 Projet · 04 Contact · 05 Envoi */
export function Stepper({ current, reached, onSelect }: StepperProps) {
  return (
    <nav aria-label="Étapes de la réservation">
      <ol className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {bookingCopy.steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          const reachable = index <= reached && !active;
          return (
            <li key={step.key}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                disabled={!reachable}
                aria-current={active ? "step" : undefined}
                className={cx(
                  "flex min-h-11 w-full flex-col gap-1.5 border-t-2 pt-2.5 text-left transition-colors disabled:cursor-default",
                  active ? "border-gold" : done ? "border-gold/50" : "border-line-strong",
                  reachable && "hover:border-gold-hover",
                )}
              >
                <span
                  className={cx(
                    "flex items-center gap-1.5 font-display text-xs font-extrabold tracking-[0.08em]",
                    active || done ? "text-gold" : "text-text-faint",
                  )}
                >
                  {done ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : step.number}
                  <span className="sr-only">{done ? " (terminée)" : ""}</span>
                </span>
                <span
                  className={cx(
                    "hidden text-[13px] sm:block",
                    active ? "font-semibold text-white" : "text-text-subtle",
                  )}
                >
                  {step.short}
                </span>
                <span className="sr-only sm:hidden">{step.short}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
