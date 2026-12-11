import { categories, galleryItems, galleryPage, type FilterKey } from "@/content/gallery";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { EditorialLayout } from "./EditorialLayout";
import { GalleryFigure } from "./GalleryFigure";

type Props = {
  active: FilterKey;
  /** Omitted in the prerendered fallback (chips render but do nothing until hydrated). */
  onSelect?: (key: FilterKey) => void;
};

function FilterBar({ active, onSelect }: Props) {
  return (
    <div className="sticky top-0 z-10 border-y border-line bg-bg">
      <Container className="py-3 sm:py-4">
        <div role="group" aria-label={galleryPage.filterLabel} className="flex flex-wrap items-center gap-2.5">
          {categories.map((c) => (
            <Chip key={c.key} pressed={active === c.key} onClick={onSelect && (() => onSelect(c.key))}>
              {c.label}
            </Chip>
          ))}
        </div>
      </Container>
    </div>
  );
}

function FilteredGrid({ active }: { active: Exclude<FilterKey, "tout"> }) {
  const items = galleryItems.filter((i) => i.categories.includes(active));
  if (items.length === 0) {
    return <p className="py-10 text-center text-base text-paper-body">{galleryPage.empty}</p>;
  }
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-4 gap-y-10">
      {items.map((item, index) => (
        <GalleryFigure
          key={item.id}
          item={item}
          aspect="4 / 5"
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          tone={index % 2 ? "paper-2" : "paper"}
          showSeriesButton
        />
      ))}
    </div>
  );
}

/** Filter bar + white editorial body. Pure view: state lives in GalleryBrowser. */
export function GalleryView({ active, onSelect }: Props) {
  const count =
    active === "tout" ? galleryItems.length : galleryItems.filter((i) => i.categories.includes(active)).length;
  const label = categories.find((c) => c.key === active)?.label ?? "";

  // Wrapper bounds the sticky filter bar to the gallery body.
  return (
    <div>
      <FilterBar active={active} onSelect={onSelect} />
      <p role="status" aria-live="polite" className="sr-only">
        {active === "tout" ? "" : `${label} : ${count} projet${count > 1 ? "s" : ""}`}
      </p>

      <section aria-labelledby="galerie-intro" className="bg-white py-[72px] text-ink md:pt-[100px] md:pb-[110px]">
        <Container className="flex flex-col gap-16 md:gap-24">
          <div className="flex flex-col items-center gap-7 text-center">
            <Picture image={galleryPage.introImage} sizes="200px" tone="paper-2" className="size-[200px]" />
            <h2 id="galerie-intro" className="font-serif text-[clamp(48px,6vw,92px)] leading-[0.95] font-normal">
              {galleryPage.heading.lead}
              <em>{galleryPage.heading.accent}</em>
              {galleryPage.heading.tail}
            </h2>
            <div className="flex max-w-[760px] flex-wrap gap-x-10 gap-y-4 text-left text-[15px] leading-[1.65] text-paper-body">
              {galleryPage.paragraphs.map((p) => (
                <p key={p} className="flex-[1_1_300px]">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Re-keyed on every change so the fade-in replays (off under reduced motion). */}
          <div key={active} className="flex animate-fade-in flex-col gap-16 md:gap-24">
            {active === "tout" ? <EditorialLayout /> : <FilteredGrid active={active} />}
          </div>
        </Container>
      </section>
    </div>
  );
}
