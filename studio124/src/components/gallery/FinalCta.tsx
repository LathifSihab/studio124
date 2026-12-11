import { galleryPage } from "@/content/gallery";
import { PageCta } from "@/components/page/PageCta";

/** The Galerie's closing banner ("Votre projet, ici."). */
export function FinalCta() {
  return <PageCta id="galerie-cta-title" cta={galleryPage.cta} />;
}
