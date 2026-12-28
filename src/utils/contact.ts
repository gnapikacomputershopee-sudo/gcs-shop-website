import { businessConfig, getPrimaryPhone, getWhatsAppNumber } from '../config/business';

/**
 * Remove non-digit characters while preserving an optional leading plus for tel: URLs.
 */
function normalizeTelNumber(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  return trimmed.startsWith('+') ? `+${digits}` : digits;
}

/**
 * WhatsApp wa.me requires digits only including country code, with no '+' or spaces.
 */
function normalizeWhatsAppDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

/**
 * Build a safe tel: URI for click-to-call actions.
 */
export function buildTelHref(phoneNumber?: string): string | null {
  const source = phoneNumber ?? getPrimaryPhone()?.number;
  if (!source) return null;
  const normalized = normalizeTelNumber(source);
  return normalized.length >= 8 ? `tel:${normalized}` : null;
}

/**
 * Build a safe mailto: URI when email is configured.
 */
export function buildMailtoHref(subject?: string): string | null {
  const email = businessConfig.contact.email?.trim();
  if (!email) return null;
  if (!subject) return `mailto:${email}`;
  const params = new URLSearchParams({ subject });
  return `mailto:${email}?${params.toString()}`;
}

/**
 * Build a properly encoded wa.me enquiry URL.
 * Customers must manually press send inside WhatsApp — no message is submitted by the website.
 */
export function buildWhatsAppHref(message: string, overrideNumber?: string): string | null {
  const source = overrideNumber ?? getWhatsAppNumber();
  if (!source) return null;
  const digits = normalizeWhatsAppDigits(source);
  if (digits.length < 10) return null;
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encodedText}`;
}

export const enquiryMessages = {
  general:
    'Hello Gnapika Computer Shopee, I would like to enquire about your computer sales and services in Vijayawada.',
  storeVisit:
    'Hello Gnapika Computer Shopee, I am planning to visit your Vijayawada store and would like to confirm timings and directions.',
  serviceGeneral:
    'Hello Gnapika Computer Shopee, I would like to enquire about repair or servicing for my device.',
  laptopRepair:
    'Hello Gnapika Computer Shopee, I would like to enquire about laptop repair services.',
  desktopRepair:
    'Hello Gnapika Computer Shopee, I would like to enquire about desktop repair services.',
  hardwareUpgrade:
    'Hello Gnapika Computer Shopee, I would like to enquire about hardware upgrade options (SSD, RAM, or components).',
  cctv:
    'Hello Gnapika Computer Shopee, I would like to enquire about CCTV installation or maintenance.',
  productsGeneral:
    'Hello Gnapika Computer Shopee, I would like to check availability for a computer product or accessory.',
} as const;

export function buildServiceWhatsAppMessage(serviceName: string): string {
  return `Hello Gnapika Computer Shopee, I would like to enquire about ${serviceName.toLowerCase()} services.`;
}

export function buildProductWhatsAppMessage(categoryName: string): string {
  return `Hello Gnapika Computer Shopee, I would like to enquire about ${categoryName.toLowerCase()} availability.`;
}

export function getGoogleMapsLink(): string | null {
  return businessConfig.contact.directionsUrl || businessConfig.contact.googleMapsUrl || null;
}
