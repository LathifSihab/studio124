import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { GalleryView } from "@/components/gallery/GalleryView";
import { FinalCta } from "@/components/gallery/FinalCta";
import { Footer } from "@/components/layout/Footer";
import { galleryPage } from "@/content/gallery";

export const metadata: Metadata = {
  title: galleryPage.meta.title,
  description: galleryPage.meta.description,
  alternates: { canonical: "/galerie" },
  openGraph: { title: galleryPage.meta.title, description: galleryPage.meta.description, url: "/galerie" },
};

export default function GaleriePage() {
  return (
    <>
      <main>
        <GalleryHero />
        {/* The static shell prerenders the "Tout" layout; the URL filter takes over on the client. */}
        <Suspense fallback={<GalleryView active="tout" />}>
          <GalleryBrowser />
        </Suspense>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
