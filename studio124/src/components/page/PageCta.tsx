import type { PageCta as PageCtaContent } from "@/content/pages";
import { ButtonLink } from "@/components/ui/Button";
import { Container, HeadlineText } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";

/** Full-bleed booking banner over a studio photo, with a dark overlay for contrast. */
export function PageCta({ id, cta }: { id: string; cta: PageCtaContent }) {
  return (
    <section aria-labelledby={id} className="relative flex min-h-[460px] items-center">
      <div className="absolute inset-0">
        <Picture image={cta.image} sizes="100vw" tone="none" className="size-full" labelClassName="absolute top-5 right-5" />
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <Container className="relative flex flex-col gap-7 py-20">
        <h2 id={id} className="font-display text-[clamp(48px,6vw,88px)] leading-[0.98] font-black">
          <HeadlineText value={cta.title} />
        </h2>
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
          <ButtonLink href={cta.secondary.href} variant="outline-white">
            {cta.secondary.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
