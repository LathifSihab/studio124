import type { Metadata } from "next";
import { servicesPage as page } from "@/content/pages";
import { PageHero } from "@/components/page/PageHero";
import { Equipment } from "@/components/page/Equipment";
import { PageCta } from "@/components/page/PageCta";
import { Divan, Expertises, WorkModes } from "@/components/services/ServicesSections";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/services" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageHero {...page.hero} />
        <WorkModes />
        <Expertises />
        <Equipment />
        <Divan />
        <PageCta id="services-cta-title" cta={page.cta} />
      </main>
      <Footer />
    </>
  );
}
