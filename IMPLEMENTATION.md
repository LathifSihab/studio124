# Implementation guide

## 1. Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js (App Router) + TypeScript** | Static pages with good image handling and an easy route for the contact form |
| Styling | **Tailwind CSS v4** with the tokens below as `@theme` variables | Matches the token tables 1:1 |
| Fonts | `next/font/google`: Montserrat, Instrument Serif, Inter | Self-hosted, no layout shift |
| Icons | `lucide-react` (ArrowRight, MapPin, Instagram, Youtube, MessageCircle, Play, Menu, X) | Stroke icons like the mockup |
| Images | `next/image` with AVIF/WebP | The site is photo-heavy |
| Validation | `zod` | Contact form, server side |
| Hosting | Vercel (or any Node host) | Zero config for Next.js |

Static rendering for both pages. The only dynamic part is `POST /api/contact`.

## 2. Folder structure

```
src/
  app/
    layout.tsx            # fonts, <html lang="fr">, SiteHeader, BookingTab, skip link
    globals.css           # Tailwind import + @theme tokens + base styles
    page.tsx              # Accueil
    galerie/page.tsx      # Galerie
    api/contact/route.ts  # contact form handler
    sitemap.ts
    robots.ts
  components/
    layout/  SiteHeader.tsx  MobileMenu.tsx  BookingTab.tsx  Footer.tsx  FooterShort.tsx
    ui/      Button.tsx  TextLink.tsx  Chip.tsx  Accent.tsx  Eyebrow.tsx  Container.tsx  Section.tsx
    home/    Hero.tsx  Marquee.tsx  SetCollage.tsx  FactsList.tsx  Services.tsx  ServiceCard.tsx
             Spaces.tsx  SpaceCard.tsx  GalleryTeaser.tsx  BookingSteps.tsx  StepCard.tsx
             Wordmark.tsx  Contact.tsx  ContactForm.tsx  MapEmbed.tsx
    gallery/ GalleryHero.tsx  FilterBar.tsx  EditorialLayout.tsx  FilteredGrid.tsx
             GalleryFigure.tsx  VideoBlock.tsx  FinalCta.tsx
  content/
    site.ts               # contact info, links, nav
    home.ts               # all home copy (from CONTENT.md)
    services.ts
    spaces.ts
    gallery.ts            # gallery items + categories
  lib/
    contact-schema.ts     # zod schema shared by client and server
public/
  images/                 # optimized studio photos (see §7)
  logo/studio124.svg      # real logo, ideally vector
```

Keep all copy in `src/content/*`, not hard-coded in components, so a CMS can replace it later.

## 3. Tokens (`globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-bg: #252525;
  --color-bg-deep: #1e1e1e;
  --color-surface: #2e2e2e;
  --color-slot: #333333;
  --color-line: #3c3c3c;
  --color-line-strong: #4a4a4a;
  --color-line-button: #555555;
  --color-gold: #e8ae43;
  --color-gold-hover: #f3c873;
  --color-ink: #1c1c1c;
  --color-text: #cfcfcf;
  --color-text-muted: #bdbdbd;
  --color-text-subtle: #a8a8a8;
  --color-text-faint: #9e9e9e;
  --color-nav: #e6e6e6;
  --color-paper-muted: #555555;
  --color-paper-body: #3d3d3d;

  --font-display: var(--font-montserrat), Arial, sans-serif;
  --font-serif: var(--font-instrument-serif), Georgia, serif;
  --font-sans: var(--font-inter), "Open Sans", sans-serif;

  --radius-card: 20px;
  --radius-collage: 24px;
  --radius-frame: 28px;
  --radius-input: 12px;
}

