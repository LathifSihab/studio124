export const site = {
  name: "Studio 124",
  legal: "CEICRP ASBL",
  url: "https://www.studio124.be",
  address: {
    street: "Rue Verte 124",
    postalCode: "1030",
    locality: "Schaerbeek",
    city: "1030 Schaerbeek",
    region: "Bruxelles",
    country: "BE",
  },
  access: "À deux pas de la gare du Nord",
  // [À CONFIRMER] Approximate position used for the map pin. Confirm before going live,
  // then also add it to the JSON-LD `geo` field (see IMPLEMENTATION.md § 9).
  geo: { lat: 50.8628, lng: 4.3634, confirmed: false },
  phone: { display: "+32 (0)472 04 05 01", short: "0472 04 05 01", href: "tel:+32472040501" },
  whatsapp: "https://wa.me/32472040501",
  email: "ceicrpasbl@gmail.com",
  // Booking engine built into this site (src/app/reserver). The old engine was https://booking.studio124.be/ —
  // the final domain (subdomain or /reserver) is still to be decided.
  bookingUrl: "/reserver",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Rue+Verte+124%2C+1030+Schaerbeek%2C+Belgique",
  social: {
    instagram: "https://www.instagram.com/studio124.bxl",
    youtube: "https://youtube.com/@podcast124_bxl",
    tiktok: "https://www.tiktok.com/@ceicrp_asbl",
  },
  nav: [
    { label: "Accueil", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Atelier cinéma", href: "/atelier-cinema" },
    { label: "Appartement", href: "/appartement" },
    { label: "Galerie", href: "/galerie" },
    { label: "Tarifs", href: "/tarifs" },
    { label: "Contact", href: "/contact" },
  ],
  partners: ["Europass", "CEICRP", "Schaerbeek 1030", "BE Brussels", "Actiris"],
  legalLinks: [
    { label: "Mentions légales", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "Confidentialité", href: "#" },
  ],
  notes: "Accueil uniquement sur rendez-vous · Pas de photos d'identité ni de passeport.",
} as const;
