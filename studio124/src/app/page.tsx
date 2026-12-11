import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { SetCollage } from "@/components/home/SetCollage";
import { Services } from "@/components/home/Services";
import { Spaces } from "@/components/home/Spaces";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { BookingSteps } from "@/components/home/BookingSteps";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/layout/Footer";
import { home } from "@/content/home";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: home.meta.description,
  url: site.url,
  telephone: "+32472040501",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  ...(site.geo.confirmed
    ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } }
    : {}),
  sameAs: Object.values(site.social),
  parentOrganization: { "@type": "Organization", name: site.legal },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <Hero />
        <SetCollage />
        <Services />
        <Spaces />
        <GalleryTeaser />
        <BookingSteps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
