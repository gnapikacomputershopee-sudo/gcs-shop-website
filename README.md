# Gnapika Computer Shopee — Static Business Website

Official Phase 1 public-facing static website for **Gnapika Computer Shopee** (Vijayawada, Andhra Pradesh, India).

Built with **Astro**, strict **TypeScript**, semantic HTML5, custom CSS design tokens, self-hosted fonts, and zero backend infrastructure. Ready for free static deployment on Cloudflare Pages and clean future integration with **Gnapika Desk**.

## Technology Stack

- **Astro** (static site generation + image optimization to WebP)
- **TypeScript** (strict mode)
- **Custom CSS** (CSS custom properties, Grid, Flexbox — no Tailwind templates, Bootstrap, or UI kits)
- **Vanilla JavaScript** (mobile menu, gallery filter, accessible native `<dialog>` lightbox, non-blocking section reveal)
- **Self-hosted Fonts** via `@fontsource` (`Space Grotesk`, `Manrope`, `IBM Plex Mono`) — zero third-party font requests
- **Playwright** (multi-viewport verification, link checks, accessibility basics, screenshot capture)

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start local dev server (http://localhost:4321)
npm run check        # Run Astro & strict TypeScript diagnostics
npm run build        # Build static output to ./dist
npm run preview      # Preview production ./dist locally
npm run validate:config  # Audit missing pre-launch business info
npm run curate:photos    # Re-run sharp editorial photo crop/color-grade pipeline
npm run test:e2e         # Run Playwright automated browser verification suite
```

## Project Structure

```text
gnapika-website/
├── originals/                 # Preserved raw owner-supplied photos (never served publicly)
├── public/
│   ├── images/og-default.jpg  # Social sharing Open Graph preview image
│   ├── favicon.svg            # Crisp geometric Gnapika monogram favicon
│   ├── robots.txt
│   └── _headers               # Cloudflare Pages security & caching headers
├── scripts/
│   ├── curate-photos.mjs      # sharp photo cropping & warm-editorial color grading
│   └── validate-config.mjs    # Pre-launch business configuration checklist
├── src/
│   ├── assets/
│   │   ├── curated/           # Clean human-free color-graded crops from real photos
│   │   └── edited/            # AI-cleaned human/clutter-free master photos of real store
│   ├── components/
│   │   ├── common/            # BrandMark, EnquiryAction
│   │   ├── contact/           # MobileContactBar
│   │   ├── navigation/        # Header, Footer
│   │   ├── sections/          # VisitStoreBand
│   │   └── seo/               # SeoHead (meta, OG, JSON-LD)
│   ├── config/business.ts     # Centralized business info & verified details
│   ├── data/                  # services.ts, products.ts, gallery.ts, media.ts
│   ├── layouts/BaseLayout.astro
│   ├── pages/                 # /, /about, /services, /products, /gallery, /contact, /privacy, /404
│   ├── styles/                # tokens.css, typography.css, global.css, utilities.css
│   ├── types/                 # business.ts, catalog.ts
│   └── utils/                 # contact.ts, validation.ts
├── tests/verify-site.mjs      # Automated Playwright test suite
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── INTEGRATION_HANDOFF.md
│   └── DEPLOYMENT.md
├── ASSETS_REQUIRED.md
└── README.md
```

## Updating Business Information & Content

1. **Phone numbers, address, hours, email, Google Maps URL, social links:** Edit `src/config/business.ts`. Unconfigured optional fields are automatically hidden from public pages instead of showing placeholders.
2. **Services:** Edit `src/data/services.ts`. Keep every `id` (e.g. `srv-laptop-repair`) stable — these identifiers are reserved for future Gnapika Desk ERP mapping.
3. **Product categories:** Edit `src/data/products.ts`. This is an informational showroom catalogue only (no cart, checkout, or unverified pricing).
4. **Photographs:** Replace files inside `src/assets/edited/` or update imports in `src/data/media.ts`. Every page automatically consumes Astro's optimized WebP output.
5. **Pre-launch check:** Run `npm run validate:config` to see every optional or unverified detail remaining before going live.

## Known Limitations (Phase 1 Scope)

- No online booking, repair tracking, customer login, database, or e-commerce checkout (intentionally deferred to the Gnapika Desk integration phase).
- Street address, postal code, store timings, email, Google Maps URL, and `SITE_URL` are left blank until confirmed by the business owner.
- Phone numbers (`94934 71414` and `85229 72321`) were read directly from the official storefront signboard photograph — confirm WhatsApp availability before publishing.
- Some secondary interior photographs use tight human-free crops from the owner's real store photos (see `ASSETS_REQUIRED.md`).

## Further Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Gnapika Desk Integration Handoff](docs/INTEGRATION_HANDOFF.md)
- [Free Cloudflare Deployment Guide](docs/DEPLOYMENT.md)
- [Assets & Verification Checklist](ASSETS_REQUIRED.md)
