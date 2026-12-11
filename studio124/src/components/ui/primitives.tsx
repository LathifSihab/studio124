import type { ReactNode } from "react";
import type { Headline } from "@/content/home";
import { cx } from "@/lib/cx";

/** 1320px container, 40px side padding (20px under 640px). */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1320px] px-5 sm:px-10", className)}>{children}</div>;
}

/** Serif italic accent inside a Montserrat headline. */
export function Accent({ children, gold }: { children: ReactNode; gold?: boolean }) {
  return (
    <span className={cx("font-serif font-normal italic normal-case tracking-normal", gold && "text-gold")}>
      {children}
    </span>
  );
}

/** Renders a `Headline` content object: lead + <Accent> + optional tail. */
export function HeadlineText({ value }: { value: Headline }) {
  return (
    <>
      {value.lead}
      <Accent gold={value.gold}>{value.accent}</Accent>
      {value.tail}
    </>
  );
}

export function Eyebrow({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: "gold" | "muted";
  className?: string;
}) {
  return (
    <p
      className={cx(
        "tracking-[0.16em] uppercase",
        tone === "gold" ? "text-[13px] text-gold" : "text-[13px] text-text-muted sm:text-sm",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Caption under photos on white sections. */
export function PaperCaption({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("text-xs tracking-[0.1em] text-paper-muted uppercase", className)}>{children}</p>
  );
}
