import type { Metadata } from "next";
import { appartementPage as page } from "@/content/pages";
import { PageHero } from "@/components/page/PageHero";
import { PhotoStrip } from "@/components/page/PhotoStrip";
import { PageCta } from "@/components/page/PageCta";
import { Comfort, StayRules } from "@/components/appartement/AppartementSections";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/appartement" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/appartement" },
};

export default function AppartementPage() {
  const { price, ...hero } = page.hero;
  return (
    <>
      <main>
        <PageHero {...hero} badge={price} />
        <PhotoStrip id="appartement-photos-title" title={page.photosTitle} items={page.photos} />
        <Comfort />
        <StayRules />
        <PageCta id="appartement-cta-title" cta={page.cta} />
      </main>
      <Footer />
    </>
  );
}
