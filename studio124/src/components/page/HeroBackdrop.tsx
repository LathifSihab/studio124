import type { ImageAsset } from "@/content/images";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/cx";

type HeroBackdropProps = {
  image: ImageAsset;
  /** Keeps the subject in frame on narrow or wide crops, e.g. "70% center". */
  objectPosition?: string;
  /**
   * Where the text sits, so the scrim darkens that side:
   * "bottom" for bottom-aligned copy, "left" for copy in a left column (bottom on mobile).
   */
  focus?: "bottom" | "left";
};

/**
 * Full-bleed photo behind a full-screen hero: slow zoom-in on load, plus scrims that keep
 * the floating header and the hero copy readable on bright photos (the white cyclorama).
 * Render it first inside a `relative isolate` section.
 */
export function HeroBackdrop({ image, objectPosition, focus = "bottom" }: HeroBackdropProps) {
  return (
    <>
      <div className="absolute inset-0 -z-10 animate-hero-zoom">
        <Picture
          image={image}
          sizes="100vw"
          preload
          tone="none"
          objectPosition={objectPosition}
          className="size-full"
        />
      </div>
      {/* Overall dim, then a top band for the header and a deep bottom fade into the page. */}
      <div aria-hidden="true" className={cx("absolute inset-0 -z-10", focus === "left" ? "bg-bg-deep/20" : "bg-bg-deep/35")} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-bg-deep/80 to-transparent" />
      <div
        aria-hidden="true"
        className={cx(
          "absolute inset-x-0 bottom-0 -z-10 bg-linear-to-t from-bg via-bg-deep/75 to-transparent",
          focus === "left" ? "h-[85%] lg:h-1/2" : "h-[80%]",
        )}
      />
      {focus === "left" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden bg-linear-to-r from-bg-deep/90 via-bg-deep/40 to-transparent lg:block"
        />
      )}
      {/* Fine grain keeps the dark gradients from banding on large screens. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-overlay"
      />
    </>
  );
}

/** Animated "scroll down" hint at the foot of a full-screen hero. Decorative. */
export function ScrollCue({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        "flex items-center gap-3 font-display text-[11px] font-semibold tracking-[0.22em] text-text-muted uppercase",
        className,
      )}
    >
      <span className="relative block h-10 w-px overflow-hidden bg-white/15">
        <span className="absolute inset-0 animate-scroll-cue bg-gold" />
      </span>
      Défiler
    </div>
  );
}
