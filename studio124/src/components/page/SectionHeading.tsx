import type { ReactNode } from "react";
import type { Headline } from "@/content/home";
import { Eyebrow, HeadlineText } from "@/components/ui/primitives";
import { cx } from "@/lib/cx";

/** Eyebrow + Montserrat headline with a serif accent, optionally centred. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  center,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: Headline;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={cx("flex flex-col gap-3.5", center && "items-center text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="font-display text-[40px] leading-[1.02] font-black tracking-[-0.01em] sm:text-[52px]">
        <HeadlineText value={title} />
      </h2>
      {children}
    </div>
  );
}
