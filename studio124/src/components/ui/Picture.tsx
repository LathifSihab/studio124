import Image from "next/image";
import type { CSSProperties } from "react";
import type { ImageAsset } from "@/content/images";
import { cx } from "@/lib/cx";

const placeholderTone = {
  dark: "bg-slot border border-[#444] text-text-subtle",
  "dark-2": "bg-[#3a3a3a] border border-line-strong text-text-subtle",
  "dark-3": "bg-[#3d3d3d] text-[#b0b0b0]",
  paper: "bg-paper-slot-1 text-paper-muted",
  "paper-2": "bg-paper-slot-2 text-paper-muted",
  /** Dark slot without border (framed hero). */
  flat: "bg-slot text-text-subtle",
  /** Video poster on white sections. */
  video: "bg-surface text-text-subtle",
  none: "bg-bg-deep text-[#8f8f8f]",
};

type PictureProps = {
  image: ImageAsset;
  /** `sizes` for next/image — always set it (IMPLEMENTATION.md § 7). */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Placeholder palette: dark sections or white ("paper") sections. */
  tone?: keyof typeof placeholderTone;
  /** Above-the-fold LCP image (hero arch, hero pill). */
  preload?: boolean;
  /** Scale the photo on hover of the closest `.group`. */
  zoom?: boolean;
  /** Extra classes for the placeholder label (e.g. pin it to a corner). */
  labelClassName?: string;
  /** CSS object-position for the photo, to keep the subject in frame on full-bleed crops. */
  objectPosition?: string;
};


/**
 * One picture slot. Renders the photo when `image.src` is set,
 * otherwise a labelled placeholder (the mockup's grey boxes).
 * Size and shape (aspect ratio, radius) come from `className`.
 */
export function Picture({ image, sizes, className, style, tone = "dark", preload, zoom, labelClassName, objectPosition }: PictureProps) {
  if (!image.src) {
    return (
      <div
        data-picture-slot=""
        role={image.alt ? "img" : undefined}
        aria-label={image.alt || undefined}
        aria-hidden={image.alt ? undefined : true}
        className={cx(
          "relative flex items-center justify-center overflow-hidden text-center text-[13px]",
          placeholderTone[tone],
          className,
        )}
        style={style}
      >
        <span aria-hidden="true" className={cx("px-3", labelClassName)}>
          {image.slot}
        </span>
      </div>
    );
  }

  return (
    <div className={cx("relative overflow-hidden", className)} style={style}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : undefined}
        fetchPriority={preload ? "high" : undefined}
        style={objectPosition ? { objectPosition } : undefined}
        className={cx(
          "object-cover",
          zoom && "transition-transform duration-300 ease-out group-hover:scale-[1.03]",
        )}
      />
    </div>
  );
}
