import fs from 'node:fs';
import path from 'node:path';

/**
 * Simple CLI pre-deployment checklist reading src/config/business.ts text
 * without requiring a runtime TypeScript loader.
 */
const configPath = path.resolve('src/config/business.ts');
const content = fs.readFileSync(configPath, 'utf8');

const checks = [
  { key: 'streetAddress', pattern: /streetAddress:\s*'[^']+'/, msg: 'Street address / door number is still unset (undefined).' },
  { key: 'postalCode', pattern: /postalCode:\s*'[^']+'/, msg: 'Postal code (PIN) is still unset (undefined).' },
  { key: 'email', pattern: /email:\s*'[^']+'/, msg: 'Business email is unset (optional, hidden until added).' },
  { key: 'googleMapsUrl', pattern: /(googleMapsUrl|directionsUrl):\s*'https?:\/\/[^']+'/, msg: 'Google Maps / directions link is not configured yet.' },
  { key: 'hours', pattern: /hours:\s*\[\s*\{/, msg: 'Opening hours array is empty (hidden until configured).' },
  { key: 'logoPath', pattern: /logoPath:\s*'[^']+'/, msg: 'Official vector/transparent logoPath unset (using typographic wordmark).' },
  { key: 'siteUrl', pattern: /siteUrl:.*|process\.env\.SITE_URL/, msg: '' },
];

console.log('Gnapika Computer Shopee — Pre-Deployment Config Audit');
console.log('====================================================');
let warnings = 0;

for (const c of checks) {
  if (!c.msg) continue;
  if (!c.pattern.test(content)) {
    warnings += 1;
    console.log(`[WARN] ${c.key}: ${c.msg}`);
  } else {
    console.log(`[OK]   ${c.key}`);
  }
}

if (!process.env.SITE_URL) {
  warnings += 1;
  console.log('[WARN] SITE_URL env var: unset — canonical URLs and sitemap activate when set in hosting.');
} else {
  console.log(`[OK]   SITE_URL=${process.env.SITE_URL}`);
}

console.log(`\nSummary: 0 blocking errors, ${warnings} pre-launch verification item(s).`);
console.log('See ASSETS_REQUIRED.md for owner verification checklist.');
