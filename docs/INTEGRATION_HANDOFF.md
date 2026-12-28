# Gnapika Desk — Future Integration Handoff Guide

This document is written for the engineering agent responsible for integrating this static public website with **Gnapika Desk** (the existing desktop ERP and billing application) in Phase 2.

> **Current status (Phase 1):** Zero backend endpoints, zero databases, zero authentication, zero booking forms, and zero mock sync logic exist in this codebase. All integration hooks are structural data & component conventions only.

---

## 1. Existing Website Architecture

- Static **Astro** site (`output: 'static'`) with strict TypeScript (`tsconfig.json`).
- UI layouts are separated cleanly from structured data (`src/config/business.ts`, `src/data/*.ts`, `src/types/*.ts`).
- Production output builds to `./dist/` for Cloudflare Pages free static hosting.

## 2. Service Data Model (`src/data/services.ts` & `src/types/catalog.ts`)

Each service conforms to `ServiceItem`:
- `id` — permanent unique ID (e.g., `srv-laptop-repair`)
- `code` — display index (`"01"`–`"09"`)
- `slug` — URL-friendly anchor/route slug (e.g., `laptop-repair`)
- `group` — `'repairs' | 'upgrades-builds' | 'security-networking' | 'printers-data'`
- `availability` — `'available' | 'on-enquiry' | 'unavailable'`
- `integration.erpCategoryKey` — uppercase mapping key reserved for Gnapika Desk (`LAPTOP_REPAIR`, `DESKTOP_REPAIR`, `HARDWARE_UPGRADE`, `GENERAL_SERVICE`, `DATA_RECOVERY`, `CUSTOM_PC_BUILD`, `PRINTER_SERVICE`, `CCTV_SERVICE`, `NETWORKING`)
- `integration.supportsOnlineBooking` / `integration.supportsStatusTracking`

## 3. Product Category Data Model (`src/data/products.ts`)

Each category conforms to `ProductCategory`:
- `id` — permanent unique ID (`prd-laptops`, `prd-desktops`, `prd-components`, `prd-printers`, `prd-accessories`, `prd-monitors`, `prd-cctv`, `prd-networking`)
- `code` — display code (`"P-01"`–`"P-08"`)
- `slug`, `name`, `description`, `examples[]`, `brands[]`, `availability`

## 4. Stable Identifier Conventions

- Services always begin with `srv-` (lowercase kebab-case).
- Product categories always begin with `prd-`.
- Gallery items always begin with `gal-`.
- Phone entries always begin with `phone-`.
- **Never rename existing IDs** once Gnapika Desk records reference them; add new records or toggle `availability: 'unavailable'` instead.

## 5. Business Configuration Structure (`src/config/business.ts`)

Single centralized `businessConfig: BusinessConfig` object holding name, regional Telugu name, tagline, logo path, address, phones, WhatsApp number, email, Google Maps links, coordinates, hours, weekly holiday, social links, verified brands, values, and SEO config. Replace or augment read-only metadata in Phase 2 by syncing a JSON snapshot during build or fetching from an authenticated cloud edge cache.

## 6. Existing Contact Components

- `src/components/common/EnquiryAction.astro` — renders every service/product enquiry action across the site and attaches `data-action-channel`, `data-service-id`, and `data-product-category-id`.
- `src/utils/contact.ts` — pure helper functions building `tel:`, `mailto:`, and encoded `https://wa.me/` links.
- `src/components/contact/MobileContactBar.astro` — mobile bottom quick-action strip.

## 7. Recommended Extension Points for Service Booking (`/book-service`)

1. Add a new page `src/pages/book-service.astro` reusing `BaseLayout.astro`, `tokens.css`, and `services.ts`.
2. Accept optional query parameter `?service=<slug>` or `?serviceId=<id>` to pre-select the requested service cleanly.
3. Update `EnquiryAction.astro` (behind a feature flag in `business.ts` or environment variable) so services with `integration.supportsOnlineBooking === true` offer **Book service** (`/book-service?service=${slug}`) alongside direct WhatsApp/phone fallback.

## 8. Recommended Extension Points for Repair Status Tracking (`/track-service`)

