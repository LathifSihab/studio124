import { home } from "@/content/home";
import { site } from "@/content/site";
import { TextLink } from "@/components/ui/Button";
import { Container, HeadlineText } from "@/components/ui/primitives";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";

/**
 * "Un projet ? Parlons-en." — map + address on the left, request form on the right.
 * `details={false}` hides the address/phone block where the page already lists it (Contact page cards).
 */
export function Contact({ id = "contact", details = true }: { id?: string; details?: boolean }) {
  const { contact } = home;
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Container className="flex flex-wrap gap-14 py-[72px] md:py-[110px] lg:flex-nowrap">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          <h2 id={`${id}-title`} className="font-display text-[40px] leading-[1.02] font-black sm:text-[52px]">
            <HeadlineText value={contact.title} />
          </h2>
          <MapEmbed title={contact.mapTitle} />
          {details && (
            <div className="flex flex-wrap gap-7 text-[15px] leading-[1.6] text-text">
              <address className="flex-[1_1_180px] not-italic">
                <strong className="block font-semibold text-white">Adresse</strong>
                {site.address.street}
                <br />
                {site.address.city}
                <br />
                <TextLink href={site.directionsUrl} className="mt-1 text-[13px]">
                  Itinéraire
                </TextLink>
              </address>
              <div className="flex-[1_1_180px]">
                <strong className="block font-semibold text-white">Contact</strong>
                <a href={site.phone.href} className="no-underline">
                  {site.phone.display}
                </a>
                <br />
                <a href={`mailto:${site.email}`} className="no-underline">
                  {site.email}
                </a>
              </div>
            </div>
          )}
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
