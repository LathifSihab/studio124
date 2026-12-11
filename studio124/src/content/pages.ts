/**
 * Copy for the inner pages (Services, Atelier cinéma, Appartement, Tarifs, Contact).
 *
 * Facts come from the current studio124.be pages (services-8, matériel, services-3,
 * services-1, tarifs-old, contact). Anything the current site does not state is
 * marked [À CONFIRMER] in a comment next to it.
 */
import type { Headline } from "./home";
import { images, type ImageAsset } from "./images";
import { site } from "./site";
import { formatEuros, getService } from "@/lib/booking/catalog";

export type Cta = { label: string; href: string };
export type Fact = { label: string; value: string; highlight?: boolean };
export type Step = { number: string; title: string; body: string };
export type StripItem = { image: ImageAsset; caption?: string };

/** The full-width booking banner at the bottom of each page. */
export type PageCta = { title: Headline; image: ImageAsset; primary: Cta; secondary: Cta };

const bookingCta = (title: Headline, secondary: Cta): PageCta => ({
  title,
  image: images.finalCta,
  primary: { label: "Louer le studio", href: site.bookingUrl },
  secondary,
});

/** Source: studio124.be/matériel ("Matériel et infos"). */
export const equipment = {
  eyebrow: "Matériel et infos",
  title: { lead: "Compris ", accent: "à la location.", gold: true } satisfies Headline,
  intro: "Un espace de 200 m² pensé pour les créateurs, photographes et vidéastes.",
  stats: [
    { value: "200 m²", label: "d'espace au total" },
    { value: "100 m²", label: "de plateau de prise de vue" },
    { value: "11 m", label: "de recul" },
    { value: "4 m", label: "de hauteur sous plafond" },
  ],
  groups: [
    {
      title: "Le plateau",
      items: [
        "Cyclorama blanc",
        "3 espaces de prise de vue : fond studio, salon avec fauteuils, espace détente",
        "Fonds papier et tissu de 3 m de large, dans un large choix de couleurs",
        "Flashs de studio professionnels",
        "Une équipe sur place pour changer les fonds et installer le matériel",
      ],
    },
    {
      title: "L'espace détente",
      items: [
        "Loge avec espace maquillage",
        "Salon",
        "Système son (jack, ou Wi-Fi avec Spotify)",
        "Wi-Fi et Chromecast",
        "Chauffage central",
        "Toilettes",
      ],
    },
  ],
  extra: { label: "Assistance technique", value: "35 € / heure, sur demande" },
  // [À CONFIRMER] The current site links a PDF "Liste Matériel photographique" with the flash models.
  images: [images.materielFloor, images.materielFonds, images.materielLounge],
};

