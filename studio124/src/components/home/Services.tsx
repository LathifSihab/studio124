import Link from "next/link";
import { home } from "@/content/home";
import type { ImageAsset } from "@/content/images";
import { Container } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";

type Service = { index: string; title: string; description: string; image: ImageAsset; href: string };

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={service.href} className="group flex min-w-0 flex-col gap-[18px] text-white no-underline hover:text-white">
      <Picture
        image={service.image}
        sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
        zoom
        className="aspect-[4/5] rounded-card"
      />
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-display text-[22px] font-extrabold transition-colors group-hover:text-gold-hover">
          {service.title}
        </span>
        <span className="text-sm text-gold">{service.index}</span>
      </span>
      <span className="text-[15px] leading-[1.55] text-text-muted">{service.description}</span>
    </Link>
  );
}

/** "Nos expertises" — 4-up on desktop, 2×2 under 1280px, 1 column on phones. */
export function Services() {
  const { services } = home;
  return (
    <section id="services" aria-labelledby="services-title" className="bg-bg-deep py-[72px] md:py-[110px]">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="services-title" className="font-display text-[40px] leading-[1.02] font-black tracking-[-0.01em] sm:text-[52px]">
            {services.title}
          </h2>
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-text">{services.intro}</p>
        </div>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {services.items.map((service) => (
            <li key={service.index} className="flex">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
