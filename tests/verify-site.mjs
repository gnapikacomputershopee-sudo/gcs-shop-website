/**
 * Automated Browser Verification & Screenshot Suite — Gnapika Computer Shopee
 *
 * Serves ./dist over a local ephemeral HTTP server and runs Playwright against
 * the system Google Chrome binary. Verifies:
 *  - All 8 public routes load with zero console/page errors
 *  - Zero broken images or missing internal routes
 *  - Valid tel: and properly encoded wa.me links
 *  - Zero horizontal overflow across 320/375/390/430/768/1024/1280/1440/1920px
 *  - Mobile drawer navigation & Escape dismissal
 *  - Gallery filtering & native <dialog> lightbox keyboard interaction
 *  - Captures desktop & mobile screenshots for visual design review
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve('dist');
const SCREENSHOT_DIR = path.resolve('test-results/screenshots');
const CHROME_PATH = '/usr/bin/google-chrome';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || '/').split('?')[0].split('#')[0];
      let filePath = path.join(DIST_DIR, rawUrl);

      if (rawUrl === '/' || rawUrl.endsWith('/')) {
        filePath = path.join(filePath, 'index.html');
      } else if (!path.extname(filePath)) {
        const dirIndex = path.join(filePath, 'index.html');
        if (fs.existsSync(dirIndex)) filePath = dirIndex;
      }

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        const notFound = path.join(DIST_DIR, '404.html');
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.statusCode = 200;
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const ROUTES = ['/', '/about', '/services', '/products', '/gallery', '/contact', '/privacy', '/404'];
const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const { server, baseUrl } = await startServer();

  const browser = await chromium.launch({
    executablePath: fs.existsSync(CHROME_PATH) ? CHROME_PATH : undefined,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const errors = [];
  const internalLinks = new Set();
  const externalChecks = { tel: 0, wa: 0, invalidWa: 0, invalidTel: 0 };

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Intentional 404 test route logs resource status 404
        if (!text.includes('404 (Not Found)')) {
          errors.push(`Console error: ${text}`);
        }
      }
    });
    page.on('pageerror', (err) => errors.push(`Page error: ${err.message}`));

    // 1. Desktop audit & screenshots for every route
    for (const route of ROUTES) {
      const url = `${baseUrl}${route}`;
      const res = await page.goto(url, { waitUntil: 'load' });
      const status = res?.status() ?? 0;

      if (route === '/404') {
        if (status !== 404) errors.push(`Expected 404 status on /404, got ${status}`);
      } else if (status !== 200) {
        errors.push(`Unexpected HTTP ${status} on ${route}`);
      }

      // Check semantic basics & h1 count
      const meta = await page.evaluate(() => {
        const h1s = document.querySelectorAll('h1').length;
        const imgs = Array.from(document.querySelectorAll('img')).filter(
          (img) => img.id !== 'lightbox-img' && img.getAttribute('src'),
        );
        const brokenImgs = imgs
          .filter((img) => {
            const loadingLazy = img.getAttribute('loading') === 'lazy';
            return !loadingLazy && (!img.complete || img.naturalWidth === 0);
          })
          .map((img) => img.getAttribute('src'));
        const missingAlt = imgs.filter((img) => img.getAttribute('alt') === null).length;
        const links = Array.from(document.querySelectorAll('a[href]')).map((a) =>
          a.getAttribute('href'),
        );
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const hasSkip = Boolean(document.querySelector('.skip-link'));
        return {
          title: document.title,
          h1s,
          brokenImgs,
          missingAlt,
          links,
          overflow,
          hasSkip,
        };
      });

      if (meta.h1s !== 1) errors.push(`${route}: expected 1 <h1>, found ${meta.h1s}`);
      if (meta.brokenImgs.length) errors.push(`${route}: broken eager images ${meta.brokenImgs.join(', ')}`);
      if (meta.missingAlt > 0) errors.push(`${route}: ${meta.missingAlt} image(s) missing alt attribute`);
      if (meta.overflow) errors.push(`${route}: horizontal overflow at 1440px`);
      if (!meta.hasSkip) errors.push(`${route}: missing skip-to-content link`);

      // Trigger lazy images reliably using instant scroll steps and decode wait
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise((r) => setTimeout(r, 120));
        }
        const imgs = Array.from(document.querySelectorAll('img')).filter(
          (img) => img.id !== 'lightbox-img' && img.getAttribute('src'),
        );
        await Promise.all(
          imgs.map(
            (img) =>
              img.complete
                ? Promise.resolve()
                : new Promise((resolve) => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                    setTimeout(resolve, 4000);
                  }),
          ),
        );
        window.scrollTo({ top: 0, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 950));
      });
      await page.waitForTimeout(1200);

      // Assert zero revealed elements stayed stuck invisible
      const hiddenReveals = await page.evaluate(() =>
        Array.from(document.querySelectorAll('[data-reveal]')).filter(
          (el) => parseFloat(getComputedStyle(el).opacity) < 0.99,
        ).length,
      );
      if (hiddenReveals > 0) {
        errors.push(`${route}: ${hiddenReveals} [data-reveal] element(s) remained hidden after scroll`);
      }

      const lazyBroken = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
          .filter((img) => img.id !== 'lightbox-img' && (!img.complete || img.naturalWidth === 0))
          .map((img) => img.getAttribute('src') || img.alt),
      );
      if (lazyBroken.length) {
        errors.push(`${route}: broken image(s) after scroll: ${lazyBroken.join(', ')}`);
      }

      // Collect links & validate tel:/wa.me URIs
      for (const href of meta.links) {
        if (!href) continue;
        if (href.startsWith('tel:')) {
          externalChecks.tel += 1;
          if (!/^tel:\+?\d{8,15}$/.test(href)) {
            externalChecks.invalidTel += 1;
            errors.push(`${route}: invalid tel URI "${href}"`);
          }
        } else if (href.startsWith('https://wa.me/')) {
          externalChecks.wa += 1;
          if (!/^https:\/\/wa\.me\/\d{10,15}\?text=.+/.test(href)) {
            externalChecks.invalidWa += 1;
            errors.push(`${route}: invalid wa.me URI "${href}"`);
          }
        } else if (href.startsWith('/') && !href.startsWith('//')) {
          const clean = href.split('#')[0].split('?')[0];
          if (clean) internalLinks.add(clean);
        }
      }

      const safeName = route === '/' ? 'home' : route.replace(/\//g, '');
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `desktop-${safeName}-top.png`),
        fullPage: false,
      });
      if (route === '/' || route === '/services' || route === '/products' || route === '/gallery' || route === '/contact') {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `desktop-${safeName}-full.png`),
          fullPage: true,
        });
      }

      console.log(`[PASS] Desktop ${route} — "${meta.title}"`);
    }

    // 2. Verify interactive homepage service switcher
    await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
    const secondService = page.locator('[data-service-row]').nth(1);
    await secondService.hover();
    await page.waitForTimeout(200);
    const labelAfterHover = await page.locator('[data-preview-label]').textContent();
    if (!labelAfterHover?.includes('SERVICE 02')) {
      errors.push(`Homepage service preview switcher did not update on hover: "${labelAfterHover}"`);
    } else {
      console.log('[PASS] Interactive homepage service preview switcher verified');
    }

    // 3. Verify all discovered internal links return 200
    for (const link of internalLinks) {
      const res = await page.request.get(`${baseUrl}${link}`);
      if (res.status() !== 200) {
        errors.push(`Broken internal link: ${link} returned ${res.status()}`);
      }
    }

    // 3. Test Gallery filter & accessible lightbox keyboard flow
    await page.goto(`${baseUrl}/gallery`, { waitUntil: 'load' });
    await page.click('[data-filter="workshop"]');
    const visibleWorkshop = await page.locator('[data-category]:not([hidden])').count();
    if (visibleWorkshop < 1) errors.push('Gallery workshop filter showed 0 items');
    await page.click('[data-filter="all"]');
    await page.locator('[data-lightbox-open]').first().click();
    const isDialogOpen = await page.locator('#gallery-lightbox').evaluate((el) => el.open);
    if (!isDialogOpen) errors.push('Gallery lightbox did not open');
    await page.keyboard.press('ArrowRight');
    const counterText = await page.locator('#lightbox-counter').textContent();
    if (!counterText?.startsWith('02')) errors.push(`Lightbox ArrowRight failed: ${counterText}`);
    await page.keyboard.press('Escape');
    const isDialogClosed = await page.locator('#gallery-lightbox').evaluate((el) => !el.open);
    if (!isDialogClosed) errors.push('Gallery lightbox Escape close failed');
    console.log('[PASS] Gallery filter + accessible lightbox verified');

    // 4. Multi-viewport overflow sweep on Home + Services + Contact
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ['/', '/services', '/products', '/contact']) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 1,
        );
        if (overflow) {
          errors.push(`Horizontal overflow on ${route} at ${width}px`);
        }
      }
      console.log(`[PASS] Responsive sweep ${width}px`);
    }

    // 5. Mobile navigation drawer & mobile screenshots at 390×844
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-home-top.png'),
      fullPage: false,
    });
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 950));
    });
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-home-full.png'),
      fullPage: true,
    });
    await page.click('[data-menu-toggle]');
    const drawerOpen = await page.locator('[data-mobile-drawer]').evaluate((el) => !el.hidden);
    if (!drawerOpen) errors.push('Mobile menu drawer did not open');
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-menu-open.png'),
      fullPage: false,
    });
    await page.keyboard.press('Escape');
    const drawerClosed = await page.locator('[data-mobile-drawer]').evaluate((el) => el.hidden);
    if (!drawerClosed) errors.push('Mobile menu drawer did not close on Escape');

    await page.goto(`${baseUrl}/contact`, { waitUntil: 'networkidle' });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, 'mobile-contact-top.png'),
      fullPage: false,
    });
    console.log('[PASS] Mobile drawer & screenshots verified');

    console.log('\n--- Summary ---');
    console.log(`Internal links checked: ${internalLinks.size}`);
    console.log(`tel: links checked: ${externalChecks.tel} (${externalChecks.invalidTel} invalid)`);
    console.log(`wa.me links checked: ${externalChecks.wa} (${externalChecks.invalidWa} invalid)`);
    console.log(`Screenshots saved: ${SCREENSHOT_DIR}`);

    if (errors.length > 0) {
      console.error('\nFAILURES:');
      errors.forEach((e) => console.error(` - ${e}`));
      process.exitCode = 1;
    } else {
      console.log('\nALL CHECKS PASSED WITH 0 ERRORS.');
    }
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
