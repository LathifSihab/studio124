# Design system

Every value below comes from the mockup, updated for the December 2026 redesign pass (no booking tab, no wordmark, no arches, pill buttons only, quieter marquee). Use these tokens. Don't add new colours or sizes without a reason.

## 1. Colour

The palette is the one on the current studio124.be site: charcoal, gold and white.

| Token | Hex | Use |
| --- | --- | --- |
| `--bg` | `#252525` | Page background |
| `--bg-deep` | `#1e1e1e` | Services section background |
| `--ink-on-gold` | `#1c1c1c` | Text on gold, dark buttons on white |
| `--surface` | `#2e2e2e` | Contact form card |
| `--slot` | `#333333` | Empty image placeholder (dev only) |
| `--line` | `#3c3c3c` | Dividers, borders on dark |
| `--line-strong` | `#4a4a4a` | Input borders, image frame border |
| `--line-button` | `#555555` | Unselected chip border, secondary button border (`#5a5a5a` in the hero) |
| `--gold` | `#E8AE43` | Brand accent: primary buttons, active nav, prices, numbers |
| `--gold-hover` | `#f3c873` | Link hover |
| `--white` | `#ffffff` | Headings and text on dark |
| `--text` | `#cfcfcf` | Body text on dark |
| `--text-muted` | `#bdbdbd` | Secondary text on dark |
| `--text-subtle` | `#a8a8a8` | Captions, footer, form note |
| `--text-faint` | `#9e9e9e` | "Inclus" values in the facts list |
| `--nav` | `#e6e6e6` | Inactive nav links |
| `--paper` | `#ffffff` | Light sections (gallery teaser, gallery body) |
| `--paper-ink` | `#1c1c1c` | Text on white |
| `--paper-muted` | `#555555` | Captions on white |
| `--paper-body` | `#3d3d3d` | Body text on white |
| `--paper-slot-1` / `--paper-slot-2` | `#dcdcdc` / `#e6e6e6` | Placeholder fills on white |

Contrast checks: gold on `#252525` ≈ 7.8:1, `#1c1c1c` on gold ≈ 10:1, `#a8a8a8` on `#252525` ≈ 6.4:1. All pass WCAG AA.

## 2. Typography

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display / headings / buttons / nav | **Montserrat** | 500, 600, 700, 800, 900 | The current site already uses Montserrat Black |
| Editorial accent | **Instrument Serif** | 400, italic 400 | Only for the italic accent words in headlines and the serif intros under page titles |
| Body / UI | **Inter** | 400, 500, 600 | Fallback: `'Open Sans', sans-serif` |

Load all three with `next/font/google` (see `IMPLEMENTATION.md`).

### Type scale

| Element | Font | Size | Weight | Line height | Tracking | Case |
| --- | --- | --- | --- | --- | --- | --- |
| Hero H1 | Montserrat | `clamp(52px, 7vw, 104px)` | 900 | 0.95 | -0.02em | UPPER |
| Gallery H1 "GALERIE" | Montserrat | `clamp(64px, 11vw, 168px)` | 900 | 0.9 | -0.03em | UPPER |
| H2 standard (every dark section, including "Nos expertises" and "Infos pratiques") | Montserrat | 40px, 52–56px from `sm` | 900 | 1.02 | -0.01em | Sentence |
| H2 editorial ("Lumière. Mouvement. Forme.") | Instrument Serif | 84px on home, `clamp(48px, 6vw, 92px)` on gallery | 400 | 0.95 | 0 | Sentence |
| H3 card | Montserrat | 20–26px | 800 | 1.2 | 0 | Sentence |
| Service card title | Montserrat | 22px | 800 | — | — | Sentence |
| Pull quote (gallery) | Montserrat | 30px | 800 | 1.25 | — | Sentence |
| Body large | Inter | 17–18px | 400 | 1.6 | — | — |
| Body | Inter | 15–16px | 400 | 1.55–1.6 | — | — |
| Eyebrow | Inter | 13–14px | 400 | — | 0.16em | UPPER |
| Nav | Montserrat | 13px | 600 | — | 0.08em | UPPER |
| Button | Montserrat | 13–14px | 700–800 | — | 0.06em | UPPER |
| Caption (on white) | Inter | 12px | 400 | — | 0.1em | UPPER |
| Footer | Inter | 13px | 400 | — | — | — |

