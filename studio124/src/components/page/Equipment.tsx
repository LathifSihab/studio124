import { Check } from "lucide-react";
import { equipment } from "@/content/pages";
import { Container } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "./SectionHeading";

/** "Compris à la location": key figures, two checklists and three photos. */
export function Equipment() {
  const [floor, fonds, lounge] = equipment.images;
  return (
    <section id="materiel" aria-labelledby="materiel-title" className="bg-bg-deep py-[72px] md:py-[110px]">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="materiel-title" eyebrow={equipment.eyebrow} title={equipment.title} />
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-text">{equipment.intro}</p>
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
          {equipment.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 bg-bg-deep p-6 sm:p-8">
              <dt className="order-2 text-sm text-text-muted">{stat.label}</dt>
              <dd className="order-1 font-display text-[36px] leading-none font-black text-gold sm:text-[48px]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1.1fr]">
          {equipment.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-5">
              <h3 className="font-display text-[22px] font-extrabold">{group.title}</h3>
              <ul className="flex flex-col gap-3.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-text">
                    <Check size={18} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <Picture
              image={floor}
              sizes="(min-width: 1024px) 400px, 100vw"
              className="col-span-2 aspect-[16/9] rounded-collage"
            />
            <Picture image={fonds} sizes="(min-width: 1024px) 200px, 50vw" tone="dark-2" className="aspect-square rounded-collage" />
            <Picture image={lounge} sizes="(min-width: 1024px) 200px, 50vw" tone="dark-3" className="aspect-square rounded-collage" />
          </div>
        </div>

        <p className="flex flex-wrap items-baseline justify-between gap-3 rounded-card border border-gold/50 px-6 py-5 text-base sm:px-8">
          <span className="font-display font-extrabold">{equipment.extra.label}</span>
          <span className="text-gold">{equipment.extra.value}</span>
        </p>
      </Container>
    </section>
  );
}
