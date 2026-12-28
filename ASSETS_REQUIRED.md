# Assets & Pre-Deployment Verification Checklist

This document tracks every business detail, official brand asset, and photograph status before **Gnapika Computer Shopee** publishes this website publicly.

## 1. Original Photo Preservation

All 11 owner-supplied photographs are preserved untouched inside `./originals/` (excluded from public `./dist` output).

## 2. Current Edited Photography Status

Every public photo slot across the website now uses a **high-resolution, human-free, clutter-free, neatly stocked architectural edit** derived directly from the owner's reference photographs:

| Media Key | Current Source | Status | Notes |
| --- | --- | --- | --- |
| `reception-counter` | `src/assets/edited/reception-brand-wall.jpg` | High-res, clean & human-free | Real reception wall & brushed-gold circular emblem with person, chair, and desk clutter removed. |
| `brand-emblem` | `src/assets/edited/brand-emblem-clean.jpg` | High-res, clean & human-free | Tight architectural close-up of the cleaned reception emblem & displayed laptops. |
| `store-exterior` | `src/assets/edited/store-exterior.jpg` | High-res, clean & human-free | Real storefront signboard (`9493471414, 8522972321`) with parked motorcycles, helmets, slippers, wires, trash, and flyers removed; cropped above upstairs neighbor signage. |
| `store-entrance` | `src/assets/edited/store-entrance.jpg` | High-res, vehicle-free, clean evening edit | Enhanced night storefront photo with all 3 parked motorcycles/scooters, slippers, fairy lights, wires, flyers, glare, and chalk removed; warm LED-framed twin glass doors, signboard, and potted plants preserved cleanly. |
| `asus-display` | `src/assets/edited/product-display.jpg` | High-res, clean, stocked & human-free | Full ASUS & HP display corner with laptop-only Zenbook graphic (no human poster), two open display laptops, stocked lower shelves, stacked HP Smart Tank & Brother printer boxes, and all floor clutter/AC plug removed. |
| `showroom-shelf` | `src/assets/edited/showroom-interior.jpg` | High-res, clean, stocked & human-free | Full wide showroom interior with marble floor, 4 aligned demo laptops, tidy ASUS boxes, clean beige rear door panel, color-grouped stocked rear shelves, and all people/chairs/water jar/boxes removed. |
| `workshop-shelves` | `src/assets/edited/workshop-bench.jpg` | High-res, clean, stocked & human-free | Full repair workshop with aligned desktop PC towers, 4 laser printers, RTX GPU boxes, uniform grey storage bins, anti-static service mats, still fan, and all people/clutter/wires removed. |
| `hardware-boxes` | `src/assets/edited/hardware-towers-clean.jpg` | High-res, clean, stocked & human-free | Focused detail from the cleaned workshop master showing aligned desktop towers, RTX boxes, printers, storage bins, and tidy anti-static service mats. |

> **Note:** Minor microscopic print text on small background boxes/posters (e.g., side text on the Data Recovery chart or stacked printer boxes) shows typical image-retouching micro-artifacts at extreme zoom. Replace with original DSLR/phone photos later if desired.

### Dedicated Product Catalogue Images (`src/assets/products/`)

Product category cards (`P-01`–`P-09`) on Home, `/products`, and the Interactive Panel setup service (`/services#interactive-panel-setup`) use dedicated, human-free, local `1200×900` (`4:3`) product photography — completely separate from the real shop interior photos (which stay in Hero, "Seen inside our store", Workshop, Gallery, and Contact):

| Media Key | Source File | Category | Notes |
| --- | --- | --- | --- |
| `prod-laptops` | `src/assets/products/prod-laptops.jpg` | `P-01` Laptops | Studio silver & graphite-black dual laptops on pale concrete plinth (unbranded, replace with exact in-stock hero shots anytime). |
| `prod-interactive-panel` | `src/assets/products/prod-interactive-panel.jpg` | `P-02` Interactive flat panels / `srv-interactive-panels` | Studio 75" 4K interactive flat panel on mobile rolling stand with docked stylus (unbranded). |
| `prod-printers` | `src/assets/products/prod-printers.jpg` | `P-03` Printers & original inks | Clean multifunction color laser printer product shot. |
| `prod-desktops` | `src/assets/products/prod-desktops.jpg` | `P-04` Desktop PCs & towers | Studio compact matte-black desktop tower + 24" monitor + wireless keyboard/mouse (unbranded). |
| `prod-components` | `src/assets/products/prod-components.jpg` | `P-05` Graphics cards, SSDs & RAM | Macro DDR4 RAM modules & CPU motherboard hardware shot. |
| `prod-accessories` | `src/assets/products/prod-accessories.jpg` | `P-06` Accessories & peripherals | Ergonomic wireless mouse, compact speaker, over-ear headphones, and USB hub desk setup. |
| `prod-networking` | `src/assets/products/prod-networking.jpg` | `P-07` Networking & Wi-Fi | Clean matte-black multi-antenna dual-band Wi-Fi router. |
| `prod-monitors` | `src/assets/products/prod-monitors.jpg` | `P-08` Monitors & displays | Daylight dual-monitor productivity workspace shot. |
| `prod-cctv` | `src/assets/products/prod-cctv.jpg` | `P-09` CCTV & surveillance | Two clean white weather-resistant CCTV bullet cameras wall-mounted on textured concrete. |

