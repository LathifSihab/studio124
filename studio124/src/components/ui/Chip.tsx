import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ChipProps = {
  pressed: boolean;
  onClick?: () => void;
  children: ReactNode;
};

/** Pill toggle button (`aria-pressed`). Used by the gallery filters and the contact form. */
export function Chip({ pressed, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cx(
        "inline-flex min-h-11 items-center rounded-full px-5 font-sans text-sm transition-colors duration-150",
        pressed
          ? "border border-transparent bg-gold font-semibold text-ink"
          : "border border-line-button bg-transparent text-white hover:border-gold",
      )}
    >
      {children}
    </button>
  );
}
