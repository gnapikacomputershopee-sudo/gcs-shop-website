import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Set SITE_URL in your deployment environment (for example Cloudflare Pages)
 * once the production URL or custom domain is confirmed.
 * Canonical tags, sitemap, and Open Graph URLs automatically activate when set.
 */
const configuredSiteUrl =
  process.env.SITE_URL?.trim() || 'https://gnapikacomputershopee.in';

export default defineConfig({
  output: 'static',
  site: configuredSiteUrl,
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [sitemap()],
  build: {
    format: 'directory',
    assets: '_astro',
  },
  image: {
    responsiveStyles: false,
    layout: 'constrained',
  },
  vite: {
    build: {
      cssCodeSplit: true,
    },
  },
});
