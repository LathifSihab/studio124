import { galleryItems, galleryPage } from "@/content/gallery";
import { site } from "@/content/site";
import { PaperCaption } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { GalleryFigure, PlayButton, captionOf } from "./GalleryFigure";

const span = { 3: "md:col-span-3", 4: "md:col-span-4", 5: "md:col-span-5" } as const;

/** The fixed "Tout" layout: three-up row, quote + two series, video block. Driven by gallery data. */
export function EditorialLayout() {
  const row = galleryItems.filter((i) => i.featured === "row");
  const series = galleryItems.filter((i) => i.featured === "series");
  const video = galleryItems.find((i) => i.featured === "video");

  return (
    <>
      <div className="grid items-end gap-x-4 gap-y-10 md:grid-cols-12">
        {row.map((item, index) => (
          <GalleryFigure
            key={item.id}
            item={item}
            sizes="(min-width: 768px) 40vw, 100vw"
            tone={index % 2 ? "paper-2" : "paper"}
            className={span[item.span ?? 4]}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-10">
        <blockquote className="flex-[1_1_360px] font-display text-2xl leading-[1.25] font-extrabold sm:text-[30px]">
          <p>{galleryPage.quote}</p>
        </blockquote>
        <div className="flex flex-[2_1_560px] flex-wrap gap-x-5 gap-y-10">
          {series.map((item, index) => (
            <GalleryFigure
              key={item.id}
              item={item}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              tone={index % 2 ? "paper" : "paper-2"}
              showSeriesButton
              className="flex-[1_1_260px] gap-3.5"
            />
          ))}
        </div>
      </div>

      {video && (
        <figure className="flex flex-col gap-3.5">
          <div className="relative">
            <Picture
              image={video.image}
              sizes="(min-width: 1320px) 1240px, 100vw"
              tone="video"
              className="aspect-[16/9] w-full sm:aspect-[16/7]"
            />
            {video.videoHref && <PlayButton href={video.videoHref} />}
          </div>
          <figcaption className="flex flex-wrap justify-between gap-3">
            <PaperCaption>{captionOf(video)}</PaperCaption>
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.1em] text-ink uppercase hover:text-paper-muted"
            >
              {galleryPage.videoLink} <span aria-hidden="true">→</span>
            </a>
          </figcaption>
        </figure>
      )}
    </>
  );
}