export const servicesPage = {
  meta: {
    title: "Services — photo, vidéo, podcast | Studio 124 Bruxelles",
    description:
      "Photographie, vidéographie, podcast et communication au Studio 124 à Schaerbeek : venez avec votre équipe ou confiez-nous la production.",
  },
  hero: {
    eyebrow: "Studio photo & vidéo · Schaerbeek",
    title: "Services",
    intro: "De la prise de vue au montage.",
    image: images.servicesHero,
  },
  modes: {
    eyebrow: "Deux façons de travailler",
    title: { lead: "Votre équipe, ", accent: "ou la nôtre." } satisfies Headline,
    items: [
      {
        title: "Vous louez le plateau",
        body: "Vous venez avec votre photographe ou votre équipe de tournage. Cyclorama, éclairages, flashs et fonds sont compris ; une assistance technique est possible sur demande.",
        cta: { label: "Voir les créneaux", href: site.bookingUrl },
      },
      {
        title: "Nous produisons pour vous",
        body: "Notre équipe prend en charge votre projet de bout en bout : photo, vidéo, podcast ou supports de communication.",
        cta: { label: "Demander un devis", href: "/contact" },
      },
    ],
  },
  expertises: {
    title: "Nos expertises",
    items: [
      {
        id: "photographie",
        index: "01",
        title: "Photographie",
        body: "Portraits, mode, produits et shootings professionnels, avec un accompagnement sur mesure.",
        points: ["Portraits", "Mode", "Packshots produits", "Shootings professionnels"],
        image: images.servicePhoto,
      },
      {
        id: "videographie",
        index: "02",
        title: "Vidéographie",
        body: "Tournages, interviews et vidéos professionnelles, de la prise de vue au montage.",
        points: ["Tournages", "Interviews", "Production vidéo", "Montage"],
        image: images.serviceVideo,
      },
      {
        id: "podcast",
        index: "03",
        title: "Podcast",
        body: "Un plateau prêt pour vos enregistrements audio et vidéo, seul ou à plusieurs.",
        points: ["Enregistrement audio", "Captation vidéo", "Seul ou à plusieurs"],
        image: images.servicePodcast,
      },
      {
        id: "communication",
        index: "04",
        title: "Communication",
        body: "Identité visuelle, création graphique et supports de communication.",
        points: ["Identité visuelle", "Création graphique", "Supports de communication"],
        image: images.serviceComm,
      },
      {
        id: "retouche",
        index: "05",
        title: "Retouche photo",
        body: "La retouche de vos images après la séance, pour un rendu prêt à publier.", // [À CONFIRMER] the site only lists the heading "Retouche photo"
        points: ["Retouche", "Préparation pour le web et l'impression"],
        image: images.serviceRetouche,
      },
    ],
  },
  divan: {
    eyebrow: "Produit au Studio 124",
    title: { lead: "Le Divan ", accent: "des Confessions." } satisfies Headline,
    body: "Une émission d'interviews au format brut, tournée au studio. Chaque invité y raconte une histoire vraie, la sienne.",
    apply:
      "Vous avez une histoire à raconter ? Envoyez-nous votre prénom, un moyen de vous joindre et 2 ou 3 lignes sur votre histoire.",
    image: images.divan,
    primary: { label: "Proposer mon histoire", href: "/contact" },
    secondary: { label: "Voir les épisodes", href: site.social.youtube },
  },
  cta: bookingCta({ lead: "À vous de ", accent: "jouer.", gold: true }, { label: "Nous contacter", href: "/contact" }),
};

export const atelierPage = {
  meta: {
    title: "Atelier cinéma — réaliser un court-métrage | Studio 124 Bruxelles",
    description:
      "Atelier d'immersion cinématographique au Studio 124 : de l'écriture du scénario à la projection sur grand écran, vivez toutes les étapes d'un court-métrage.",
  },
  hero: {
    eyebrow: "Atelier d'immersion cinématographique",
    title: "Atelier cinéma",
    intro: "De l'écriture du scénario à la projection sur grand écran.",
    image: images.atelierHero,
    objectPosition: "50% 62%",
    caption: "Vivez toutes les étapes de la réalisation d'un court-métrage.",
  },
  steps: {
    eyebrow: "Le programme",
    title: { lead: "Quatre étapes, ", accent: "un film.", gold: true } satisfies Headline,
    // The current site lists Écriture, Montage, Tournage, Projection; shown here in production order.
    items: [
      {
        number: "01",
        title: "Écriture",
        body: "Les participants développent leur histoire, du concept jusqu'au scénario.",
        image: images.atelierEcriture,
      },
      {
        number: "02",
        title: "Tournage",
        body: "Derrière et devant la caméra, en conditions réelles de studio.",
        image: images.atelierTournage,
      },
      {
        number: "03",
        title: "Montage",
        body: "L'apprentissage du montage et de la post-production du court-métrage.",
        image: images.atelierMontage,
      },
      {
        number: "04",
        title: "Projection",
        body: "Une projection publique du film, fruit de plusieurs mois de travail collectif.",
        image: images.atelierProjection,
      },
    ],
  },
  info: {
    eyebrow: "Infos pratiques",
    title: { lead: "Rejoindre ", accent: "l'atelier." } satisfies Headline,
    body: "Pour vous inscrire, téléchargez le formulaire d'inscription, remplissez-le et renvoyez-le nous, ou contactez-nous pour toute question.",
    facts: [
      { label: "Format", value: "Atelier collectif sur plusieurs mois" },
      { label: "Lieu", value: `Studio 124 · ${site.address.street}` },
      { label: "Public", value: "Nous contacter" }, // [À CONFIRMER] ages / audience not stated on the current site
      { label: "Dates & horaires", value: "Nous contacter" }, // [À CONFIRMER]
      { label: "Participation", value: "Nous contacter", highlight: true }, // [À CONFIRMER] price
    ] satisfies Fact[],
    poster: images.atelierAffiche,
    // [À CONFIRMER] Hosted on the current site. Copy the PDF to /public before the old site goes offline.
    form: {
      label: "Télécharger le formulaire",
      href: "https://www.studio124.be/_files/ugd/3fb35d_053c49ab0f7c47059bab05e58bc73890.pdf",
    },
    contact: { label: "Poser une question", href: "/contact" },
  },
  cta: bookingCta(
    { lead: "Prêt à ", accent: "tourner ?", gold: true },
    { label: "S'inscrire à l'atelier", href: "/contact" },
  ),
};

