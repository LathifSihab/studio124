import type { Headline } from "@/content/home";
import type { Cta, StripItem } from "@/content/pages";
import { ButtonLink } from "@/components/ui/Button";
import { Container, PaperCaption } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";

type PhotoStripProps = {
  id: string;
  title: Headline;
  items: ReadonlyArray<StripItem>;
  button?: Cta;
};

/** White band with a serif headline and a row of four photos (2×2 on phones). */
export function PhotoStrip({ id, title, items, button }: PhotoStripProps) {
  return (
    <section aria-labelledby={id} className="bg-white py-[72px] text-ink md:py-[100px]">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id={id} className="font-serif text-[clamp(44px,7vw,72px)] leading-[0.95] font-normal">
            {title.lead}
            <em>{title.accent}</em>
            {title.tail}
          </h2>
          {button && (
            <ButtonLink href={button.href} variant="dark-square">
              {button.label}
            </ButtonLink>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.image.slot + i} className="flex flex-col gap-3">
              <Picture
                image={item.image}
                sizes="(min-width: 768px) 25vw, 50vw"
                tone={i % 2 ? "paper-2" : "paper"}
                className={i % 2 ? "aspect-[3/4] md:mt-10" : "aspect-[3/4]"}
              />
              {item.caption && <PaperCaption>{item.caption}</PaperCaption>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
