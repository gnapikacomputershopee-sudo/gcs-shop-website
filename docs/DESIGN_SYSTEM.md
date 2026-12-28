# Design System — Gnapika Computer Shopee

## 1. Creative Direction Research & Selection

Three genuinely distinct directions were evaluated before implementation:

| Direction | Aesthetic | Evaluation | Decision |
| --- | --- | --- | --- |
| **1. Warm Workshop Editorial** | Swiss editorial × Braun industrial minimalism × warm ivory stone & carbon black | Harmonizes directly with Gnapika's real marble floor, cream reception counter, brushed-gold circular emblem, and charcoal fascia board. Approachable for walk-in families, students, and offices in bright daytime conditions. High contrast and timeless maintainability. | **Selected** |
| 2. Monochrome Technical Sheet | Stark white/black dot-matrix hardware spec layout | Distinctive and precise, but skews cold/startup-like and clashes with the warm interior wood/marble photography. Less welcoming for a local Vijayawada service store. | Rejected |
| 3. Architectural Brass & Walnut | Dark espresso/charcoal backgrounds across all pages | Refined around the reception emblem, but heavy dark surfaces reduce daytime readability for service checklists, phone numbers, and directions on mobile devices. | Rejected (used selectively as one dark workshop & footer anchor instead) |

## 2. Colour Tokens (`src/styles/tokens.css`)

All text/background pairs were verified programmatically for **WCAG 2.2 AA+** contrast:

| Token | Hex / Value | Usage | Contrast vs Background |
| --- | --- | --- | --- |
| `--color-canvas` | `#F5F3EE` | Primary warm ivory page ground | — |
| `--color-canvas-alt` | `#EBE7DE` | Subtle tonal band separation | — |
| `--color-surface-white` | `#FFFFFF` | Catalogue & legal reading surfaces | — |
| `--color-surface-dark` | `#171717` | Workshop showcase anchor & footer | — |
| `--color-ink` | `#171717` | Headings, primary text | **16.17:1** on `#F5F3EE` |
| `--color-ink-secondary` | `#434648` | Lead & body prose | **8.58:1** on `#F5F3EE` |
| `--color-ink-muted` | `#595C5F` | Captions, mono metadata, labels | **6.07:1** on `#F5F3EE` / **5.45:1** on `#EBE7DE` |
| `--color-accent` | `#D74722` | Hairline markers, active rules, monogram dot | Decorative / large UI accent |
| `--color-accent-hover` | `#BE3B19` | Filled accent buttons & mobile WhatsApp bar | **5.48:1** with `#FFFFFF` text |
| `--color-accent-text` | `#B53717` | Text links & inline accent words on light | **5.37:1** on `#F5F3EE` |
| `--color-ink-on-dark` | `#F5F3EE` | Primary text on `#171717` | **16.17:1** |
| `--color-ink-on-dark-muted` | `#BAB7B0` | Secondary/meta text on `#171717` | **8.95:1** |
| `--color-accent-on-dark` | `#EF6E4C` | Accent text & focus ring on dark | **5.98:1** |

Only **one** primary accent hue (Vermilion) is used across the entire website.

## 3. Typography (100% Self-Hosted)

Loaded locally from `@fontsource` (zero external CDN requests):
- **Display & Headings:** `Space Grotesk` (`400`, `500`, `700`) — geometric, architectural, tight-tracked (`-0.03em` to `-0.038em`).
- **Body & UI:** `Manrope` (`400`, `500`, `600`, `700`) — crisp, neutral legibility at all mobile widths.
- **Technical Labels, Numbers & Indexes:** `IBM Plex Mono` (`400`, `500`) with `font-variant-numeric: tabular-nums` for phone numbers, store codes (`01`–`09`, `P-01`–`P-08`), and figure captions.

## 4. Layout & Anti-Slop Principles

- **Max container width:** `1360px` (`780px` for long-form legal reading on `/privacy`).
- **Edge geometry:** Razor-sharp `0px` photography plates, `2px` rectangular industrial buttons, `1px` hairline structural rules — zero bloated rounded SaaS cards, zero drop shadows, zero glassmorphism, zero purple/blue gradients.
- **Rhythm:** Consecutive sections intentionally alternate structure and surface:
  - Editorial asymmetric hero (`canvas`) → Quote + brand index strip (`alt`) → Sticky photo + hairline service ledger (`canvas`) → Variable-span catalogue plates (`white`) → High-contrast workshop diptych (`dark`) → Tabular numbered values list (`canvas`) → Store visit split (`alt`).
- **Motion:** Subtle CSS transitions (`150ms`–`380ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) and non-blocking `IntersectionObserver` section reveals that automatically stay visible if JS is disabled or `prefers-reduced-motion: reduce` is enabled.

## 5. Responsive & Accessibility Standards

- Mobile-first breakpoints verified across `320`, `375`, `390`, `430`, `768`, `1024`, `1280`, `1440`, and `1920px`.
- Touch targets ≥ `40–52px` (`min-height: 46px` primary buttons, `52px` fixed mobile bottom contact bar with bottom body clearance).
- Skip-to-content link, strict single `<h1>` per page, semantic landmarks, high-visibility `2px solid #D74722` `:focus-visible` outlines, Escape-dismissible mobile drawer & native `<dialog>` gallery lightbox.
