export type AvailabilityStatus = 'available' | 'on-enquiry' | 'unavailable';

export interface ServiceItem {
  /** Stable unique identifier reserved for future Gnapika Desk ERP mapping. */
  id: string;
  /** Human-readable catalog code shown in editorial indexes. */
  code: string;
  /** URL-friendly slug (used for anchors and future /services/[slug] or /book-service?service=... routes). */
  slug: string;
  /** Display name of the service. */
  name: string;
  /** Concise single-line category label. */
  group: 'repairs' | 'upgrades-builds' | 'security-networking' | 'printers-data';
  /** Short editorial summary for cards and homepage highlights. */
  shortDescription: string;
  /** Full description presented on /services. */
  detailedDescription: string;
  /** Practical issues and requests commonly addressed under this service. */
  commonIssues: string[];
  /** Optional key referencing an image entry in src/data/media.ts. */
  imageKey: MediaKey;
  /** Context-specific pre-filled WhatsApp enquiry text. */
  whatsappMessage: string;
  /** Display priority ascending. */
  order: number;
  /** Availability toggle for owner verification before launch. */
  availability: AvailabilityStatus;
  /** Whether to feature this service prominently on the homepage. */
  featured?: boolean;
  /** Future Gnapika Desk integration metadata (inactive in Phase 1). */
  integration: {
    supportsOnlineBooking: boolean;
    supportsStatusTracking: boolean;
    erpCategoryKey: string;
  };
}

export interface ProductCategory {
  /** Stable unique identifier reserved for future Gnapika Desk catalog mapping. */
  id: string;
  /** Catalog index number. */
  code: string;
  /** URL-friendly slug. */
  slug: string;
  /** Display name of the product category. */
  name: string;
  /** Short informative overview without fabricated prices or live stock claims. */
  description: string;
  /** Optional list of typical items within the category. */
  examples: string[];
  /** Brands verified to appear on Gnapika signage/displays where relevant. */
  brands: string[];
  /** Key referencing an image entry in src/data/media.ts. */
  imageKey: MediaKey;
  /** Context-specific pre-filled WhatsApp enquiry text. */
  whatsappMessage: string;
  /** Display priority ascending. */
  order: number;
  /** Availability state for owner configuration. */
  availability: AvailabilityStatus;
  /** Optional homepage highlight flag. */
  featured?: boolean;
}

export type GalleryCategory =
  | 'all'
  | 'store-exterior'
  | 'store-interior'
  | 'brand-counter'
  | 'products'
  | 'workshop';

export type MediaKey =
  | 'store-exterior'
  | 'store-entrance'
  | 'brand-emblem'
  | 'reception-counter'
  | 'showroom-shelf'
  | 'asus-display'
  | 'workshop-shelves'
  | 'hardware-boxes'
  | 'prod-interactive-panel'
  | 'prod-laptops'
  | 'prod-printers'
  | 'prod-desktops'
  | 'prod-components'
  | 'prod-accessories'
  | 'prod-networking'
  | 'prod-monitors'
  | 'prod-cctv';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  imageKey: MediaKey;
  /** Aspect hint used for composed editorial layout pacing. */
  layoutHint: 'wide' | 'standard' | 'detail';
  alt: string;
  order: number;
}

export interface ValidationIssue {
  severity: 'error' | 'warning';
  field: string;
  message: string;
}