1. Add `src/pages/track-service.astro` reusing `BaseLayout.astro` and design tokens.
2. Add a quiet header/footer navigation link (or place in Services/Contact first to keep primary nav clean).
3. Require **both** a short non-sequential Job Reference (e.g., `GCS-2026-XXXX`) **and** a secondary verifier (e.g., last 4 digits of registered phone or OTP) before returning status — never expose sequential IDs or full customer PII publicly.

## 9. Proposed Future API Contracts (Proposals Only — Not Implemented)

```http
POST /api/v1/service-requests
Content-Type: application/json
{
  "serviceId": "srv-laptop-repair",
  "customerName": "string",
  "phone": "+91XXXXXXXXXX",
  "deviceBrandModel": "string",
  "issueSummary": "string",
  "preferredDropoffDate": "YYYY-MM-DD",
  "turnstileToken": "string"
}
-> 201 Created: { "requestCode": "GCS-2026-...", "status": "RECEIVED" }

GET /api/v1/service-status?code=GCS-2026-...&phoneLast4=1234
-> 200 OK: { "requestCode": "...", "status": "DIAGNOSING|WAITING_PARTS|REPAIRING|READY|DELIVERED", "updatedAt": "ISO-8601", "publicNote": "string" }
```

## 10. Cloud Synchronization Layer (Recommended Architecture)

**Critical rule:** The customer's browser must **NEVER** connect directly to the store's local Gnapika Desk SQLite database, and the local desktop ERP must **NEVER** be exposed directly to the public internet.

Recommended topology:
1. **Static Public Site (Cloudflare Pages)** — zero runtime exposure, unchanged UX.
2. **Cloud Sync API (e.g., Cloudflare Workers + D1 or Supabase/Postgres)** — stores only *publicly necessary* booking submissions & sanitized status mirrors (`requestCode`, coarse status enum, timestamp, short public note).
3. **Outbound-only Sync Agent inside Gnapika Desk** — periodically initiates authenticated HTTPS requests *outward* from the shop PC to:
   - Pull new `service-requests` when online (resilient to shop internet drops / offline operation).
   - Push sanitized job status updates back to the cloud mirror.
   - Maintain a local idempotency queue so temporary outages never duplicate or lose jobs.

## 11. Security & Authentication Considerations

- Authenticate the Gnapika Desk desktop sync client using rotated per-device API tokens or signed HMAC requests over TLS (never ship sync secrets to frontend JS).
- Protect `/book-service` submissions with rate limiting + invisible bot protection (e.g., Cloudflare Turnstile).
- Update `public/_headers` `Content-Security-Policy` (`connect-src` and `form-action`) intentionally only when live API endpoints are introduced.
- Update `/privacy` before collecting any phone numbers, names, or device descriptions.
- Keep `phone`, address, and billing totals out of public status-lookup responses unless strongly authenticated (OTP/magic link).

## 12. Static Hosting Limitations

- Cloudflare Pages static assets are unlimited and free, but dynamic **Pages Functions / Workers** pull from the Workers free quota (`100,000 requests/day`, `10 ms CPU/request`).
- Keep all informational marketing pages prerendered as pure static HTML so they consume zero dynamic quota.

## 13. Required Changes for Dynamic Functionality

- Keep `output: 'static'` as default and either:
  - Call a separate Worker API origin from lightweight client JS on `/book-service` & `/track-service`, **OR**
  - Add `@astrojs/cloudflare` adapter selectively with `export const prerender = false;` only on dynamic routes/endpoints.

## 14. Recommended Migration Strategy

1. Deploy Phase 1 static site & confirm owner details first.
2. Stand up the cloud sync API + Gnapika Desk outbound sync agent in staging.
3. Add `/book-service` behind a feature flag while retaining WhatsApp/call fallbacks.
4. Roll out `/track-service` once real Gnapika Desk job tickets synchronize reliably.
5. Update `public/_headers`, `src/pages/privacy.astro`, and navigation once verified.

## 15. Preserving Existing UI During Integration

- Reuse `BaseLayout.astro`, `tokens.css` variables, rectangular `.btn` styles, `.rule-top`/`.rule-bottom` hairline layout, and `Space Grotesk` / `Manrope` / `IBM Plex Mono` typography on all new routes so `/book-service` and `/track-service` feel natively part of the original website.
- Never replace `src/styles/` tokens with external CSS frameworks.