html { scroll-behavior: smooth; }
body { background: var(--color-bg); color: #fff; font-family: var(--font-sans); }
a { color: var(--color-gold); transition: color .15s; }
a:hover { color: var(--color-gold-hover); }
:focus-visible { outline: 2px solid var(--color-gold); outline-offset: 2px; }
section[id] { scroll-margin-top: 24px; }

@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
.animate-marquee { animation: marquee 28s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .animate-marquee { animation: none; }
  * { transition: none !important; }
}
```

## 4. Fonts (`layout.tsx`)

```tsx
import { Montserrat, Instrument_Serif, Inter } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["500","600","700","800","900"], variable: "--font-montserrat" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal","italic"], variable: "--font-instrument-serif" });
const inter = Inter({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-inter" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${instrumentSerif.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Aller au contenu</a>
        <SiteHeader />
        <BookingTab />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
```

`<Accent>` renders `<span className="font-serif italic font-normal normal-case tracking-normal">` and takes an optional `gold` prop.

## 5. Data models

```ts
// src/content/site.ts
export const site = {
  name: "Studio 124",
  legal: "CEICRP ASBL",
  address: { street: "Rue Verte 124", city: "1030 Schaerbeek", region: "Bruxelles" },
  phone: { display: "+32 (0)472 04 05 01", href: "tel:+32472040501" },
  whatsapp: "https://wa.me/32472040501",
  email: "ceicrpasbl@gmail.com",
  bookingUrl: "https://booking.studio124.be/",
  social: {
    instagram: "https://www.instagram.com/studio124.bxl",
    youtube: "https://youtube.com/@podcast124_bxl",
    tiktok: "https://www.tiktok.com/@ceicrp_asbl",
  },
  nav: [
    { label: "Accueil", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Atelier cinéma", href: "/#espaces" },
    { label: "Appartement", href: "/#espaces" },
    { label: "Galerie", href: "/galerie" },
    { label: "Tarifs", href: "/#reserver" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

// src/content/gallery.ts
export type Category = "portrait" | "mode" | "produit" | "video" | "podcast";

export const categories: { key: "tout" | Category; label: string }[] = [
  { key: "tout", label: "Tout" },
  { key: "portrait", label: "Portrait" },
  { key: "mode", label: "Mode" },
  { key: "produit", label: "Produit" },
  { key: "video", label: "Vidéo" },
  { key: "podcast", label: "Podcast" },
];

export type GalleryItem = {
  id: string;
  src: string;            // /images/gallery/...
  width: number;
  height: number;
  alt: string;            // describe the photo, in French
  caption: string;        // e.g. "Mode · Cyclorama blanc" (the "02 —" prefix is generated)
  categories: Category[];
  seriesHref?: string;    // "VOIR LA SÉRIE"
  videoHref?: string;     // for video items
  featured?: "hero" | "intro" | "row" | "series" | "video"; // slot in the editorial layout
};
```

Services and spaces are simple arrays of `{ index, title, description, image, href }` and `{ title, description, price?, image, cta: { label, href } }`.

## 6. Build steps

1. **Scaffold** (README quick start). Add `lucide-react` and `zod`.
2. **Tokens and fonts:** `globals.css` and `layout.tsx` as above. Make a temporary `/styleguide` page that shows the colours, the type scale and every button and chip. Check it against `DESIGN_SYSTEM.md`, then delete it.
3. **UI primitives:** `Container`, `Section` (padding presets), `Button` (variants `primary | secondary | outline-gold | dark-square`, sizes `md | sm`, `href` makes it a `<Link>`/`<a>`), `TextLink`, `Chip`, `Accent`, `Eyebrow`.
4. **Layout:** `SiteHeader` (desktop row + `MobileMenu` under 1024px with focus trap and `Esc` to close), `BookingTab` (`fixed`, hidden under `md`), `Footer`, `FooterShort`.
5. **Home sections, in page order** (`PAGES.md` §1.1–1.10). Build each at 1440 first, then check 1024, 768 and 375.
6. **Gallery page:** `GalleryHero`, `FilterBar`, `EditorialLayout` (for "Tout"), `FilteredGrid` (any other filter), `VideoBlock`, `FinalCta`, `FooterShort`.
7. **Filtering:** a client component holds `active` state, synced with `?cat=` through `useSearchParams` and `router.replace(..., { scroll: false })`. Wrap it in `<Suspense>`, which Next.js requires for `useSearchParams` on a static page.
8. **Contact form** (§8).
9. **SEO and metadata** (§9).
10. **QA** (§11).

## 7. Assets

The mockup uses placeholder boxes. Fill them with the studio's own photos. **Ask the client for the original high-resolution files.** The versions on the Wix site are compressed. Photos already on studio124.be that fit the slots:

| Slot | Suggested photo (on the current site) |
| --- | --- |
| Hero arch, "Le plateau" tall tile, Galerie final CTA background | The white cyclorama with truss lights and the "Studio 124" wall sign (home page) |
| Hero pill, hero circle, service and gallery images | The colour-backdrop portraits in the gallery: magenta, cyan light, green balaclava on cream, red light on blue, orange backdrop, sage backdrop, black-and-white portrait and back shot, blue motion-blur dance |
| Logo | The "studio 124" mark with the gold-outlined 124 and the gold square. Ask for an SVG |
| Partner logos | Europass, CEICRP, Schaerbeek 1030, be.brussels, Actiris (footer) |

Still missing, so ask the client: the dressing room (loge), the Atelier cinéma, the apartment, a podcast set-up, a product (packshot) shot, and a video poster frame.

Image rules:
- Export at 2× the largest display size (for example the hero arch at 840×1120), as JPEG quality 80. `next/image` serves AVIF and WebP.
- Always set `sizes`. Examples: hero arch `(min-width: 1024px) 420px, 100vw`; service card `(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw`.
- `priority` only on the hero arch and the hero pill.
- Every image needs a French `alt` that describes it ("Cyclorama blanc du Studio 124 avec projecteurs"). Decorative images get `alt=""`.

## 8. Contact form

- **Client** (`ContactForm.tsx`, `"use client"`): controlled fields; the chips act as a radio group (keep the `<button aria-pressed>` look, and store the value in a hidden input named `type`); inline errors under each field (`aria-describedby`, `aria-invalid`); disabled button with "Envoi…" while sending; success and error messages in an `aria-live="polite"` region.
- **Schema** (`lib/contact-schema.ts`):

```ts
import { z } from "zod";
export const contactSchema = z.object({
  type: z.enum(["Shooting photo", "Tournage vidéo", "Podcast", "Communication"]),
  name: z.string().trim().min(2, "Ce champ est obligatoire."),
  email: z.string().trim().email("Adresse e-mail invalide."),
  date: z.string().optional(),            // ISO yyyy-mm-dd, must not be in the past
  message: z.string().trim().max(2000).optional(),
  company: z.string().max(0).optional(),  // honeypot: hidden field, must stay empty
});
```

- **Server** (`app/api/contact/route.ts`): parse with the schema and return `400` with field errors if it fails. For the demo, log the request and return `200`. For production, send an email to `ceicrpasbl@gmail.com` through a transactional email service (Resend, Postmark, etc.), using `CONTACT_TO` and the provider key from environment variables. Add basic rate limiting per IP.
- Make clear in the UI that this is a **request**, not a booking: actual booking stays on `booking.studio124.be`.

## 9. SEO and metadata

- `export const metadata` per page, with the titles and descriptions in `CONTENT.md`. Set `metadataBase` to the production URL.
- Open Graph image: 1200×630, cyclorama photo with the logo.
- JSON-LD on the home page: `LocalBusiness` (Studio 124, address, telephone, `url`, `sameAs` socials, `geo` once the coordinates are confirmed).
- `sitemap.ts` (/, /galerie) and `robots.ts`.
- Keep the current URL `/galerie` so existing links and rankings carry over.

## 10. Accessibility checklist

- One `<h1>` per page. Headings in order (h1 → h2 → h3).
- The giant wordmark and the duplicate marquee items are `aria-hidden`.
- Every interactive element is a real `<a>` or `<button>`, at least 44×44px, with a visible gold focus ring.
- Icon-only links (socials, play) have an `aria-label`.
- Filter chips: `<button aria-pressed>` inside `role="group"` with a label.
- Mobile menu: `aria-expanded`, `aria-controls`, focus trapped while open, `Esc` closes it and focus returns to the button.
- Map iframe has a `title`; next to it, the address is plain text with a link to directions.
- Contrast passes AA (checked in `DESIGN_SYSTEM.md`). Text over photos always sits on the white caption box or a dark overlay.
- Reduced motion turns off the marquee, smooth scrolling and hover zooms.

## 11. QA checklist

- [ ] 1440 / 1280 / 1024 / 768 / 375: no overflow, no overlapping text, no lone orphan card.
- [ ] Hero H1 never breaks a word; the pill image wraps cleanly on small screens.
- [ ] Every "Réserver / Louer / Voir les créneaux" CTA goes to `https://booking.studio124.be/`.
- [ ] Nav anchors land with the section title visible.
- [ ] Gallery: each filter shows the right items; `?cat=` deep links work; the back button restores the filter; empty state shows.
- [ ] Contact form: required-field errors, invalid email, honeypot, success and error states.
- [ ] Phone, WhatsApp and email links work on mobile.
- [ ] Lighthouse desktop: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- [ ] No console errors; images lazy-load below the fold.

## 12. Later (not in the demo)

- Inner pages: Services, Atelier cinéma (with the registration PDF), Appartement (equipment list, 35 €/nuit), Tarifs (full booking rules and payment details).
- A headless CMS (Sanity, Storyblok…) for the gallery and copy.
- Dutch and English versions (`/nl`, `/en`) for Brussels clients.
- Show live availability from the booking system on the home page.