**Accent pattern:** in several headlines the last words switch to Instrument Serif italic, weight 400, no uppercase, often gold. Examples: "Louez un studio photo *à Bruxelles.*", "Un studio équipé, *prêt à tourner.*", "Réserver, *en trois étapes.*", "Un projet ? *Parlons-en.*", "Votre projet, *ici.*". Build it as `<Accent>` (see components).

## 3. Layout and spacing

- **Container:** `max-width: 1320px; margin: 0 auto; padding: 0 40px` (use 20px side padding under 640px).
- **Section padding:** 110–120px top and bottom on desktop. Under 768px use 72px.
- **Gaps:** 14 / 16 / 20 / 28 / 32 / 40 / 48 / 56px. Use flex or grid with `gap`, not margins between siblings.
- **Grid for editorial rows:** 12 columns, `gap: 16px`.
- **Breakpoints (Tailwind defaults):** `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Most rows use `flex-wrap` with `flex-basis` values, so they collapse naturally (values given per section in `PAGES.md`).

## 4. Radii and borders

| Token | Value | Used on |
| --- | --- | --- |
| `--r-pill` | `999px` | All buttons (every variant), chips |
| `--r-card` | `20px` | Service images, step cards, map |
| `--r-collage` | `24px` | Collage tiles, contact form card |
| `--r-frame` | `28px` | "Trois espaces" photos, the Le Divan photo on Services |
| `--r-input` | `12px` | Inputs and textarea |

Square corners (radius 0) are deliberate on the images of the white gallery sections. Buttons there are pills like everywhere else. There are no arch shapes any more.

## 5. Components

### Button — primary (gold pill)
`background: --gold; color: --ink-on-gold; border-radius: 999px; padding: 18px 30px; Montserrat 800 14px; letter-spacing: .06em; uppercase`. Optional trailing arrow icon (18px, stroke 2.2). The header version is an outline pill: 1.5px gold border, gold text, `padding: 12px 22px`, 13px, weight 700.

### Button — secondary (outline pill)
`border: 1.5px solid #5a5a5a` (or `#ffffff` on photo backgrounds); white text; same size as primary; weight 700.

### Button — dark pill (on white, variant `dark-square`)
`background: #1c1c1c; color: #fff; border-radius: 999px`; same sizes as primary; Montserrat 700, `letter-spacing: .06em`. Used for "VOIR LA GALERIE", "VOIR LA SÉRIE" and the featured Tarifs card. The variant keeps its old name in code.

### Text link CTA
Montserrat 700 14px, `.06em`, gold, ends with " →". Example: "RÉSERVER UN CRÉNEAU →". On hover the arrow slides 4px to the right (200ms).

### Header / Nav (`SiteHeader`)
Row: logo on the left, nav in the middle, outline pill "RÉSERVER" on the right. This pill is the site-wide booking entry (there is no floating booking tab). `padding: 28px 40px`, items wrap. Logo in the mockup is typographic: "studio" (Montserrat 500 15px) + "124" (Montserrat 900 40px, transparent fill, `-webkit-text-stroke: 1.5px #E8AE43`). **Replace with the real logo file** in production (see Assets). Active link is gold. Under 1024px collapse the nav into a menu button (44×44px, `aria-expanded`) that opens a full-screen dark overlay.

### Marquee strip (`Marquee`)
Flat, quiet band between two 1px `--line` rules, `padding: 24px 0`, no rotation, no gold background. Content: Montserrat 700 18px (20px from `sm`), `.14em` tracking, uppercase, `--text-subtle`; items separated by a 6px gold dot (`aria-hidden`), `gap: 40px`. The list is duplicated so that `translateX(-50%)` loops cleanly over 28s, linear, infinite. Respect `prefers-reduced-motion: reduce` by stopping the animation.

