# Studio 124 — Website redesign (demo project)

A demo rebuild of the **Studio 124** website (photo & video studio rental, Rue Verte 124, 1030 Schaerbeek, Brussels).
The current site runs on Wix at https://www.studio124.be. This project turns the approved design mockup into a working front-end.

- **Design source:** the "Studio 124 redesign mockup" canvas (two artboards: *Accueil* and *Galerie*).
- **Language of the site:** French (`lang="fr"`).
- **Scope:** two pages (Home, Gallery), one shared layout, responsive from 360 px to 1440 px+.
- **Out of scope for the demo:** the booking engine (we link to the existing `https://booking.studio124.be/`), a CMS, payments, and the inner pages (Atelier cinéma, Appartement, Tarifs). Those nav links point to anchors on the home page for now.

## Documents in this folder

| File | What it covers |
| --- | --- |
| `README.md` | This overview, setup and definition of done |
| `DESIGN_SYSTEM.md` | Colours, typography, spacing, radii, every reusable component with exact values |
| `PAGES.md` | Section-by-section specs for the Home and Gallery pages, including responsive behaviour and interactions |
| `CONTENT.md` | All French copy, links and contact details, ready to paste |
| `IMPLEMENTATION.md` | Tech stack, folder structure, data models, build steps, SEO, accessibility and QA checklists |

Read them in this order: README → DESIGN_SYSTEM → PAGES → IMPLEMENTATION. Use CONTENT while you build.

## Design references

The layout combines four references, and keeps the Studio 124 palette:

| Reference | What we took from it |
| --- | --- |
| [I'm Photo — self-service photo studio landing page](https://dribbble.com/shots/23267012-I-m-Photo-self-service-photo-studio-landing-page) | Hero: giant uppercase headline with a pill-shaped photo set inside it, a tall arched photo, a round inset portrait, and a giant wordmark band |
| [Website for a photo studio in Florence](https://dribbble.com/shots/26662435-Website-for-a-photo-studio-in-Florence) | Gallery page: framed hero with a white caption box, a vertical "book the studio" tab, an asymmetric editorial grid with numbered captions |
| [House of Productions (Behance)](https://www.behance.net/gallery/175051991/House-of-productions-a-Music-production-company) | Dark services grid with image tiles, contact block pairing a map and a form |
| [ShutterBug — Photo Studio Landing Page](https://dribbble.com/shots/21311822-ShutterBug-Photo-Studio-Landing-Page) | Scrolling keyword strip, photo collage next to a list of facts |

## Quick start

```bash
npx create-next-app@latest studio124 --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd studio124
npm run dev
```

Then follow the build steps in `IMPLEMENTATION.md`.

## Definition of done

- Both pages match the mockup at 1440 px (spacing, type sizes and colours within a couple of pixels).
- Both pages work at 375 px with no horizontal scrolling (the marquee strip excepted, which is clipped).
- Gallery filters work and are keyboard accessible.
- All booking CTAs open `https://booking.studio124.be/`.
- Lighthouse: Accessibility ≥ 95, SEO ≥ 95, Performance ≥ 90 on desktop.
- No placeholder boxes left: every picture slot is filled with a real studio photo (see *Assets* in `IMPLEMENTATION.md`).
