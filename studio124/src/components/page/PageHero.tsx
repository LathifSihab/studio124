import type { ImageAsset } from "@/content/images";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { cx } from "@/lib/cx";
import { HeroBackdrop, ScrollCue } from "./HeroBackdrop";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro: string;
  /** With a photo the hero fills the screen; without one it is a compact title block (booking pages). */
  image?: ImageAsset;
  caption?: string;
  /** Gold pill shown with the caption (e.g. a price). */
  badge?: string;
  /** object-position for the backdrop photo. */
  objectPosition?: string;
};

/**
 * Inner-page hero. With an image: full-screen photo, huge uppercase title bottom-left,
 * serif intro and a frosted caption card underneath. Without: the title block alone.
 * List any new page that uses it with an image in `hasFullscreenHero` (lib/nav.ts).
 */
export function PageHero({ eyebrow, title, intro, image, caption, badge, objectPosition }: PageHeroProps) {
  // Long single words ("L'Appartement") get a smaller scale so they never break mid-word.
  const longestWord = Math.max(...title.split(/\s+/).map((word) => word.length));
  const longTitle = longestWord > 9;
  // Multi-word titles ("Atelier cinéma") wrap to two lines, so they scale harder with screen height.
  const multiLine = /\s/.test(title.trim());

  if (!image) {
    return (
      <Container className="flex flex-col gap-6 pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-10">
          <div className="flex min-w-0 flex-col gap-5">
            {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
            <h1
              className={cx(
                "font-display leading-[0.9] font-black tracking-[-0.03em] break-words uppercase",
                longTitle ? "text-[clamp(28px,8.2vw,116px)]" : "text-[clamp(44px,10vw,148px)]",
              )}
            >
              {title}
            </h1>
          </div>
          <p className="mb-3 max-w-[360px] font-serif text-[28px] leading-[1.2] text-nav italic">{intro}</p>
        </div>
      </Container>
    );
  }

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bg-deep">
      <HeroBackdrop image={image} objectPosition={objectPosition} />

      <Container className="flex flex-1 flex-col justify-end gap-7 pt-32 pb-6 md:gap-9 md:pb-8">
        {eyebrow && <HeroEyebrow className="animate-rise">{eyebrow}</HeroEyebrow>}

        <h1
          className={cx(
            "animate-rise font-display leading-[0.88] font-black tracking-[-0.035em] break-words uppercase [animation-delay:80ms]",
            longTitle
              ? "text-[clamp(28px,min(8.2vw,20svh),116px)]"
              : multiLine
                ? "text-[clamp(48px,min(11.5vw,15svh),176px)]"
                : "text-[clamp(48px,min(11.5vw,22svh),176px)]",
          )}
        >
          {title}
        </h1>

        <div className="grid animate-rise gap-6 [animation-delay:200ms] lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
          <p className="max-w-[540px] font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.15] text-white italic">{intro}</p>

          {(caption || badge) && (
            <div className="flex flex-col items-start gap-3 lg:items-end">
              {badge && (
                <p className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-extrabold tracking-[0.06em] text-ink uppercase shadow-[0_8px_30px_-8px] shadow-gold/60">
                  {badge}
                </p>
              )}
              {caption && (
                <p className="max-w-[400px] rounded-card border border-white/15 bg-white/[0.07] px-5 py-4 text-[15px] leading-[1.5] text-nav backdrop-blur-md">
                  {caption}
                </p>
              )}
            </div>
          )}
        </div>

        <ScrollCue className="animate-rise [animation-delay:320ms]" />
      </Container>
    </section>
  );
}

function HeroEyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <Eyebrow tone="muted" className={cx("flex items-center gap-3 text-nav", className)}>
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
      {children}
    </Eyebrow>
  );
}