### Facts list (`FactsList`)
Rows with `border-bottom: 1px solid #3c3c3c` (plus a top border on the list), `padding: 18px 0`, label on the left (16px white), value on the right (`#9e9e9e`, or gold for prices).

### Service card (`ServiceCard`)
Whole card is a link. Image `aspect-ratio: 4/5; radius 20px`. Title row: name (Montserrat 800 22px) and index number in gold (14px) on the right. Description (15px, `#bdbdbd`). `gap: 18px`. Four cards in a row on desktop (`flex: 1 1 280px`).

### Space card (`Spaces`)
Image `aspect-ratio: 4/5; radius 28px` (`--r-frame`), zooms to 1.03 on card hover. H3 26px, body 16px, text link CTA. Optional price shown to the right of the title (Inter 500 16px gold).

### Step card (`StepCard`)
`border: 1px solid #3c3c3c; radius 20px; padding: 32px`. Number "01" in Montserrat 900 44px, transparent fill with 1.2px gold stroke. H3 20px, body 15px.

### Chip / filter button (`Chip`)
`min-height: 44px; radius 999px; padding: 0 20px`, Inter 14px. Selected: gold background, `#1c1c1c` text, weight 600, no border, `aria-pressed="true"`. Unselected: transparent, white text, 1px `#555555` border.

### Form controls
Label above the field (13px `#bdbdbd`, gap 8px). Input: `height 48px; radius 12px; border 1px #4a4a4a; background #252525; color #fff; padding 0 14px; 15px`. Date input uses `color-scheme: dark`. Textarea: 4 rows, `padding 12px 14px`. Submit: full-width gold pill, `min-height 56px`. Add a visible focus ring everywhere: `outline: 2px solid #E8AE43; outline-offset: 2px`.

### Heroes (`HeroBackdrop`, `PageHero`)
- **Home hero:** full-screen photo (`min-height: 100svh`) behind a dark gradient; eyebrow, H1, then the lead on the left and the two buttons on the right (stacked on mobile); a scroll cue and the street address along the bottom. No inline photo, no portrait chip, no divider.
- **Inner-page hero (with a photo):** `min-height: 640px`, 78svh from `md`; huge uppercase title bottom-left with the serif intro. No divider and no scroll cue. Used by Services, Tarifs, Contact, Atelier cinéma, Appartement and Galerie.
- **Inner-page hero (no photo):** title block only, for the booking pages.

### Footer (`Footer`)
One footer on every page, Galerie included. Top: "Une question ? Écrivez-nous.", the e-mail address as a giant link (Montserrat 900, `clamp(24px, 6.2vw, 88px)`), buttons "Réserver le studio" and "Écrire sur WhatsApp". Then a 4-column grid between 1px rules (2 columns on phones): Le site (nav), Services (the four expertises + Matériel compris), Studio (address, access, phone, payment pill "Virement bancaire"), Suivre (Instagram, TikTok, YouTube, WhatsApp, each a round icon with its handle). Then the partner logos ("Avec le soutien de", 28px tall, 60% opacity). Bottom bar: logo, "© 2026 Studio 124 · CEICRP ASBL", legal links, "Built by DRP Buildlab" (links to drpbuildlab.com), "Retour en haut".

### Icons
Simple stroke icons, 18px, `stroke-width 1.8–2.2`. Arrow, location pin, Instagram, YouTube, WhatsApp, play. Use `lucide-react` or inline SVG. No emoji.

## 6. Motion

- Marquee loop: 28s linear.
- Link hover: colour to `--gold-hover`, 150ms.
- Text link hover: the arrow slides 4px right, 200ms.
- Card hover (service, space, gallery): image scales to 1.03 inside an `overflow: hidden` wrapper, 300ms ease-out.
- Everything turns off under `prefers-reduced-motion: reduce`.
