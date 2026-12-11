# Page specifications

Desktop values are for a 1440px viewport. All copy is in `CONTENT.md`. Component details are in `DESIGN_SYSTEM.md`.

---

## Shared layout

1. `SiteHeader`: logo, 7 nav links, "RÉSERVER" outline pill (the only persistent booking entry; there is no floating tab).
2. Page content.
3. `Footer`: the same full footer on every page, Galerie included (see `DESIGN_SYSTEM.md` › Footer).

Nav targets for the demo:

| Label | Target |
| --- | --- |
| ACCUEIL | `/` |
| SERVICES | `/#services` |
| ATELIER CINÉMA | `/#espaces` |
| APPARTEMENT | `/#espaces` |
| GALERIE | `/galerie` |
| TARIFS | `/#reserver` |
| CONTACT | `/#contact` |

Use smooth scrolling for anchors (`scroll-behavior: smooth`, off under reduced motion), and `scroll-margin-top: 24px` on sections.

---

## Page 1 — Accueil (`/`)

Background `#252525` unless stated. Nine sections, top to bottom.

### 1.1 Hero
- **Layout:** full-screen studio photo (`min-height: 100svh`) behind a dark gradient; the header floats over it. Content sits at the bottom of the container, stacked with `gap: 28–36px`:
  1. Eyebrow with a short gold rule: "Studio photo & vidéo · Schaerbeek, Bruxelles".
  2. H1 on two lines: "LOUEZ UN STUDIO" / "PHOTO *à Bruxelles.*" (serif italic, gold, normal case). `clamp(44px, min(7.4vw, 13svh), 124px)`.
  3. Row: lead paragraph (max 500px) on the left, buttons on the right, bottom-aligned: primary "LOUER LE STUDIO →" (booking) and frosted white outline "NOS PRESTATIONS" (`#services`).
  4. Row: scroll cue on the left, "Rue Verte 124 · Bruxelles" on the right (hidden on phones).
- No inline photo in the headline, no portrait chip, no divider.
- **Mobile (<768px):** the lead and the buttons stack.

### 1.2 Marquee strip
Flat, quiet band between two hairlines, grey uppercase words with gold dot separators (see `Marquee`). Items: Shooting, Tournage, Podcast, Cyclorama, Loge, Montage, Atelier cinéma. The second copy of the list is `aria-hidden`.

### 1.3 Le plateau (collage + facts)
- Container, `padding: 120px 40px 100px`, flex row, `gap: 56px`, centred vertically, wraps.
- **Left** (`flex: 1 1 560px`): 2-column grid, `gap: 16px`.
  - Tall tile spanning 2 rows (`min-height: 460px`, radius 24px): photo of the set and lights.
  - Top-right tile (222px tall, radius 24px): photo of the dressing room (loge).
  - Bottom-right tile (222px, radius 24px, **gold**, `padding: 28px`): location pin icon (34px) at the top, "À deux pas de la gare du Nord" (Montserrat 800 22px) at the bottom.
- **Right** (`flex: 1 1 440px`), stack with `gap: 28px`: gold eyebrow "Le plateau", H2 "Un studio équipé, *prêt à tourner.*" (52px), paragraph (17px), `FactsList` with 4 rows:
  - Cyclorama blanc → Inclus
  - Éclairages, flashs & fonds → Inclus
  - Loge maquillage → Inclus
  - Assistance technique → **35 € / heure** (gold)

### 1.4 Nos expertises (`#services`)
- Full-width background `#1e1e1e`, `padding: 110px 0`.
- Header row: H2 "Nos expertises" (standard H2, sentence case) left, intro paragraph (max 420px) right, bottom-aligned, wraps.
- 4 `ServiceCard`s in a wrapping row, `gap: 20px`, `flex: 1 1 280px` (4 across at 1440, 2 at ~768, 1 on phones): Photographie 01, Vidéographie 02, Podcast 03, Communication 04. Each card links to `#contact` for the demo.

### 1.5 Trois espaces (`#espaces`)
- Container, `padding: 120px 40px`, `gap: 56px`.
- Centred header: gold eyebrow "Trois espaces, une adresse", H2 "Rue Verte *124*" (56px; "124" in serif italic gold).
- 3 space cards (`flex: 1 1 320px`, `gap: 28px`), each with a 4:5 photo, 28px radius, zoom on hover:
  1. **Le Studio**: CTA "RÉSERVER UN CRÉNEAU →" (booking)
  2. **Atelier Cinéma**: CTA "S'INSCRIRE À L'ATELIER →"
  3. **L'Appartement**, with "35 € / nuit" right of the title: CTA "VOIR L'APPARTEMENT →"

### 1.6 Gallery teaser
- Full-width **white** background, `padding: 110px 0`, dark text.
- Header row: H2 "Nés sur *notre plateau.*" (Instrument Serif 84px; "notre plateau." italic) and dark pill button "VOIR LA GALERIE" (`/galerie`), bottom-aligned.
- 12-column grid, `gap: 16px`, `align-items: end`:
  - cols 1–5: image 4:5 (Portrait), no caption
  - cols 6–9: image 4:3 (Mode) + caption "02 — Mode · Cyclorama"
  - cols 10–12: image 3:4 (Produit) + caption "03 — Produit"
- **Mobile:** stack into one column; keep captions.

