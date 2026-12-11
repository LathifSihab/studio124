import type { Metadata } from "next";
import { atelierPage as page } from "@/content/pages";
import { PageHero } from "@/components/page/PageHero";
import { PageCta } from "@/components/page/PageCta";
import { Programme, Registration } from "@/components/atelier/AtelierSections";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/atelier-cinema" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/atelier-cinema" },
};

export default function AtelierCinemaPage() {
  return (
    <>
      <main>
        <PageHero {...page.hero} />
        <Programme />
        <Registration />
        <PageCta id="atelier-cinema-cta-title" cta={page.cta} />
      </main>
      <Footer />
    </>
  );
}
