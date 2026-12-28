# Deployment Guide — Free Cloudflare Pages Hosting

This website is built as pure static output (`./dist`) for **zero-cost hosting** on **Cloudflare Pages** within free-tier limits.

## 1. Commercial Use & Free Tier Verification

Per Cloudflare's official documentation and terms, **commercial business websites are permitted on the Cloudflare Pages Free plan** (unlike some competing hobby tiers that restrict commercial use):

- **Static bandwidth & requests:** Unlimited and free.
- **Builds:** 500 builds/month (1 concurrent build, 20-minute timeout).
- **Files per deployment:** Up to 20,000 files (25 MiB max per file).
- **HTTPS:** Free automatic TLS certificate on `*.pages.dev` and custom domains.
- **Custom domains:** Optional — not required to launch (`https://<project>.pages.dev` works out of the box).
- **Cost:** ₹0 / $0 recurring cost for Phase 1 static hosting.
- **Note for Phase 2:** If dynamic Pages Functions / Workers APIs are later added for Gnapika Desk booking/tracking, those requests count toward the Cloudflare Workers Free quota (`100,000 requests/day`, `10 ms CPU/request`). Pure static HTML/CSS/image pages do not count against that quota.

## 2. Pre-Deployment Checklist

Before pushing to production:
1. Run `npm run validate:config` and review all items in `ASSETS_REQUIRED.md`.
2. Fill verified store details (`streetAddress`, `postalCode`, `whatsappNumber`, `hours`, `googleMapsUrl`, optional `email`) inside `src/config/business.ts`.
3. Confirm active services (`src/data/services.ts`) and product categories (`src/data/products.ts`).
4. Verify local checks succeed:
   ```bash
   npm run check
   npm run build
   npm run test:e2e
   ```

## 3. Git-Based Cloudflare Pages Setup

1. Push this repository to a private or public GitHub / GitLab repository.
2. Log in to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository and configure:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `22` (set env var `NODE_VERSION = 22`)
   - **Environment variable (once URL is assigned):** `SITE_URL = https://<your-site>.pages.dev` (or your future custom domain with no trailing slash). Setting `SITE_URL` automatically enables canonical links, Breadcrumb JSON-LD, and XML sitemap generation (`/sitemap-index.xml`).
4. Trigger deployment.
5. After confirming the live URL, uncomment and update the `Sitemap:` line in `public/robots.txt` if desired, and submit `/sitemap-index.xml` in Google Search Console.

## 4. Security Headers (`public/_headers`)

Cloudflare Pages automatically applies `public/_headers` to static responses:
- `Content-Security-Policy` (restricts scripts, images, fonts, frames, and disables forms/objects)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (blocks camera, mic, geolocation, payment, usb)
- `Strict-Transport-Security`
- `Cross-Origin-Opener-Policy` & `Cross-Origin-Resource-Policy`
- Long-lived immutable caching on `/_astro/*` and `/fonts/*`

## 5. Rollback Procedure

Cloudflare Pages retains previous deployments automatically (the 100 most recent deployments plus production). To roll back instantly:
1. Open **Workers & Pages** → your project → **Deployments**.
2. Locate the previous healthy deployment → click **⋯** → **Rollback to this deployment**.
3. Alternatively, revert the offending Git commit (`git revert <sha>`) and push to rebuild cleanly.

> **Do not deploy publicly** until the business owner explicitly approves the final verified store details and photographs listed in `ASSETS_REQUIRED.md`.
