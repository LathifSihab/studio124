/**
 * Every picture slot on the site, in one place.
 *
 * Photos live in /public/images: studio/ and portraits/ come from the current
 * studio124.be, stock/ are CC0 / public-domain stand-ins (sources in IMAGE_SOURCES.md).
 * Replace a stand-in by dropping the client's photo in /public/images and changing `src`.
 * A slot without `src` renders as a labelled placeholder.
 */
export type ImageAsset = {
  /** Path under /public, e.g. "/images/home/hero-arch.jpg". Empty = placeholder. */
  src?: string;
  /** French description of the photo. Use "" for decorative images. */
  alt: string;
  /** Short label shown on the placeholder (the slot name in the mockup). */
  slot: string;
};

export const images = {
  // Accueil
  heroArch: { src: "/images/studio/cyclorama-vertical.jpg", slot: "Cyclorama blanc", alt: "Le cyclorama blanc du Studio 124 avec projecteurs" },
  heroBackdrop: { src: "/images/studio/shooting-red.jpg", slot: "Shooting au studio", alt: "Shooting sur fond rouge au Studio 124" },
  setTall: { src: "/images/studio/set-red.jpg", slot: "Plateau & éclairages", alt: "Le plateau en lumière rouge, projecteurs et voilages" },
  setLoge: { src: "/images/studio/loge.jpg", slot: "Loge", alt: "La loge maquillage avec miroir lumineux" },
  servicePhoto: { src: "/images/portraits/mode-art.jpg", slot: "Shooting mode", alt: "Shooting mode réalisé au studio" },
  serviceVideo: { src: "/images/stock/video-camera.jpg", slot: "Tournage", alt: "Caméra cinéma sur trépied" },
  servicePodcast: { src: "/images/stock/podcast-mic.jpg", slot: "Plateau podcast", alt: "Microphone d'enregistrement" },
  serviceComm: { src: "/images/stock/design-tools.jpg", slot: "Identité visuelle", alt: "Crayons et outils de création graphique" },
  spaceStudio: { src: "/images/studio/cyclorama-wide.jpg", slot: "Le studio", alt: "Le studio photo : cyclorama blanc et éclairages" },
  spaceAtelier: { src: "/images/stock/clapperboard.jpg", slot: "Atelier cinéma", alt: "Clap de cinéma tenu sur un tournage" },
  spaceAppart: { src: "/images/studio/appartement.jpg", slot: "L'appartement", alt: "L'appartement du Studio 124 : lit, coin salon et bureau" },
  teaserPortrait: { src: "/images/portraits/portrait-blue.jpg", slot: "Portrait", alt: "Portrait sur fond bleu en lumière rouge" },
  teaserMode: { src: "/images/studio/mode-cyclorama.jpg", slot: "Mode", alt: "Séance mode sur le cyclorama blanc" },
  teaserProduit: { src: "/images/stock/product-diffusers.jpg", slot: "Produit", alt: "Diffuseurs de parfum en verre sur fond bleu" },
  ogFallback: { slot: "Cyclorama", alt: "" },

  // Galerie
  galleryHero: { src: "/images/studio/cyclorama-lights.jpg", slot: "Image phare — le plateau", alt: "Le cyclorama blanc du Studio 124, flashs et boîtes à lumière" },
  galleryIntro: { src: "/images/portraits/portrait-warm.jpg", slot: "Détail lumière", alt: "Portrait en clair-obscur, lumière chaude" },
  finalCta: { src: "/images/studio/studio-lounge.jpg", slot: "Photo du plateau (fond)", alt: "" },

  // Services
  servicesHero: { src: "/images/studio/studio-black.jpg", slot: "Tournage au studio", alt: "Le plateau du Studio 124 avec fond noir et boîte à lumière" },
  serviceRetouche: { src: "/images/stock/retouche-screens.jpg", slot: "Retouche photo", alt: "Poste de retouche photo à double écran" },
  divan: { src: "/images/studio/divan.jpg", slot: "Le Divan des Confessions", alt: "Un invité du Divan des Confessions en interview au studio" },
  materielFloor: { src: "/images/studio/cyclorama-lights.jpg", slot: "Plateau 100 m²", alt: "Le plateau : cyclorama blanc, flashs et boîtes à lumière" },
  materielFonds: { src: "/images/studio/fonds.jpg", slot: "Fonds de couleur", alt: "Nuancier des fonds papier de couleur disponibles" },
  materielLounge: { src: "/images/studio/lounge.jpg", slot: "Salon & loge", alt: "Le salon du studio, fauteuils et écran" },

  // Atelier cinéma
  atelierHero: { src: "/images/studio/set-red.jpg", slot: "Atelier — sur le plateau", alt: "Le plateau du Studio 124 en lumière rouge, projecteurs et voilages" },
  atelierEcriture: { src: "/images/stock/script-notebook.jpg", slot: "Écriture", alt: "Carnet de notes manuscrites et stylo" },
  atelierTournage: { src: "/images/stock/camera-tripod.jpg", slot: "Tournage", alt: "Caméra sur trépied prête à tourner" },
  atelierMontage: { src: "/images/stock/video-editing.jpg", slot: "Montage", alt: "Logiciel de montage vidéo à l'écran" },
  atelierProjection: { src: "/images/stock/screening-room.jpg", slot: "Projection", alt: "Salle de projection et grand écran" },
  atelierAffiche: { src: "/images/stock/clapperboard.jpg", slot: "Affiche de l'atelier", alt: "Clap de cinéma tenu sur un tournage" },

  // Appartement
  appartHero: { src: "/images/studio/appartement.jpg", slot: "L'appartement", alt: "Le séjour de l'appartement : lit, coin salon et bureau" },
  appartChambre: { src: "/images/studio/appartement-chambre.jpg", slot: "Chambre", alt: "Le lit et la fenêtre de l'appartement" },
  appartCuisine: { src: "/images/studio/appartement-cuisine.jpg", slot: "Cuisine", alt: "Le coin repas de l'appartement" },
  appartDouche: { src: "/images/stock/bathroom.jpg", slot: "Salle de douche", alt: "Lavabo et carrelage d'une salle d'eau" },
  appartBureau: { src: "/images/studio/appartement-bureau.jpg", slot: "Bureau", alt: "Le coin bureau de l'appartement, écran, clavier et souris" },

  // Tarifs & Contact
  tarifsHero: { src: "/images/studio/cyclorama-wide.jpg", slot: "Le plateau éclairé", alt: "Le plateau du studio prêt pour une séance" },
  contactFacade: { src: "/images/stock/schaerbeek-street.jpg", slot: "Façade — Rue Verte 124", alt: "Une rue de Schaerbeek, le quartier du studio" },
} satisfies Record<string, ImageAsset>;
