import { home } from "@/content/home";
import type { ImageAsset } from "@/content/images";
import { TextLink } from "@/components/ui/Button";
import { Container, Eyebrow, HeadlineText } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";

type Space = {
  title: string;
  price?: string;
  description: string;
  image: ImageAsset;
  cta: { label: string; href: string };
};

function SpaceCard({ space }: { space: Space }) {
  return (
    <article className="group mx-auto flex w-full max-w-[480px] min-w-0 flex-col gap-5 min-[900px]:max-w-none">
      <Picture
        image={space.image}
        sizes="(min-width: 900px) 33vw, 480px"
        zoom
        className="aspect-[4/5] rounded-frame"
      />
      <h3 className="flex items-center justify-between gap-3 font-display text-[26px] font-extrabold">
        {space.title}
        {space.price && <span className="font-sans text-base font-medium text-gold">{space.price}</span>}
      </h3>
      <p className="text-base leading-[1.6] text-text-muted">{space.description}</p>
      <TextLink href={space.cta.href}>{space.cta.label}</TextLink>
    </article>
  );
}

/** "Trois espaces, une adresse" — 3 arch cards; single column under 900px. */
export function Spaces() {
  const { spaces } = home;
  return (
    <section id="espaces" aria-labelledby="espaces-title">
      <Container className="flex flex-col gap-14 py-[72px] md:py-[120px]">
        <div className="flex flex-col items-center gap-3.5 text-center">
          <Eyebrow>{spaces.eyebrow}</Eyebrow>
          <h2 id="espaces-title" className="font-display text-[44px] leading-[1.02] font-black sm:text-[56px]">
            <HeadlineText value={spaces.title} />
          </h2>
        </div>
        <div className="grid gap-x-7 gap-y-14 min-[900px]:grid-cols-3">
          {spaces.items.map((space) => (
            <SpaceCard key={space.title} space={space} />
          ))}
        </div>
      </Container>
    </section>
  );
}
