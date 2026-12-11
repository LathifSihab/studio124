# Design system

Every value below comes from the mockup. Use these tokens. Don't add new colours or sizes without a reason.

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
| Editorial accent | **Instrument Serif** | 400, italic 400 | Only for the italic accent words in headlines and the hero side caption |
| Body / UI | **Inter** | 400, 500, 600 | Fallback: `'Open Sans', sans-serif` |

Load all three with `next/font/google` (see `IMPLEMENTATION.md`).

### Type scale

| Element | Font | Size | Weight | Line height | Tracking | Case |
| --- | --- | --- | --- | --- | --- | --- |
| Hero H1 | Montserrat | `clamp(52px, 7vw, 104px)` | 900 | 0.95 | -0.02em | UPPER |
| Gallery H1 "GALERIE" | Montserrat | `clamp(64px, 11vw, 168px)` | 900 | 0.9 | -0.03em | UPPER |
| H2 large ("NOS EXPERTISES") | Montserrat | 64px | 900 | 1 | 0 | UPPER |
| H2 standard | Montserrat | 52–56px | 900 | 1.02 | -0.01em | Sentence |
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
| `--r-pill` | `999px` | All buttons, chips, the inline hero image |
| `--r-card` | `20px` | Service images, step cards, map |
| `--r-collage` | `24px` | Collage tiles, contact form card |
| `--r-frame` | `28px` | Gallery hero frame (3px `--line-strong` border) |
| `--r-arch` | `240px 240px 24px 24px` | Hero arch image |
| `--r-arch-card` | `999px 999px 20px 20px` | "Trois espaces" arch images |
| `--r-input` | `12px` | Inputs and textarea |
| Booking tab | `10px 0 0 10px` | Vertical tab on the right edge |

Square corners (radius 0) are deliberate on the white gallery sections: images and the black "VOIR LA GALERIE" / "VOIR LA SÉRIE" buttons.

## 5. Components

### Button — primary (gold pill)
`background: --gold; color: --ink-on-gold; border-radius: 999px; padding: 18px 30px; Montserrat 800 14px; letter-spacing: .06em; uppercase`. Optional trailing arrow icon (18px, stroke 2.2). The header version is an outline pill: 1.5px gold border, gold text, `padding: 12px 22px`, 13px, weight 700.

### Button — secondary (outline pill)
`border: 1.5px solid #5a5a5a` (or `#ffffff` on photo backgrounds); white text; same size as primary; weight 700.

### Button — square dark (on white)
`background: #1c1c1c; color: #fff; padding: 16px 28px` (14px 22px small); Montserrat 700, 12–13px, `letter-spacing: .1em`; no radius.

### Text link CTA
Montserrat 700 14px, `.06em`, gold, ends with " →". Example: "RÉSERVER UN CRÉNEAU →".

### Vertical booking tab (`BookingTab`)
Fixed to the right edge, `top: 260px`, `writing-mode: vertical-rl`, gold background, `#1c1c1c` text, Montserrat 800 13px, `.18em` tracking, `padding: 22px 14px`, radius `10px 0 0 10px`, label "RÉSERVER LE STUDIO". Mockup has it absolute. In production make it `position: fixed`. Hide it under 768px and show the header CTA instead.

### Header / Nav (`SiteHeader`)
Row: logo on the left, nav in the middle, outline pill "RÉSERVER" on the right. `padding: 28px 40px`, items wrap. Logo in the mockup is typographic: "studio" (Montserrat 500 15px) + "124" (Montserrat 900 40px, transparent fill, `-webkit-text-stroke: 1.5px #E8AE43`). **Replace with the real logo file** in production (see Assets). Active link is gold. Under 1024px collapse the nav into a menu button (44×44px, `aria-expanded`) that opens a full-screen dark overlay.

### Marquee strip (`Marquee`)
Gold band, rotated `-1.2deg`, `margin: 0 -20px` so the edges don't show, `padding: 20px 0`. Content: Montserrat 900 26px uppercase, items separated by "◆" (`aria-hidden`), `gap: 36px`. The list is duplicated so that `translateX(-50%)` loops cleanly over 28s, linear, infinite. Respect `prefers-reduced-motion: reduce` by stopping the animation.

### Facts list (`FactsList`)
Rows with `border-bottom: 1px solid #3c3c3c` (plus a top border on the list), `padding: 18px 0`, label on the left (16px white), value on the right (`#9e9e9e`, or gold for prices).

### Service card (`ServiceCard`)
Whole card is a link. Image `aspect-ratio: 4/5; radius 20px`. Title row: name (Montserrat 800 22px) and index number in gold (14px) on the right. Description (15px, `#bdbdbd`). `gap: 18px`. Four cards in a row on desktop (`flex: 1 1 280px`).

### Arch card (`SpaceCard`)
Image `aspect-ratio: 3/4; radius 999px 999px 20px 20px`, H3 26px, body 16px, text link CTA. Optional price shown to the right of the title (Inter 500 16px gold).

### Step card (`StepCard`)
`border: 1px solid #3c3c3c; radius 20px; padding: 32px`. Number "01" in Montserrat 900 44px, transparent fill with 1.2px gold stroke. H3 20px, body 15px.

### Giant wordmark (`Wordmark`)
`STUDIO 124`, Montserrat 900, `clamp(40px, 12vw, 176px)`, line-height 1, `-0.03em`, centered, top and bottom 1px borders. "124" outlined in gold (2px stroke). Decorative (`aria-hidden`).

### Chip / filter button (`Chip`)
`min-height: 44px; radius 999px; padding: 0 20px`, Inter 14px. Selected: gold background, `#1c1c1c` text, weight 600, no border, `aria-pressed="true"`. Unselected: transparent, white text, 1px `#555555` border.

### Form controls
Label above the field (13px `#bdbdbd`, gap 8px). Input: `height 48px; radius 12px; border 1px #4a4a4a; background #252525; color #fff; padding 0 14px; 15px`. Date input uses `color-scheme: dark`. Textarea: 4 rows, `padding 12px 14px`. Submit: full-width gold pill, `min-height 56px`. Add a visible focus ring everywhere: `outline: 2px solid #E8AE43; outline-offset: 2px`.

### Image frames
- **Hero pill image** inside the H1: 180×88px, radius 999px, inline with the word "STUDIO".
- **Hero arch:** max 420px wide, 3:4, `--r-arch`.
- **Hero inset circle:** 150×150px, 6px `#252525` border, positioned bottom-left of the arch (`left: 0; bottom: 40px`).
- **Gallery hero frame:** 16:8 image inside a 3px `#4a4a4a` border with 28px radius; white caption box pinned `left: 24px; bottom: 24px`, max 460px, Inter 600 16px, `padding: 16px 20px`, square corners.

### Icons
Simple stroke icons, 18px, `stroke-width 1.8–2.2`. Arrow, location pin, Instagram, YouTube, WhatsApp, play. Use `lucide-react` or inline SVG. No emoji.

## 6. Motion

- Marquee loop: 28s linear.
- Link hover: colour to `--gold-hover`, 150ms.
- Card hover (service, gallery): image scales to 1.03 inside an `overflow: hidden` wrapper, 300ms ease-out.
- Everything turns off under `prefers-reduced-motion: reduce`.
