import { Armchair, CookingPot, Monitor, Shirt, ShowerHead, Sofa, Wifi, type LucideIcon } from "lucide-react";
import { appartementPage } from "@/content/pages";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { FactsList } from "@/components/ui/FactsList";
import { SectionHeading } from "@/components/page/SectionHeading";

const icons: Record<string, LucideIcon> = {
  sofa: Sofa,
  shower: ShowerHead,
  kitchen: CookingPot,
  desk: Monitor,
  wifi: Wifi,
  wardrobe: Shirt,
};

/** "Confort" — six amenities with icons. */
export function Comfort() {
  const { comfort } = appartementPage;
  return (
    <section aria-labelledby="confort-title" className="bg-bg-deep">
      <Container className="flex flex-col gap-12 py-[72px] md:py-[110px]">
        <SectionHeading id="confort-title" eyebrow={comfort.eyebrow} title={comfort.title} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {comfort.items.map((item) => {
            const Icon = icons[item.icon] ?? Armchair;
            return (
              <li key={item.title} className="flex flex-col gap-4 rounded-card border border-line p-7">
                <span className="flex size-12 items-center justify-center rounded-full bg-gold text-ink">
                  <Icon size={22} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="text-[15px] leading-[1.6] text-text-muted">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** Who can book it, and how. */
export function StayRules() {
  const { rules } = appartementPage;
  return (
    <section aria-labelledby="sejour-title">
      <Container className="flex flex-wrap items-start gap-14 py-[72px] md:py-[110px] lg:flex-nowrap">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          <SectionHeading id="sejour-title" eyebrow={rules.eyebrow} title={rules.title} />
          <p className="text-[17px] leading-[1.65] text-text">{rules.body}</p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href={rules.primary.href} arrow>
              {rules.primary.label}
            </ButtonLink>
            <ButtonLink href={rules.secondary.href} variant="secondary">
              {rules.secondary.label}
            </ButtonLink>
          </div>
        </div>
        <FactsList facts={rules.facts} className="min-w-0 flex-[1_1_420px]" />
      </Container>
    </section>
  );
}
