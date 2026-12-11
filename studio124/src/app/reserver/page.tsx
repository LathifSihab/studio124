import type { Metadata } from "next";
import { bookingCopy } from "@/content/booking";
import { PageHero } from "@/components/page/PageHero";
import { Container } from "@/components/ui/primitives";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: bookingCopy.meta.title,
  description: bookingCopy.meta.description,
  alternates: { canonical: "/reserver" },
  openGraph: { title: bookingCopy.meta.title, description: bookingCopy.meta.description, url: "/reserver" },
};

/** Public booking request wizard (rebuild of booking.studio124.be). Static shell; availability loads in the browser. */
export default function ReserverPage() {
  return (
    <>
      <main>
        <PageHero {...bookingCopy.hero} />
        <Container className="pb-24">
          <BookingWizard />
        </Container>
      </main>
      <Footer />
    </>
  );
}
