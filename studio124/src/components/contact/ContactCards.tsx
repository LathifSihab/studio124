import { Clock, Mail, MapPin, Phone, TrainFront, type LucideIcon } from "lucide-react";
import { contactPage } from "@/content/pages";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";

const icons: Record<string, LucideIcon> = {
  pin: MapPin,
  train: TrainFront,
  clock: Clock,
  phone: Phone,
  mail: Mail,
};

/** Address, access, hours, phone and e-mail at a glance. */
export function ContactCards() {
  return (
    <section aria-labelledby="infos-title" className="bg-bg-deep">
      <Container className="flex flex-col gap-10 py-[72px] md:py-[100px]">
        <h2 id="infos-title" className="font-display text-[40px] leading-[1.02] font-black tracking-[-0.01em] sm:text-[52px]">
          Infos pratiques
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {contactPage.cards.map((card) => {
            const Icon = icons[card.icon] ?? MapPin;
            const [first, ...rest] = card.lines;
            return (
              <li key={card.title} className="flex flex-col gap-4 rounded-card border border-line p-7">
                <Icon size={28} strokeWidth={1.8} aria-hidden="true" className="text-gold" />
                <h3 className="font-display text-lg font-extrabold">{card.title}</h3>
                <p className="text-[15px] leading-[1.6] break-words text-text">
                  {"href" in card && card.href ? (
                    <a href={card.href} className="no-underline">
                      {first}
                    </a>
                  ) : (
                    first
                  )}
                  {rest.map((line) => (
                    <span key={line} className="block text-text-muted">
                      {line}
                    </span>
                  ))}
                </p>
                {"link" in card && card.link && (
                  <TextLink href={card.link.href} className="mt-auto text-[13px]">
                    {card.link.label}
                  </TextLink>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