export const appartementPage = {
  meta: {
    title: "L'Appartement — 35 € / nuit | Studio 124 Bruxelles",
    description:
      "Appartement indépendant dans le même bâtiment que le Studio 124, à deux pas de la gare du Nord. Réservé aux artistes, stagiaires et clients du studio. 35 € / nuit.",
  },
  hero: {
    eyebrow: "Logement · Rue Verte 124",
    title: "L'Appartement",
    intro: "Dormir à deux pas du plateau.",
    image: images.appartHero,
    caption: "Un appartement indépendant dans le même bâtiment que le studio, à deux pas de la gare du Nord.",
    price: "35 € / nuit",
  },
  photosTitle: { lead: "Un vrai ", accent: "chez-soi." } satisfies Headline,
  photos: [
    { image: images.appartChambre, caption: "Chambre" },
    { image: images.appartCuisine, caption: "Cuisine" },
    { image: images.appartDouche, caption: "Salle de douche" },
    { image: images.appartBureau, caption: "Bureau" },
  ] satisfies StripItem[],
  comfort: {
    eyebrow: "Confort",
    title: { lead: "Tout pour ", accent: "se poser.", gold: true } satisfies Headline,
    items: [
      { icon: "sofa", title: "Chambre séparée", body: "Un canapé-lit double, avec cuisine séparée." },
      { icon: "shower", title: "Douche & WC privés", body: "Salle de douche et toilettes privatives, eau chaude." },
      { icon: "kitchen", title: "Cuisine équipée", body: "Plaques, micro-ondes, machine à café et vaisselle." },
      { icon: "desk", title: "Coin bureau", body: "Bureau avec écran, clavier et souris." },
      { icon: "wifi", title: "Wi-Fi & télévision", body: "Connexion Wi-Fi et télévision." },
      { icon: "wardrobe", title: "Armoire & chauffage", body: "Une armoire pour vos affaires, chauffage." },
    ],
  },
  rules: {
    eyebrow: "Réservé aux utilisateurs du studio",
    title: { lead: "Ce n'est pas ", accent: "une location classique." } satisfies Headline,
    body: "L'appartement est réservé aux artistes, stagiaires et clients qui travaillent sur un projet au Studio 124. Il se réserve en même temps que votre séance ou votre production.",
    facts: [
      { label: "Prix", value: "35 € / nuit", highlight: true },
      { label: "Pour qui", value: "Artistes, stagiaires et clients du studio" },
      { label: "Où", value: "Même bâtiment que le studio" },
      { label: "Accès", value: site.access },
      // [À CONFIRMER] capacity, check-in / check-out times are not on the current site.
    ] satisfies Fact[],
    primary: { label: "Demander l'appartement", href: "/contact" },
    secondary: { label: "WhatsApp", href: site.whatsapp },
  },
  cta: bookingCta(
    { lead: "Votre séance, ", accent: "votre nuit.", gold: true },
    { label: "Nous contacter", href: "/contact" },
  ),
};