### 1.7 Réserver (`#reserver`)
- Container, `padding: 120px 40px 80px`, `gap: 48px`.
- Header row: H2 "Réserver, *en trois étapes.*" (56px) and primary button "VOIR LES CRÉNEAUX" (booking).
- 3 `StepCard`s (`flex: 1 1 300px`, `gap: 20px`): 01, 02, 03 (copy in CONTENT).

### 1.8 Contact (`#contact`)
- Container, `padding: 110px 40px`, flex row, `gap: 56px`, wraps.
- **Left** (`flex: 1 1 440px`): H2 "Un projet ? *Parlons-en.*" (52px), map (16:10, radius 20px), then two info blocks side by side: **Adresse** (Rue Verte 124, 1030 Schaerbeek) and **Contact** (phone + email links in gold).
- **Right** (`flex: 1 1 480px`): form card (`#2e2e2e`, radius 24px, `padding: 40px`, `gap: 22px`):
  1. H3 "Demander un créneau" (24px)
  2. Fieldset "Type de projet": single-select chips "Shooting photo" (default selected), "Tournage vidéo", "Podcast", "Communication"
  3. Row: Nom (text) and E-mail (email), 2 columns, wraps
  4. Date souhaitée (date)
  5. Message (textarea, 4 rows)
  6. Submit "ENVOYER LA DEMANDE" (full width)
  7. Note: "Accueil uniquement sur rendez-vous · Pas de photos d'identité ni de passeport."
- **Map:** for the demo use a static map image or an embedded OpenStreetMap iframe for Rue Verte 124, 1030 Schaerbeek (lazy loaded, with `title`). Link it to Google Maps directions.
- **Form behaviour:** see `IMPLEMENTATION.md § Contact form`.

### 1.9 Footer
The shared `Footer` (see `DESIGN_SYSTEM.md` › Footer): giant e-mail link with booking and WhatsApp buttons, four columns (Le site, Services, Studio, Suivre), partner logos, then a bottom bar with © line, legal links, "Built by DRP Buildlab" and "Retour en haut".

---

## Page 2 — Galerie (`/galerie`)

### 2.1 Hero
- The shared inner-page hero (`PageHero`): tall photo of the white cyclorama with flashes and softboxes, H1 "GALERIE" bottom-left, serif italic intro "Une sélection de projets nés sur notre plateau.". No caption box.

### 2.2 Filter bar
- Full width, top and bottom 1px `#3c3c3c` rules; container `padding: 16px 40px`; chips with `gap: 10px`.
- Chips: **Tout** (default), Portrait, Mode, Produit, Vidéo, Podcast.
- `role="group"` with `aria-label="Filtrer la galerie"`; each chip is a `<button aria-pressed>`.
- **Behaviour (to build, the mockup only toggles the highlight):** filter the gallery items below by category. Update the URL (`/galerie?cat=mode`) so filtered views can be shared, and read it on load. Animate items in and out with a short fade (off under reduced motion). Show "Aucun projet dans cette catégorie pour l'instant." if a filter is empty.
- Production improvement: make the bar `position: sticky; top: 0` with the `#252525` background.

### 2.3 Editorial body (white)
White background, `padding: 100px 0 110px`, blocks 96px apart:

1. **Intro block** (centred): 200×200 square image, H2 "Lumière. *Mouvement.* Forme." (`clamp(48px, 6vw, 92px)`), then one 15px paragraph.
2. **Three-up row** (12-column grid, `gap: 16px`, `align-items: end`):
   - span 3: 3:4 image, caption "01 — Portrait"
   - span 5: 4:3 image, caption "02 — Mode · Cyclorama blanc"
   - span 4: 1:1 image, caption "03 — Produit"
3. **Quote + two series cards:** left pull quote (Montserrat 800 30px, `flex: 1 1 360px`); right two cards (`flex: 1 1 260px` each): 4:5 image, caption, dark pill button "VOIR LA SÉRIE".
   - "04 — Collaboration · Mode"
   - "05 — Portrait · Fond coloré"
4. **Video block:** 16:7 dark image/poster with a centred 88px gold circle play button (links to the YouTube channel); caption row below: "06 — Vidéo · Podcast 124" left, "Voir la chaîne YouTube →" right.

**Implementation note:** drive blocks 2 to 4 from the gallery data (`IMPLEMENTATION.md § Data`) so filtering works. When a filter is active, replace the fixed layout with a uniform responsive grid of the matching items (`repeat(auto-fill, minmax(280px, 1fr))`, 4:5 images, same caption style). "Tout" shows the editorial layout.

### 2.4 Final CTA
- Full-bleed section, `min-height: 460px`, studio photo as background (with a `rgba(0,0,0,.45)` overlay for contrast).
- H2 "Votre projet, *ici.*" (`clamp(48px, 6vw, 88px)`), buttons: primary "LOUER LE STUDIO" (booking), white outline "NOS PRESTATIONS" (`/#services`).

### 2.5 Footer
The shared `Footer`, same as every other page.

---

## Responsive summary

| Width | Behaviour |
| --- | --- |
| ≥1280 | As specified |
| 1024–1279 | Same layouts; hero H1 scales by `clamp`; services 4-up may become 3+1. Use `flex-basis` as given, or switch to a 2×2 grid at <1200 to avoid a lone card |
| 768–1023 | Nav collapses to a menu button; hero columns stack; collage and facts stack; space cards 2+1 → use a 1-column stack under 900 |
| <768 | Everything single column; container padding 20px; section padding 72px; 12-column grids become a single column; footer columns go 2 across; no horizontal scrolling at 375px |
