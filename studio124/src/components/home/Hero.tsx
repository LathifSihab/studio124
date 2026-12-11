import { home } from "@/content/home";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Accent, Container, Eyebrow } from "@/components/ui/primitives";
import { HeroBackdrop, ScrollCue } from "@/components/page/HeroBackdrop";

/** Full-screen home hero: the studio photo fills the viewport, the headline and actions sit bottom-left. */
export function Hero() {
  const { hero } = home;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bg-deep"
    >
      <HeroBackdrop image={images.heroBackdrop} focus="left" objectPosition="60% 35%" />

      <Container className="flex flex-1 flex-col justify-end gap-7 pt-32 pb-6 md:gap-9 md:pb-8">
        <Eyebrow tone="muted" className="flex animate-rise items-center gap-3 text-nav">
          <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
          {hero.eyebrow}
        </Eyebrow>

        <h1
          id="hero-title"
          className="font-display text-[clamp(34px,min(5.6vw,9.5svh),88px)] leading-[1.02] font-bold tracking-tight text-balance"
        >
          <span className="block animate-rise [animation-delay:80ms]">{hero.title}</span>
          <span className="block animate-rise text-[1.12em] leading-[0.95] [animation-delay:160ms]">
            <Accent gold>{hero.accent}</Accent>
          </span>
        </h1>

        <div className="flex animate-rise flex-col gap-6 [animation-delay:260ms] md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="max-w-[500px] text-[17px] leading-[1.6] text-text md:text-lg">{hero.lead}</p>
          <div className="flex shrink-0 flex-wrap gap-3.5">
            <ButtonLink href={hero.primary.href} arrow>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondary.href}
              variant="outline-white"
              className="border-white/40 bg-white/[0.04] backdrop-blur-md"
            >
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className="flex animate-rise items-center justify-between gap-6 [animation-delay:360ms]">
          <ScrollCue />
          <p className="hidden font-display text-[11px] font-semibold tracking-[0.22em] text-text-muted uppercase sm:block">
            {site.address.street} · {site.address.city}
          </p>
        </div>
      </Container>
    </section>
  );
}