export const tarifsPage = {
  meta: {
    title: "Tarifs & réservations | Studio 124 Bruxelles",
    description:
      "Tarifs du Studio 124 : location du studio en ligne, assistance technique 35 € / heure, appartement 35 € / nuit. Réservation, paiement et conditions.",
  },
  hero: {
    eyebrow: "Tarifs & réservations",
    title: "Tarifs",
    intro: "Des prix clairs, une réservation simple.",
    image: images.tarifsHero,
  },
  prices: {
    eyebrow: "Grille tarifaire",
    title: { lead: "Ce que ", accent: "ça coûte.", gold: true } satisfies Headline,
    items: [
      {
        title: "Location du studio",
        // Same rate as the booking engine (src/lib/booking/catalog.ts).
        price: formatEuros(getService("location").hourlyRate),
        unit: "/ heure",
        body: "Le plateau de 100 m², cyclorama, éclairages, flashs, fonds et espace détente compris.",
        cta: { label: "Voir les créneaux", href: site.bookingUrl },
        featured: true,
      },
      {
        title: "Assistance technique",
        price: "35 €",
        unit: "/ heure",
        body: "Un membre de l'équipe vous aide à installer les lumières, changer les fonds et régler le matériel.",
        cta: { label: "En faire la demande", href: "/contact" },
      },
      {
        title: "L'Appartement",
        price: "35 €",
        unit: "/ nuit",
        body: "Logement indépendant dans le même bâtiment, réservé aux utilisateurs du studio.",
        cta: { label: "Voir l'appartement", href: "/appartement" },
      },
    ],
    quote: {
      title: "Sur devis",
      // [À CONFIRMER] the current Tarifs page lists these services without prices.
      body: "Photographie professionnelle, production vidéo, retouche photo et communication : chaque projet est chiffré sur mesure.",
      cta: { label: "Demander un devis", href: "/contact" },
    },
  },
  payment: {
    eyebrow: "Paiement",
    title: "Coordonnées bancaires",
    body: "Les coordonnées à utiliser pour votre virement (étape 2 ci-dessus).",
    facts: [
      { label: "Bénéficiaire", value: site.legal },
      { label: "IBAN", value: "BE27 9501 8989 1373", highlight: true },
      { label: "Communication", value: "Votre nom + la date de réservation" },
    ] satisfies Fact[],
  },
  rules: {
    eyebrow: "Informations pratiques",
    title: { lead: "Bon à ", accent: "savoir." } satisfies Headline,
    items: [
      { title: "Dépassement", body: "Tout dépassement de l'horaire réservé est facturé comme une heure supplémentaire." },
      { title: "Annulation", body: "Toute réservation confirmée est ferme et définitive. Annulations et remboursements suivent les conditions de réservation." },
      { title: "Entre 20 h et 8 h", body: "Pour toute réservation de nuit, prévenez-nous au moins 24 heures à l'avance." },
      { title: "Disponibilités", body: "Les réservations dépendent de la disponibilité de l'équipe et de sa confirmation." },
      { title: "Matériel", body: "En cas de dégradation ou de casse, la réparation ou le remplacement du matériel peut être facturé." },
    ],
  },
  cta: bookingCta({ lead: "Votre créneau ", accent: "vous attend.", gold: true }, { label: "Nous contacter", href: "/contact" }),
};

export const contactPage = {
  meta: {
    title: "Contact & accès | Studio 124 — Rue Verte 124, Schaerbeek",
    description:
      "Contactez le Studio 124 : Rue Verte 124, 1030 Schaerbeek, à deux pas de la gare du Nord. +32 (0)472 04 05 01 · ceicrpasbl@gmail.com.",
  },
  hero: {
    eyebrow: "Contactez-nous",
    title: "Contact",
    intro: "Une question, un projet, une réservation ?",
    image: images.contactFacade,
    caption: site.notes,
  },
  cards: [
    {
      icon: "pin",
      title: "Adresse",
      lines: [site.address.street, site.address.city],
      link: { label: "Itinéraire", href: site.directionsUrl },
    },
    {
      icon: "train",
      title: "Accès",
      lines: [site.access, `${site.address.locality}, ${site.address.region}`],
    },
    {
      icon: "clock",
      title: "Horaires",
      // [À CONFIRMER] the current Contact page says "24h/24 - 7j/7" while the home page says "sur rendez-vous".
      lines: ["24 h / 24 · 7 j / 7", "Accueil uniquement sur rendez-vous"],
    },
    {
      icon: "phone",
      title: "Téléphone & WhatsApp",
      lines: [site.phone.display],
      link: { label: "Écrire sur WhatsApp", href: site.whatsapp },
      href: site.phone.href,
    },
    {
      icon: "mail",
      title: "E-mail",
      lines: [site.email],
      href: `mailto:${site.email}`,
    },
  ],
  cta: bookingCta(
    { lead: "Plutôt ", accent: "réserver ?", gold: true },
    { label: "Voir les tarifs", href: "/tarifs" },
  ),
};
