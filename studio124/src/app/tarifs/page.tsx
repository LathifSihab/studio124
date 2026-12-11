import type { Metadata } from "next";
import { tarifsPage as page } from "@/content/pages";
import { PageHero } from "@/components/page/PageHero";
import { PageCta } from "@/components/page/PageCta";
import { BookingSteps } from "@/components/home/BookingSteps";
import { Payment, PracticalRules, PriceList } from "@/components/tarifs/TarifsSections";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/tarifs" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/tarifs" },
};

export default function TarifsPage() {
  return (
    <>
      <main>
        <PageHero {...page.hero} />
        <PriceList />
        <BookingSteps id="tarifs-reserver" />
        <Payment />
        <PracticalRules />
        <PageCta id="tarifs-cta-title" cta={page.cta} />
      </main>
      <Footer />
    </>
  );
}
