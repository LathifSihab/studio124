import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cx, isExternal } from "@/lib/cx";

type Variant = "primary" | "secondary" | "outline-white" | "outline-gold" | "dark-square";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2.5 font-display uppercase no-underline transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full bg-gold text-ink font-extrabold tracking-[0.06em] hover:bg-gold-hover hover:text-ink",
  secondary:
    "rounded-full border-[1.5px] border-[#5a5a5a] text-white font-bold tracking-[0.06em] hover:border-gold hover:text-gold-hover",
  "outline-white":
    "rounded-full border-[1.5px] border-white text-white font-bold tracking-[0.06em] hover:border-gold-hover hover:text-gold-hover",
  "outline-gold":
    "rounded-full border-[1.5px] border-gold text-gold font-bold tracking-[0.06em] hover:border-gold-hover hover:text-gold-hover",
  "dark-square": "rounded-full bg-ink text-white font-bold tracking-[0.06em] hover:bg-black hover:text-white",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "min-h-14 px-[30px] py-[18px] text-sm", sm: "min-h-11 px-[22px] py-3 text-[13px]" },
  secondary: { md: "min-h-14 px-[30px] py-[18px] text-sm", sm: "min-h-11 px-[22px] py-3 text-[13px]" },
  "outline-white": { md: "min-h-14 px-[30px] py-[18px] text-sm", sm: "min-h-11 px-[22px] py-3 text-[13px]" },
  "outline-gold": { md: "min-h-14 px-[30px] py-[18px] text-sm", sm: "min-h-11 px-[22px] py-3 text-[13px]" },
  "dark-square": { md: "min-h-14 px-[30px] py-[18px] text-sm", sm: "min-h-11 px-[22px] py-3 text-[13px]" },
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cx(base, variants[variant], sizes[variant][size], className);
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
};

/** Link styled as a button. External URLs (booking engine) open in the same tab, as on the live site. */
export function ButtonLink({ href, children, variant = "primary", size = "md", arrow, className }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />}
    </>
  );
  return isExternal(href) ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

/** Gold uppercase text link ending with " →". */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const classes = cx(
    "group/link inline-flex min-h-11 items-center gap-2 self-start font-display text-sm font-bold tracking-[0.06em] uppercase no-underline",
    className,
  );
  const content = (
    <>
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-1">
        →
      </span>
    </>
  );
  return isExternal(href) ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
