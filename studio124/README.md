# Studio 124 — site (demo)

Next.js 16 (App Router, Cache Components) + Tailwind CSS v4 build of the *Studio 124 redesign mockup*.
Specs live one folder up: `README.md`, `DESIGN_SYSTEM.md`, `PAGES.md`, `CONTENT.md`, `IMPLEMENTATION.md`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npm test         # booking rules and workflow (vitest)
```

## Where things are

| Path | What |
| --- | --- |
| `src/app/page.tsx`, `src/app/galerie/page.tsx` | Home and Galerie (from the mockup) |
| `src/app/{services,atelier-cinema,appartement,tarifs,contact}/page.tsx` | Inner pages, one per navbar item (no mockup — built from the design system). All pages are statically prerendered |
| `src/app/api/contact/route.ts` | Contact form endpoint (validates + logs; email sending is a TODO) |
| `src/app/globals.css` | Design tokens (`@theme`) |
| `src/content/*.ts` | **All copy, links and image slots** — edit here, not in components |
| `src/content/pages.ts` | Copy for the inner pages, taken from the current studio124.be |
| `src/components/page` | Shared inner-page sections: hero, photo strip, equipment, booking banner |
| `src/components/{ui,layout,home,gallery,services,atelier,appartement,tarifs,contact}` | Components, one folder per area |
| `src/lib/contact-schema.ts` | zod schema shared by the form and the API |
| `src/app/reserver`, `src/app/studio`, `src/lib/booking` | Booking system — see below |

## Adding the studio photos

Every picture slot is listed in `src/content/images.ts` (and gallery items in `src/content/gallery.ts`).
Put the JPEG in `public/images/…` and set its `src` — the placeholder box is replaced by an optimised
`next/image` automatically. Export at 2× display size, JPEG q80 (see IMPLEMENTATION.md § 7).

## Still to confirm with the client

- Original photos (none are in the mockup) and the logo as SVG.
- Map pin coordinates — `site.geo` in `src/content/site.ts` is approximate; also enables JSON-LD `geo`.
- "Loge maquillage" wording, "VOIR LA SÉRIE" targets, legal page URLs.
- Inner pages — search `[À CONFIRMER]` in `src/content/pages.ts`:
  - Atelier cinéma audience, dates and price; the registration PDF is still hosted on the old site — copy it to `public/`;
  - opening hours: the current Contact page says "24h/24 - 7j/7", the home page "sur rendez-vous";
  - "Sur devis" for photo, video, retouching and communication; the Retouche photo description;
  - apartment capacity and check-in / check-out times.
- Production email delivery for `/api/contact` (`CONTACT_TO` + provider key) and a shared rate-limit store.

## Booking system

A rebuild of booking.studio124.be inside this site. All "Réserver / Louer" buttons point to `site.bookingUrl` (`/reserver`); the final domain is still to be decided.

**How it works** (same as the old engine — the studio validates every request, payment is by bank transfer):

1. `/reserver` — five-step wizard: formula and duration → date and start time → project → contact → send. A live panel shows the indicative price; the server recomputes it.
2. The request is saved as **pending** and holds the slot. The customer gets an email with a tracking link (`/reserver/suivi?ref=S124-0001&k=…`); the studio gets a notification.
3. `/studio` (staff, password) — the studio **validates** (sets the amount, can add a message) → the customer receives the IBAN, a Belgian structured communication (`+++124/0000/00116+++`) and a scan-to-pay QR code on the tracking page. Or it **refuses** the request.
4. Unpaid after 24 h → **expired**, slot freed. Once the transfer arrives the studio clicks **Marquer comme payée** → **confirmed** + confirmation email.
5. Staff can also **block** time (phone bookings, maintenance) and cancel any booking.

| Path | What |
| --- | --- |
| `src/lib/booking/catalog.ts` | Services, prices, durations and rules (lead time, night notice, rush fee, horizon) — edit prices here |
| `src/lib/booking/{time,pricing,availability,reference}.ts` | Pure logic shared by browser and server (Brussels time, quotes, slot rules, references / IBAN / EPC QR) |
| `src/lib/booking/service.ts` | The workflow: every status change and email goes through here |
| `src/lib/booking/store/` | Postgres store (production) and JSON-file store (local dev, `.data/`) |
| `src/lib/booking/mail.ts` | Email texts; Resend when `RESEND_API_KEY` is set, otherwise printed in the terminal |
| `src/app/api/booking/*` | `GET availability` (busy periods only, no personal data) and `POST requests` |
| `sql/001_bookings.sql` | Schema; an exclusion constraint makes double booking impossible |

**Running it locally:** nothing to set up — bookings go to `.data/bookings.json`, emails appear in the terminal, staff password is `studio124`.
**Production:** copy `.env.example`, set `DATABASE_URL` (Neon pooled URL), run `npm run db:migrate`, and set `STUDIO_PASSWORD`, `SESSION_SECRET`, `APP_URL`, the bank details and `RESEND_API_KEY` as Worker secrets. On Cloudflare Workers the store opens one short-lived connection per call (sockets can't be shared across requests), and the file store refuses to run.

**Still to confirm with the studio** (marked `[À CONFIRMER]` / `[À VALIDER]`): IBAN/BIC, opening hours (the wizard currently allows 24/7 starts, on the hour), minimum lead time (2 h) and booking horizon (90 days), whether the technician is billed per hour (we use 35 €/h × duration, which matches the "+70 €" shown for 2 h), cancellation/refund policy and VAT status in `/reserver/conditions`.

**Not in this first version:** file uploads for visual references (links only), online payment (Mollie/Bancontact), the Apartment and Atelier cinéma bookings, per-person staff accounts, automatic reminder emails.

## Gotcha: ids must be unique across pages

Next 16 keeps visited pages mounted (hidden) after client navigation, so a hard-coded `id` that appears on two pages ends up twice in the DOM. Give section ids a page prefix and use `useId()` in client components (see `PageCta`'s `id` prop and `ContactForm`).
