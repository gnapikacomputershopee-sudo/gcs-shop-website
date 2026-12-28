# Technical Architecture — Gnapika Computer Shopee

## 1. Overview

This is a **100% static**, zero-backend, zero-database Astro website engineered for low maintenance, fast load times, strict TypeScript safety, and clean future integration with **Gnapika Desk**.

- **Output mode:** `output: 'static'` in `astro.config.mjs` (outputs flat HTML/CSS/WebP/woff2 into `./dist/`).
- **Runtime dependencies:** Only `astro` and `@astrojs/sitemap` (zero React, zero client-side router, zero analytics SDKs, zero animation libraries).
- **CSS strategy:** Scoped component styles + four minimal global stylesheets (`tokens.css`, `typography.css`, `global.css`, `utilities.css`).
- **JavaScript budget:** Only two small native browser scripts exist across the entire site:
  1. `Header.astro` — mobile navigation drawer toggle, `aria-expanded` state, and `Escape` dismissal.
  2. `gallery.astro` — accessible category filter (`aria-pressed`) and native `<dialog>` lightbox keyboard controls.

## 2. Data Flow & Separation of Concerns

All business facts and catalogue entries live strictly outside UI markup:

```text
src/config/business.ts  ──► SeoHead, BrandMark, Header, Footer, VisitStoreBand, Contact, Privacy
src/data/services.ts    ──► Home (featured ledger), About (groups), Services (grouped spreads)
src/data/products.ts    ──► Home (featured plates), Products (informational catalogue rows)
src/data/gallery.ts     ──► Gallery (filterable grid + native <dialog> lightbox)
src/data/media.ts       ──► Centralized static ImageMetadata imports for Astro WebP pipeline
src/utils/contact.ts    ──► Safe tel:, mailto:, and encoded wa.me link builders
src/utils/validation.ts ──► TypeScript pre-deployment validation helper
```

No component hardcodes phone numbers, addresses, service lists, or product categories.

## 3. Component Responsibilities

| Component | Responsibility |
| --- | --- |
| `BaseLayout.astro` | Loads self-hosted `@fontsource` weights, global tokens/styles, `<SeoHead>`, `<Header>`, `<main>`, `<Footer>`, and mobile bottom bar. |
| `SeoHead.astro` | Generates unique `<title>`, meta description, conditional canonical URL (when `SITE_URL` is configured), Open Graph tags, Twitter Card, `ComputerStore` JSON-LD (no fake ratings), and `BreadcrumbList` JSON-LD. |
| `BrandMark.astro` | Geometric monogram + typographic wordmark; swaps automatically to an official vector/PNG logo when `businessConfig.logoPath` is set. |
| `EnquiryAction.astro` | Reusable Phase 1 CTA emitting safe `tel:` / `wa.me` links with stable `data-service-id` and `data-product-category-id` hooks for future Gnapika Desk integration. |
| `Header.astro` | Sticky navigation bar with `aria-current="page"` indicator and accessible full-height mobile drawer. |
| `Footer.astro` | Carbon Black anchor footer rendering only configured contact fields (gracefully hiding unset email, hours, or map links). |
| `MobileContactBar.astro` | Fixed bottom quick-action strip visible only below `768px` (body adds matching bottom clearance). |
| `VisitStoreBand.astro` | Reusable storefront visit & contact block shared cleanly across Home, About, Services, Products, and Gallery. |

## 4. Asset & Image Pipeline

- Original owner photographs are preserved untouched in `./originals/`.
- Edited/retouched masters live in `src/assets/edited/`; strictly cropped human-free color-graded derivatives live in `src/assets/curated/` (generated via `npm run curate:photos` using `sharp`).
- Astro's built-in image service generates responsive **WebP** variants (`widths` + `sizes`) with explicit dimensions and `loading="lazy"` below the fold (`loading="eager"` + `fetchpriority="high"` for LCP hero photography).
- Pre-deployment `npm run validate:config` audits missing optional owner fields cleanly without blocking local builds.

## 5. Why No Heavy Frameworks or External CDNs?

- Self-hosting `@fontsource` guarantees crisp typography with zero Google Fonts DNS/TLS round-trips and stronger visitor privacy.
- Zero client-side framework hydration eliminates megabytes of unused JavaScript on mobile connections.
- Astro + `sharp` + Cloudflare Pages delivers static files directly from edge cache with zero server cost.
