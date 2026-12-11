import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Landmark } from "lucide-react";
import { site } from "@/content/site";
import { servicesPage } from "@/content/pages";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { InstagramIcon, TiktokIcon, WhatsappIcon, YoutubeIcon } from "@/components/ui/icons";
import logo from "../../../public/images/logo/studio124-gold.png";
import europass from "../../../public/images/partners/europass.png";
import ceicrp from "../../../public/images/partners/ceicrp.png";
import schaerbeek from "../../../public/images/partners/schaerbeek.png";
import beBrussels from "../../../public/images/partners/be-brussels.png";
import actiris from "../../../public/images/partners/actiris.png";

const partners = [
  { name: "Europass", logo: europass },
  { name: "CEICRP", logo: ceicrp },
  { name: "Schaerbeek 1030", logo: schaerbeek },
  { name: "be.brussels", logo: beBrussels },
  { name: "Actiris", logo: actiris },
];

/** The handle shown under each network is the last part of its URL. */
const handle = (url: string) => url.replace(/\/$/, "").split("/").pop() ?? url;

const socials = [
  { label: "Instagram", detail: `@${handle(site.social.instagram)}`, href: site.social.instagram, Icon: InstagramIcon },
  { label: "TikTok", detail: handle(site.social.tiktok), href: site.social.tiktok, Icon: TiktokIcon },
  { label: "YouTube", detail: handle(site.social.youtube), href: site.social.youtube, Icon: YoutubeIcon },
  { label: "WhatsApp", detail: site.phone.short, href: site.whatsapp, Icon: WhatsappIcon },
];

const BUILT_BY = { label: "DRP Buildlab", href: "https://drpbuildlab.com" };

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="mb-5 text-[13px] text-text-subtle">{children}</h2>;
}

const linkClass = "text-[15px] text-nav no-underline hover:text-gold-hover";

/**
 * Site footer: a large e-mail call-out, four link columns (site, services, studio, social),
 * partner logos, then the legal bar with the "Built by" credit.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-deep text-text">
      <Container className="flex flex-col gap-7 pt-20 pb-16 md:pt-28 md:pb-20">
        <p className="text-base text-text-muted">Une question ? Écrivez-nous.</p>
        <a
          href={`mailto:${site.email}`}
          className="font-display text-[clamp(18px,6.2vw,88px)] leading-[1.02] font-black tracking-[-0.03em] break-all text-white no-underline hover:text-gold-hover sm:break-normal"
        >
          {site.email}
        </a>
        <div className="flex flex-wrap gap-3.5 pt-2">
          <ButtonLink href={site.bookingUrl} size="sm" arrow>
            Réserver le studio
          </ButtonLink>
          <ButtonLink href={site.whatsapp} variant="secondary" size="sm">
            Écrire sur WhatsApp
          </ButtonLink>
        </div>
      </Container>

      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line py-14 sm:gap-x-10 lg:grid-cols-4">
          <nav aria-label="Le site">
            <ColumnTitle>Le site</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="flex flex-col gap-3">
              {servicesPage.expertises.items.map((item) => (
                <li key={item.id}>
                  <Link href={`/services#${item.id}`} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services#materiel" className={linkClass}>
                  Matériel compris
                </Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <ColumnTitle>Studio</ColumnTitle>
            <address className="flex flex-col gap-4 text-[15px] leading-[1.6] text-nav not-italic">
              <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="text-nav no-underline hover:text-gold-hover">
                {site.address.street}
                <br />
                {site.address.city}, Bruxelles
              </a>
              <p>
                {site.access}
                <br />
                Accueil uniquement sur rendez-vous
              </p>
              <a href={site.phone.href} className="text-nav no-underline hover:text-gold-hover">
                {site.phone.display}
              </a>
            </address>
            <p className="mt-6 mb-3 text-[13px] text-text-subtle">Paiement</p>
            <p className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[13px] font-medium text-ink">
              <Landmark size={16} strokeWidth={2} aria-hidden="true" />
              Virement bancaire
            </p>
          </div>

          <nav aria-label="Réseaux sociaux" className="col-span-2 sm:col-span-1">
            <ColumnTitle>Suivre</ColumnTitle>
            <ul className="flex flex-col gap-4">
              {socials.map(({ label, detail, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3.5 no-underline">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-white transition-colors group-hover:border-gold group-hover:text-gold-hover">
                      <Icon />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[15px] text-white group-hover:text-gold-hover">{label}</span>
                      <span className="text-[13px] text-text-subtle">{detail}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Partner logos from studio124.be, flattened to white. */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line py-8">
          <p className="text-[13px] text-text-subtle">Avec le soutien de</p>
          <ul aria-label="Partenaires" className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {partners.map((partner) => (
              <li key={partner.name}>
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  className="h-7 w-auto opacity-60"
                  sizes={`${Math.round((partner.logo.width / partner.logo.height) * 28)}px`}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-line py-8 text-[13px] text-text-subtle">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Image src={logo} alt={site.name} className="h-9 w-auto" sizes="60px" />
            <span>
              © 2026 {site.name} · {site.legal}
            </span>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {site.legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="inline-flex min-h-11 items-center text-text-subtle no-underline hover:text-gold-hover">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <span>
              Built by{" "}
              <a href={BUILT_BY.href} target="_blank" rel="noopener noreferrer" className="text-nav no-underline hover:text-gold-hover">
                {BUILT_BY.label}
              </a>
            </span>
            <a href="#main" className="inline-flex min-h-11 items-center gap-1.5 text-nav no-underline hover:text-gold-hover">
              Retour en haut
              <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
