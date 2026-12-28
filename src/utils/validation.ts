import type { BusinessConfig } from '../types/business';
import type { ValidationIssue } from '../types/catalog';

/**
 * Validates business configuration prior to public deployment.
 * Missing optional fields produce warnings so local development can proceed
 * without exposing fabricated placeholder data on public pages.
 */
export function validateBusinessConfig(config: BusinessConfig): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!config.legalName.trim()) {
    issues.push({
      severity: 'error',
      field: 'legalName',
      message: 'Business legal name is required.',
    });
  }

  if (!config.address.locality.trim() || !config.address.region.trim()) {
    issues.push({
      severity: 'error',
      field: 'address',
      message: 'City (locality) and state (region) are required.',
    });
  }

  if (!config.address.streetAddress) {
    issues.push({
      severity: 'warning',
      field: 'address.streetAddress',
      message: 'Verified street address / door number is not configured yet.',
    });
  }

  if (!config.address.postalCode) {
    issues.push({
      severity: 'warning',
      field: 'address.postalCode',
      message: 'Postal code (PIN) is not configured yet.',
    });
  }

  if (config.contact.phones.length === 0) {
    issues.push({
      severity: 'warning',
      field: 'contact.phones',
      message: 'No phone numbers configured; click-to-call actions will be hidden.',
    });
  }

  if (!config.contact.whatsappNumber) {
    issues.push({
      severity: 'warning',
      field: 'contact.whatsappNumber',
      message: 'WhatsApp number is not configured; WhatsApp enquiry buttons will be hidden.',
    });
  }

  if (!config.contact.email) {
    issues.push({
      severity: 'warning',
      field: 'contact.email',
      message: 'Business email is not configured (optional, hidden until added).',
    });
  }

  if (!config.contact.googleMapsUrl && !config.contact.directionsUrl) {
    issues.push({
      severity: 'warning',
      field: 'contact.googleMapsUrl',
      message: 'Google Maps listing / directions URL is not configured yet.',
    });
  }

  if (config.hours.length === 0) {
    issues.push({
      severity: 'warning',
      field: 'hours',
      message: 'Business hours are not configured yet; hours block is hidden.',
    });
  }

  if (!config.logoPath) {
    issues.push({
      severity: 'warning',
      field: 'logoPath',
      message: 'Official vector/transparent logo file not configured; using typographic wordmark.',
    });
  }

  if (!config.seo.siteUrl) {
    issues.push({
      severity: 'warning',
      field: 'seo.siteUrl',
      message: 'SITE_URL environment variable is unset; canonical URLs and XML sitemap wait until set.',
    });
  }

  return issues;
}
