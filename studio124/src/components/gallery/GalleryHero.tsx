import { galleryPage } from "@/content/gallery";
import { PageHero } from "@/components/page/PageHero";

/** Full-screen "Galerie" hero: the shared page hero with the gallery's photo and caption. */
export function GalleryHero() {
  return (
    <PageHero
      eyebrow={galleryPage.eyebrow}
      title={galleryPage.title}
      intro={galleryPage.intro}
      image={galleryPage.heroImage}
      objectPosition="50% 55%"
    />
  );
}
