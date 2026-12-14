# Affordable Tree Service & Excavation LLC: Website

Official website for Affordable Tree Service & Excavation LLC, White House, Tennessee.
Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying. Canonical URLs, the sitemap, structured data and social previews all use it.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, services (tree + excavation), solutions split, why choose us, projects, process, reviews, service area, estimate form, final CTA |
| `/tree-services`, `/tree-services/[slug]` | Tree service category page and one page per tree service |
| `/excavation`, `/excavation/[slug]` | Excavation category page and one page per excavation service |
| `/projects` | Project gallery with category filters, lightbox and before/after slider |
| `/about`, `/reviews`, `/service-area` | Company, reviews and local service area |
| `/contact` | Estimate request form and contact details |

Every service page is statically generated with its own title, description, `Service` and breadcrumb structured data. The root layout adds `HomeAndConstructionBusiness` (LocalBusiness) data. `sitemap.xml`, `robots.txt`, the app icons and the Open Graph image are generated from the brand assets.

## Editing content

All business content lives in `src/content/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Name, phone, address, Facebook/Google links, Google rating and review count, `freeEstimates` flag |
| `services.ts` | Every service: card text, page copy, SEO title/description, icon |
| `media.ts` | Photo slots (hero, feature splits, final CTA, about, one per service) |
| `projects.ts` | Project gallery entries (optional `before` photo makes a before/after slider) |
| `reviews.ts` | Customer reviews copied exactly from Google/Facebook |
| `areas.ts` | Confirmed service-area towns and ZIP codes (powers the "Do you serve my property?" checker) |

### Adding photos

The site never shows stock photography as company work. Until real photos are added, each photo slot shows a branded panel built from the company's own logo artwork.

1. Put the photo in `public/images/` (project photos in `public/images/projects/`).
2. Reference it in `media.ts` or `projects.ts` with its real pixel `width` and `height` and a descriptive `alt`.

`next/image` handles resizing, AVIF/WebP and lazy loading. The project gallery and before/after comparisons appear automatically once `projects.ts` has entries. Until then, the Projects section points visitors to the Facebook page.

### Reviews

Paste reviews into `reviews.ts` exactly as they appear publicly, with the reviewer's public display name. Tag a review with service slugs (for example `["stump-grinding"]`) to feature it on that service page. Review stars are deliberately **not** added to structured data: Google does not show self-published review stars for local businesses.

## Estimate form delivery

The form (`src/components/forms/estimate-form.tsx`) posts to `src/app/api/estimate/route.ts`, which validates the request server-side (with a honeypot for spam bots). Photos are resized in the browser before upload. Configure **one** delivery option in the hosting environment:

- **Email via [Resend](https://resend.com):** `RESEND_API_KEY`, `ESTIMATE_TO_EMAIL` and optionally `ESTIMATE_FROM_EMAIL` (a sender on a domain verified in Resend). Photos are attached to the email.
- **Webhook:** `ESTIMATE_WEBHOOK_URL` receives the request as JSON (Zapier, Make, n8n, a CRM…). Photos are not forwarded.

If neither is configured, or delivery fails, the form doesn't fake a success. It shows the customer their details with buttons to call, send them by text message, copy them, or message the company on Facebook.

## Facts to confirm with the owner

Everything on the site comes from public sources: the BBB profile, the Alignable listing, the Facebook page and logo, and the project brief. Please confirm the following before launch:

- **Free estimates:** CTAs say "Request an Estimate". Set `freeEstimates: true` in `site.ts` once confirmed, and every CTA switches to "Get a Free Estimate".
- **Services from the brief that aren't in a public listing yet:** *Storm Damage Cleanup* and *Grading & Driveway Preparation* (marked `confirmed: false` in `services.ts`).
- **Service area:** only White House, TN is listed. Add confirmed nearby towns to `areas.ts`.
- **Rating:** 5.0 stars from 38 Google reviews (from the brief). Update `site.rating` as it changes.
- **Credentials:** no licensing, insurance, years-in-business or guarantee claims are made. Add them only if the owner confirms them.
- **Email address:** none is published on the site.

## Brand assets

- `assets/brand/logo-original.jpg`: the company's logo (source artwork).
- `scripts/brand-assets.mjs` builds the transparent logo lockup, tree and excavator marks and app icons in `public/brand/` and `src/app/`.
- `scripts/topo-assets.mjs` builds the topographic contour textures used as backgrounds.

Brand colors (`src/app/globals.css`): logo green `#37562C` (the `forest` scale), an earth scale that marks excavation content, and equipment yellow `#F0B429` for calls to action. Type: Archivo (headings), Source Sans 3 (body) and Playfair Display italic, which echoes the "Affordable" script on the logo.
