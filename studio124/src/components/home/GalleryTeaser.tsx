import { home } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container, PaperCaption } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";

/** White gallery teaser: serif headline + asymmetric 5/4/3 grid. */
export function GalleryTeaser() {
  const { teaser } = home;
  const [portrait, mode, produit] = teaser.items;

  return (
    <section aria-labelledby="teaser-title" className="bg-white py-[72px] text-ink md:py-[110px]">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="teaser-title" className="font-serif text-[clamp(48px,9vw,84px)] leading-[0.95] font-normal">
            {/* The whole headline is serif here: the accent is just italic. */}
            {teaser.title.lead}
            <em>{teaser.title.accent}</em>
          </h2>
          <ButtonLink href={teaser.button.href} variant="dark-square">
            {teaser.button.label}
          </ButtonLink>
        </div>

        <div className="grid items-end gap-4 md:grid-cols-12">
          <figure className="md:col-span-5">
            <Picture
              image={portrait.image}
              sizes="(min-width: 768px) 40vw, 100vw"
              tone="paper"
              className="aspect-[4/5]"
            />
          </figure>
          <figure className="flex flex-col gap-3 md:col-span-4">
            <Picture image={mode.image} sizes="(min-width: 768px) 33vw, 100vw" tone="paper-2" className="aspect-[4/3]" />
            <PaperCaption>{mode.caption}</PaperCaption>
          </figure>
          <figure className="flex flex-col gap-3 md:col-span-3">
            <Picture image={produit.image} sizes="(min-width: 768px) 25vw, 100vw" tone="paper" className="aspect-[3/4]" />
            <PaperCaption>{produit.caption}</PaperCaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}

