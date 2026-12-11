import { Play } from "lucide-react";
import { galleryPage, numberOf, type GalleryItem } from "@/content/gallery";
import { ButtonLink } from "@/components/ui/Button";
import { PaperCaption } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/cx";

export function captionOf(item: GalleryItem) {
  return `${numberOf(item.id)} — ${item.caption}`;
}

/** Gold 88px play button centred on a video poster. */
export function PlayButton({ href, small }: { href: string; small?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={galleryPage.playLabel}
      className={cx(
        "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-ink transition-transform hover:scale-105 hover:text-ink",
        small ? "size-16" : "size-[72px] sm:size-[88px]",
      )}
    >
      <Play size={small ? 24 : 30} fill="currentColor" strokeWidth={0} aria-hidden="true" />
    </a>
  );
}

type FigureProps = {
  item: GalleryItem;
  /** Override the item's own aspect ratio (the filtered grid uses 4:5). */
  aspect?: string;
  sizes: string;
  tone?: "paper" | "paper-2";
  showSeriesButton?: boolean;
  className?: string;
};

/** A photo + numbered caption on white. Video items get a play button. */
export function GalleryFigure({ item, aspect, sizes, tone = "paper", showSeriesButton, className }: FigureProps) {
  const isVideo = Boolean(item.videoHref);
  return (
    <figure className={cx("flex flex-col gap-2.5", className)}>
      <div className="relative">
        <Picture
          image={item.image}
          sizes={sizes}
          tone={isVideo ? "video" : tone}
          className="w-full"
          style={{ aspectRatio: aspect ?? item.aspect }}
        />
        {item.videoHref && <PlayButton href={item.videoHref} small />}
      </div>
      <figcaption>
        <PaperCaption>{captionOf(item)}</PaperCaption>
      </figcaption>
      {showSeriesButton && item.seriesHref && (
        <ButtonLink href={item.seriesHref} variant="dark-square" size="sm" className="mt-1 self-start">
          {galleryPage.seriesButton}
          <span className="sr-only"> : {item.caption}</span>
        </ButtonLink>
      )}
    </figure>
  );
}
