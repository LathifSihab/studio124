import { images } from "./images";
import { site } from "./site";

/** A headline whose `accent` part switches to Instrument Serif italic (see <Accent>). */
export type Headline = { lead: string; accent: string; tail?: string; gold?: boolean };

export const home = {
  meta: {
    title: "Location de studio photo à Bruxelles | Studio 124",
    description:
      "Studio photo et vidéo équipé à Schaerbeek, près de la gare du Nord : cyclorama, éclairages, fonds et loge. Shootings, tournages et podcasts.",
  },
  hero: {
    eyebrow: "Studio photo & vidéo · Schaerbeek, Bruxelles",
    lines: ["Louez un", "Studio", "Photo"],
    accent: "à Bruxelles.",
    lead: "Un plateau équipé pour vos shootings, tournages vidéo et podcasts. Venez avec votre équipe ou confiez-nous la production, de la prise de vue au montage.",
    primary: { label: "Louer le studio", href: site.bookingUrl },
    secondary: { label: "Nos prestations", href: "/services" },
  },
  plateau: {
    eyebrow: "Le plateau",
    tile: "À deux pas de la gare du Nord",
    title: { lead: "Un studio équipé, ", accent: "prêt à tourner." } satisfies Headline,
    body: "Du matériel professionnel à disposition — éclairages, flashs et fonds photographiques — et une assistance technique sur demande.",
    facts: [
      { label: "Cyclorama blanc", value: "Inclus" },
      { label: "Éclairages, flashs & fonds", value: "Inclus" },
      { label: "Loge maquillage", value: "Inclus" }, // [À CONFIRMER] the site only says "loge"
      { label: "Assistance technique", value: "35 € / heure", highlight: true },
    ],
  },
  services: {
    title: "Nos expertises",
    intro:
      "De la photographie à la production vidéo, nous donnons vie à vos projets avec créativité et exigence.",
    items: [
      {
        index: "01",
        title: "Photographie",
        description: "Portraits, mode, produits et shootings professionnels, avec un accompagnement sur mesure.",
        image: images.servicePhoto,
        href: "/services#photographie",
      },
      {
        index: "02",
        title: "Vidéographie",
        description: "Tournages, interviews et vidéos professionnelles, de la prise de vue au montage.",
        image: images.serviceVideo,
        href: "/services#videographie",
      },
      {
        index: "03",
        title: "Podcast",
        description: "Un plateau prêt pour vos enregistrements audio et vidéo, seul ou à plusieurs.",
        image: images.servicePodcast,
        href: "/services#podcast",
      },
      {
        index: "04",
        title: "Communication",
        description: "Identité visuelle, création graphique et supports de communication.",
        image: images.serviceComm,
        href: "/services#communication",
      },
    ],
  },
  spaces: {
    eyebrow: "Trois espaces, une adresse",
    title: { lead: "Rue Verte ", accent: "124", gold: true } satisfies Headline,
    items: [
      {
        title: "Le Studio",
        description: "Un plateau de 100 m² avec 11 m de recul. Accueil uniquement sur rendez-vous.",
        image: images.spaceStudio,
        cta: { label: "Réserver un créneau", href: site.bookingUrl },
      },
      {
        title: "Atelier Cinéma",
        description:
          "De l'écriture du scénario à la projection sur grand écran : vivez toutes les étapes d'un court-métrage.",
        image: images.spaceAtelier,
        cta: { label: "S'inscrire à l'atelier", href: "/atelier-cinema#inscription" },
      },
      {
        title: "L'Appartement",
        price: "35 € / nuit",
        description:
          "Appartement indépendant dans le même bâtiment, réservé aux artistes et clients du studio.",
        image: images.spaceAppart,
        cta: { label: "Voir l'appartement", href: "/appartement" },
      },
    ],
  },
  teaser: {
    title: { lead: "Nés sur ", accent: "notre plateau." } satisfies Headline,
    button: { label: "Voir la galerie", href: "/galerie" },
    items: [
      { image: images.teaserPortrait },
      { image: images.teaserMode, caption: "02 — Mode · Cyclorama" },
      { image: images.teaserProduit, caption: "03 — Produit" },
    ],
  },
  booking: {
    title: { lead: "Réserver, ", accent: "en trois étapes.", gold: true } satisfies Headline,
    button: { label: "Voir les créneaux", href: site.bookingUrl },
    steps: [
      {
        number: "01",
        title: "Choisissez votre créneau",
        body: `En ligne, ou par téléphone au ${site.phone.short} si vous préférez.`,
      },
      {
        number: "02",
        title: "Payez par virement sous 24 h",
        body: "Indiquez votre nom et la date de la réservation en communication.",
      },
      {
        number: "03",
        title: "Recevez la confirmation",
        body: "Par e-mail, après réception du paiement. Arrivez 15 minutes avant la séance.",
      },
    ],
  },
  contact: {
    title: { lead: "Un projet ? ", accent: "Parlons-en." } satisfies Headline,
    mapTitle: "Plan d'accès — Rue Verte 124",
    form: {
      title: "Demander un créneau",
      legend: "Type de projet",
      types: ["Shooting photo", "Tournage vidéo", "Podcast", "Communication"] as const,
      labels: { name: "Nom", email: "E-mail", date: "Date souhaitée", message: "Message" },
      submit: "Envoyer la demande",
      sending: "Envoi…",
      requestNote: {
        before: "Ceci est une demande : le créneau n'est réservé qu'après notre confirmation. Pour réserver directement, utilisez ",
        link: "l'agenda en ligne",
        after: ".",
      },
      success: "Merci ! Nous revenons vers vous rapidement pour confirmer votre créneau.",
      error: `L'envoi a échoué. Réessayez ou appelez-nous au ${site.phone.short}.`,
    },
  },
} as const;