> **Verification note:** Real shop photos (`src/assets/edited/`) are kept solely for store/workshop/gallery identity. Product images in `src/assets/products/` are illustrative category images (no prices, exact SKUs, or live stock claims) and can be replaced one-for-one with brand-supplied or owner-taken product shots without touching any page code.

## 3. Recommended Upgrade Photographs (Optional Before/After Launch)

If you later photograph the store during calm lighting or re-run retouching:

| Required Photo | Target Page / Section | Orientation | Recommended Min Resolution | Suggested Composition | Replacement File Path |
| --- | --- | --- | --- | --- | --- |
| Clean full repair workshop bench | Home (Workshop), Services, Gallery | Landscape (`4:3` or `16:9`) | `1600×1200` | Tidy diagnostic bench, screwdriver kit, open laptop on anti-static mat, zero loose papers or cables. | `src/assets/edited/workshop-bench.jpg` (update `workshop-shelves` import in `src/data/media.ts`) |
| Clean showroom floor wide shot | Gallery, About | Landscape (`4:3`) | `1600×1200` | Clear marble floor, straight verticals, lights on, zero shipping boxes or chairs cluttering center aisle. | `src/assets/edited/showroom-wide.jpg` |
| Dedicated CCTV installation example | Services (`cctv-solutions`), Products (`cctv-equipment`) | Landscape (`4:3`) | `1400×1050` | Real completed dome/bullet camera install photographed cleanly with permission. | `src/assets/edited/cctv-install.jpg` |
| Official vector logo (`.svg` or transparent `.png`) | Header, Footer, Favicon, OG | Square / horizontal | Vector `.svg` | Official Gnapika Computer Shopee logo master file (do not photograph signboard). | `public/images/brand/logo.svg` + set `logoPath` in `src/config/business.ts` |

## 4. Business Information Requiring Owner Verification Before Public Launch

Known facts currently populated directly from your prompt, official storefront signage, and verified Google Maps listing:
- Business name: `Gnapika Computer Shopee`
- Regional name (read from right-side ASUS fascia): `జ్ఞాపిక కంప్యూటర్ షాపీ`
- Full address: `D. No. 38-1-7, Opposite Indira Towers, American Hospital Road, MG Road, Vijayawada, Andhra Pradesh 520002`
- Google Maps & Directions link: `https://maps.app.goo.gl/wKUfEancfUFKaDeM9` (`16.5051892, 80.6317594`)
- Tagline (read from main fascia): `A house that cares for all your computer needs.`
- Phone numbers (read from main fascia): `+91 94934 71414`, `+91 85229 72321`
- Brands on display (read from signage & glass decals): `HP, Dell, Acer, ASUS, Lenovo, Apple, Intel, Canon, Brother, Epson`

**Items left blank or requiring explicit confirmation in `src/config/business.ts`:**
- [x] **Street address & door number:** Verified (`D. No. 38-1-7, Opposite Indira Towers, American Hospital Road, MG Road`).
- [x] **Postal code (PIN):** Verified (`520002`).
- [x] **Google Maps link & coordinates:** Verified (`https://maps.app.goo.gl/wKUfEancfUFKaDeM9`, `16.5051892, 80.6317594`).
- [ ] **Confirm WhatsApp number:** Verify whether `+91 94934 71414` (defaulted) or `+91 85229 72321` is the active business WhatsApp number.
- [ ] **Opening hours & weekly holiday:** Populate `hours` array and `weeklyHoliday`.
- [ ] **Business email:** Add `contact.email` if available (currently hidden cleanly).
- [ ] **Social media profiles:** Add verified links to `socialLinks` if desired.
- [ ] **Verify active services & product categories:** Review `src/data/services.ts` and `src/data/products.ts`; set `availability: 'unavailable'` for any item you do not want listed.
- [ ] **Production URL (`SITE_URL`):** Set `SITE_URL` environment variable in Cloudflare Pages once the final `.pages.dev` or custom domain is assigned so canonical URLs, Breadcrumb schema, and XML sitemap activate automatically.
- [ ] **Official GSTIN / legal verification:** Not shown on the site; confirm if you ever wish to display it in the footer or Privacy Policy.
