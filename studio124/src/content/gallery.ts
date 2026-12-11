import { images, type ImageAsset } from "./images";
import { site } from "./site";
import type { Headline } from "./home";

export type Category = "portrait" | "mode" | "produit" | "video" | "podcast";
export type FilterKey = "tout" | Category;

export const categories: { key: FilterKey; label: string }[] = [
  { key: "tout", label: "Tout" },
  { key: "portrait", label: "Portrait" },
  { key: "mode", label: "Mode" },
  { key: "produit", label: "Produit" },
  { key: "video", label: "Vidéo" },
  { key: "podcast", label: "Podcast" },
];

export function parseFilter(value: string | null | undefined): FilterKey {
  return categories.some((c) => c.key === value) ? (value as FilterKey) : "tout";
}

export type GalleryItem = {
  id: string;
  image: ImageAsset;
  /** e.g. "Mode · Cyclorama blanc" — the "02 —" prefix is generated from the item's position. */
  caption: string;
  categories: Category[];
  seriesHref?: string;
  videoHref?: string;
  /** Slot in the editorial ("Tout") layout. */
  featured: "row" | "series" | "video";
  /** Aspect ratio in the editorial layout (the filtered grid always uses 4:5). */
  aspect: string;
  /** Grid span in the editorial three-up row. */
  span?: 3 | 4 | 5;
};

const item = (
  id: string,
  image: ImageAsset,
  rest: Omit<GalleryItem, "id" | "image">,
): GalleryItem => ({ id, image, ...rest });

/** Order matters: it gives each item its "01 —" number. */
export const galleryItems: GalleryItem[] = [
  item("portrait-01", images.teaserPortrait, {
    caption: "Portrait",
    categories: ["portrait"],
    featured: "row",
    aspect: "3 / 4",
    span: 3,
  }),
  item("mode-02", images.teaserMode, {
    caption: "Mode · Cyclorama blanc",
    categories: ["mode"],
    featured: "row",
    aspect: "4 / 3",
    span: 5,
  }),
  item("produit-03", images.teaserProduit, {
    caption: "Produit",
    categories: ["produit"],
    featured: "row",
    aspect: "1 / 1",
    span: 4,
  }),
  item("collab-04", { src: "/images/portraits/portrait-green.jpg", slot: "Collaboration", alt: "Portrait mode, cagoule verte, réalisé au studio" }, {
    caption: "Collaboration · Mode",
    categories: ["mode"],
    featured: "series",
    aspect: "4 / 5",
    seriesHref: "#", // [À CONFIRMER] link to the series once it exists
  }),
  item("fond-05", { src: "/images/portraits/portrait-pink.jpg", slot: "Fond coloré", alt: "Portrait sur fond rose fuchsia" }, {
    caption: "Portrait · Fond coloré",
    categories: ["portrait"],
    featured: "series",
    aspect: "4 / 5",
    seriesHref: "#", // [À CONFIRMER]
  }),
  item("podcast-06", { src: "/images/studio/divan.jpg", slot: "Extrait vidéo — podcast", alt: "Extrait vidéo du Podcast 124 enregistré au studio" }, {
    caption: "Vidéo · Podcast 124",
    categories: ["video", "podcast"],
    featured: "video",
    aspect: "16 / 7",
    videoHref: site.social.youtube,
  }),
];

export const numberOf = (id: string) =>
  String(galleryItems.findIndex((i) => i.id === id) + 1).padStart(2, "0");

export const galleryPage = {
  meta: {
    title: "Galerie | Studio 124 — Studio photo à Bruxelles",
    description: "Portraits, mode, produits et vidéos réalisés au Studio 124, Rue Verte 124 à Schaerbeek.",
  },
  eyebrow: "Réalisé au Studio 124",
  title: "Galerie",
  intro: "Une sélection de projets nés sur notre plateau.",
  heroImage: images.galleryHero,
  filterLabel: "Filtrer la galerie",
  empty: "Aucun projet dans cette catégorie pour l'instant.",
  introImage: images.galleryIntro,
  heading: { lead: "Lumière. ", accent: "Mouvement.", tail: " Forme." } satisfies Headline,
  paragraphs: [
    "Un cyclorama blanc, des éclairages et des fonds : de quoi composer une image nette et maîtrisée, du portrait au packshot.",
  ],
  quote: "Chaque séance commence par la lumière. Le reste suit : le cadre, le geste, l'histoire.",
  seriesButton: "Voir la série",
  videoLink: "Voir la chaîne YouTube",
  playLabel: "Lire la vidéo sur YouTube",
  cta: {
    title: { lead: "Votre projet, ", accent: "ici.", gold: true } satisfies Headline,
    image: images.finalCta,
    primary: { label: "Louer le studio", href: site.bookingUrl },
    secondary: { label: "Nos prestations", href: "/services" },
  },
} as const;
