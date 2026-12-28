export interface PhoneEntry {
  /** Stable identifier for contact action analytics or future ERP mapping. */
  id: string;
  /** Human-readable label shown alongside the number where appropriate. */
  label: string;
  /** E.164 format or digits-only Indian mobile number with country code (e.g. "+919493471414"). */
  number: string;
  /** Pretty display format (e.g. "+91 94934 71414"). */
  display: string;
  /** Whether this number accepts voice calls. */
  supportsCall: boolean;
  /** Whether this number is confirmed active on WhatsApp. */
  supportsWhatsApp: boolean;
  /** Source note for pre-launch owner verification. */
  sourceNote?: string;
}

export interface BusinessHourEntry {
  days: string;
  opens: string;
  closes: string;
  closed?: boolean;
}

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface SeoConfig {
  /** Production site URL without trailing slash (optional until hosting URL is confirmed). */
  siteUrl?: string;
  /** Default title suffix appended to page titles. */
  titleTemplate: string;
  /** Default site-wide meta description. */
  defaultDescription: string;
  /** Path to Open Graph share image inside /public or generated asset. */
  ogImagePath: string;
  /** Optional Google Search Console verification token. */
  googleSiteVerification?: string;
  /** Primary locale string. */
  locale: string;
}

export interface BusinessConfig {
  legalName: string;
  shortName: string;
  regionalName?: string;
  tagline: string;
  logoPath?: string;
  address: {
    streetAddress?: string;
    landmark?: string;
    locality: string;
    region: string;
    postalCode?: string;
    country: string;
  };
  contact: {
    phones: PhoneEntry[];
    whatsappNumber?: string;
    email?: string;
    googleMapsUrl?: string;
    directionsUrl?: string;
    coordinates?: GeoCoordinates;
  };
  hours: BusinessHourEntry[];
  weeklyHoliday?: string;
  socialLinks: SocialLink[];
  /** Brand names visibly displayed on Gnapika Computer Shopee signage and interior displays. */
  verifiedBrands: string[];
  /** Genuine, non-fabricated operational principles confirmed for Phase 1 copy. */
  values: {
    id: string;
    index: string;
    title: string;
    description: string;
  }[];
  seo: SeoConfig;
}
