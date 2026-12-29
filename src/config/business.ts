import type { BusinessConfig } from '../types/business';

/**
 * Centralized Business Configuration — Gnapika Computer Shopee
 *
 * Known details come strictly from the owner prompt and the real storefront signage
 * photographs supplied with this project.
 *
 * Unverified optional details (street address, postal code, email, Google Maps URL,
 * exact opening hours, coordinates, social links) are intentionally left empty so
 * the site hides them gracefully instead of exposing placeholder values.
 *
 * Run `npm run validate:config` at any time to see what remains to verify before
 * public deployment.
 */
export const businessConfig: BusinessConfig = {
  legalName: 'Gnapika Computer Shopee',
  shortName: 'Gnapika',
  regionalName: 'జ్ఞాపిక కంప్యూటర్ షాపీ',
  tagline: 'A house that cares for all your computer needs.',
  // Set logoPath once an official vector/transparent logo file is supplied.
  logoPath: undefined,

  address: {
    streetAddress: 'D. No. 38-1-7, American Hospital Road, MG Road',
    landmark: 'Opposite Indira Towers',
    locality: 'Vijayawada',
    region: 'Andhra Pradesh',
    postalCode: '520002',
    country: 'IN',
  },

  contact: {
    // These two numbers are visibly printed on the official storefront signboard
    // ("Cell : 9493471414, 8522972321"). Owner should confirm which line accepts
    // WhatsApp enquiries before public launch.
    phones: [
      {
        id: 'phone-primary',
        label: 'Primary Mobile',
        number: '+919493471414',
        display: '+91 94934 71414',
        supportsCall: true,
        supportsWhatsApp: true,
        sourceNote: 'Printed on storefront signboard; confirm WhatsApp availability.',
      },
      {
        id: 'phone-secondary',
        label: 'Secondary Mobile',
        number: '+918522972321',
        display: '+91 85229 72321',
        supportsCall: true,
        supportsWhatsApp: false,
        sourceNote: 'Printed on storefront signboard.',
      },
    ],
    // Defaults to primary number printed on storefront; clear or change if different.
    whatsappNumber: '+919493471414',
    email: 'gnapikacomputershopee@gmail.com',
    googleMapsUrl: 'https://maps.app.goo.gl/wKUfEancfUFKaDeM9',
    directionsUrl: 'https://maps.app.goo.gl/wKUfEancfUFKaDeM9',
    // Exact pin resolved from https://maps.app.goo.gl/wKUfEancfUFKaDeM9 (!3d16.5051892!4d80.6317594)
    coordinates: {
      latitude: 16.5051892,
      longitude: 80.6317594,
    },
  },

  hours: [
    { days: 'Monday–Saturday', opens: '10:00', closes: '21:00' },
    { days: 'Sunday', opens: '', closes: '', closed: true },
  ],
  weeklyHoliday: 'Sunday',
  socialLinks: [],

  // Brands visibly present on Gnapika Computer Shopee storefront signage & interior displays.
  verifiedBrands: ['HP', 'Dell', 'Acer', 'ASUS', 'Lenovo', 'Apple', 'Intel', 'Canon', 'Brother', 'Epson'],

  values: [
    {
      id: 'sales-and-service',
      index: '01',
      title: 'Sales first, service backed',
      description:
        'Buy laptops, desktops, printers, components, and accessories directly from the same team that services and upgrades them.',
    },
    {
      id: 'practical-guidance',
      index: '02',
      title: 'Practical hardware matching',
      description:
        'Straightforward recommendations suited to your actual study, office, billing, design, or gaming workload.',
    },
    {
      id: 'clear-communication',
      index: '03',
      title: 'Clear communication',
      description:
        'We explain configurations, upgrade options, and repair faults clearly before you purchase or approve work.',
    },
    {
      id: 'local-support',
      index: '04',
      title: 'Local store accountability',
      description:
        'Inspect products in person and return to a real Vijayawada storefront counter whenever you need help.',
    },
  ],

  seo: {
    siteUrl: import.meta.env.SITE?.replace(/\/$/, '') || undefined,
    titleTemplate: '%s | Gnapika Computer Shopee — Vijayawada',
    defaultDescription:
      'Gnapika Computer Shopee in Vijayawada — computer sales for laptops, desktops, printers, RTX GPUs, SSDs, RAM, accessories, and CCTV, backed by expert repair & service.',
    ogImagePath: '/images/og-default.jpg',
    googleSiteVerification: undefined,
    locale: 'en_IN',
  },
};

export function getPrimaryPhone() {
  return businessConfig.contact.phones.find((p) => p.supportsCall) ?? null;
}

export function getWhatsAppNumber(): string | null {
  if (businessConfig.contact.whatsappNumber) {
    return businessConfig.contact.whatsappNumber;
  }
  const waPhone = businessConfig.contact.phones.find((p) => p.supportsWhatsApp);
  return waPhone?.number ?? null;
}

export function formatLocationLine(): string {
  const { streetAddress, landmark, locality, region, postalCode } = businessConfig.address;
  const parts = [streetAddress, landmark, locality, region].filter(Boolean);
  const base = parts.join(', ');
  return postalCode ? `${base} — ${postalCode}` : base;
}

export function hasFullAddress(): boolean {
  return Boolean(businessConfig.address.streetAddress);
}

export function hasGoogleMapsLink(): boolean {
  return Boolean(businessConfig.contact.directionsUrl || businessConfig.contact.googleMapsUrl);
}
