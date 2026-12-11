import type { Metadata } from "next";
import { contactPage as page } from "@/content/pages";
import { PageHero } from "@/components/page/PageHero";
import { PageCta } from "@/components/page/PageCta";
import { ContactCards } from "@/components/contact/ContactCards";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: page.meta.title, description: page.meta.description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <main>
        <PageHero {...page.hero} />
        <Contact id="formulaire" details={false} />
        <ContactCards />
        <PageCta id="contact-cta-title" cta={page.cta} />
      </main>
      <Footer />
    </>
  );
}
