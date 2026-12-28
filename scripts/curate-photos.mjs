/**
 * Real-Photo Editorial Curation & Color Grading Pipeline
 *
 * Uses `sharp` to extract clean, human-free, clutter-free architectural crops
 * directly from the verified owner-supplied photos in `./originals/`, applies
 * restrained warm-editorial color grading matching the Warm Ivory / Carbon Black
 * design system, sharpens details gently, and saves high-quality masters into
 * `./src/assets/curated/` for Astro's responsive WebP/AVIF pipeline.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGINALS_DIR = path.resolve('originals');
const OUTPUT_DIR = path.resolve('src/assets/curated');
const PUBLIC_OG_DIR = path.resolve('public/images');

/**
 * Carefully verified crop coordinates (pixel values from original dimensions).
 * Every crop intentionally excludes people, parked motorcycles, helmets, sandals,
 * loose floor cardboard boxes, water jars, exposed cables, and desk clutter.
 */
const CURATED_SHOTS = [
  {
    name: 'brand-emblem',
    source: 'media_1798441787585_5f24fd13.jpg',
    // Architectural framing of the brushed-gold circular Gnapika emblem + Mac/Dell laptops
    rotateDeg: -1.4,
    extract: { left: 108, top: 205, width: 550, height: 325 },
    width: 1200,
    height: 710,
    grade: { brightness: 1.03, saturation: 0.96, sharpen: 0.95, tintWarm: true },
  },
  {
    name: 'store-exterior',
    source: 'media_1798441787483_6082d4b2.jpg',
    // Straightened fascia signboard with Gnapika Computer Shopee name, numbers & brands
    rotateDeg: -0.6,
    extract: { left: 196, top: 194, width: 554, height: 345 },
    width: 1200,
    height: 747,
    grade: { brightness: 1.04, saturation: 0.91, sharpen: 0.95, tintWarm: true },
  },
  {
    name: 'store-entrance',
    source: 'media_1798441787536_c3e99c6d.jpg',
    // Clean twin frameless glass doors with Gnapika decals, excluding slippers & bikes
    rotateDeg: 0.4,
    extract: { left: 52, top: 86, width: 874, height: 492 },
    width: 1320,
    height: 743,
    grade: { brightness: 1.05, saturation: 0.86, sharpen: 0.85, tintWarm: true },
  },
  {
    name: 'reception-counter',
    source: 'media_1798441787585_5f24fd13.jpg',
    // Wider upper shelving view showcasing laptops, top boxes & Gnapika emblem (human-free)
    rotateDeg: -1.4,
    extract: { left: 95, top: 128, width: 565, height: 392 },
    width: 1200,
    height: 832,
    grade: { brightness: 1.02, saturation: 0.93, sharpen: 0.9, tintWarm: true },
  },
  {
    name: 'asus-display',
    source: 'media_1798441787552_efc3e7f9.jpg',
    // Raised ASUS 3D wall lettering, Vivobook/Zenbook display & HP printer box (no floor boxes)
    rotateDeg: -0.5,
    extract: { left: 86, top: 208, width: 590, height: 382 },
    width: 1200,
    height: 777,
    grade: { brightness: 1.04, saturation: 0.86, sharpen: 0.9, tintWarm: true },
  },
  {
    name: 'showroom-shelf',
    source: 'media_1798441787560_e9684183.jpg',
    // Strictly cropped accessory & peripheral shelf wall — stops cleanly above head & chair!
    rotateDeg: 0,
    extract: { left: 540, top: 162, width: 266, height: 190 },
    width: 1064,
    height: 760,
    grade: { brightness: 1.07, saturation: 0.88, sharpen: 1.1, tintWarm: true },
  },
  {
    name: 'workshop-shelves',
    source: 'media_1798441787578_2408806c.jpg',
    // Strictly cropped workshop shelving: RTX boxes, HP/Brother printers & Dell/Acer towers
    rotateDeg: -0.7,
    extract: { left: 234, top: 208, width: 472, height: 248 },
    width: 1200,
    height: 630,
    grade: { brightness: 1.05, saturation: 0.9, sharpen: 1.05, tintWarm: true },
  },
  {
    name: 'hardware-boxes',
    source: 'media_1798441787605_7750e843.jpg',
    // Tightly focused hero shot of RTX GPU boxes & aligned desktop PC towers (100% human-free)
    rotateDeg: -0.6,
    extract: { left: 378, top: 214, width: 326, height: 238 },
    width: 1120,
    height: 817,
    grade: { brightness: 1.04, saturation: 0.92, sharpen: 1.05, tintWarm: true },
  },
];

async function curateOne(shot) {
  const inputPath = path.join(ORIGINALS_DIR, shot.source);
  const outputPath = path.join(OUTPUT_DIR, `${shot.name}.jpg`);

  let base = sharp(inputPath).rotate();
  if (shot.rotateDeg) {
    base = base.rotate(shot.rotateDeg, { background: { r: 235, g: 231, b: 222 } });
  }
  const rotatedBuf = await base.toBuffer();

  let pipeline = sharp(rotatedBuf)
    .extract(shot.extract)
    .resize({
      width: shot.width,
      height: shot.height,
      fit: 'cover',
      kernel: sharp.kernel.lanczos3,
    })
    // Subtle architectural contrast & editorial tonal curve
    .linear(1.07, -7)
    .modulate({
      brightness: shot.grade.brightness,
      saturation: shot.grade.saturation,
    });

  if (shot.grade.tintWarm) {
    // Gentle warm-ivory editorial highlight balance matching #F5F3EE canvas
    pipeline = pipeline.recomb([
      [1.02, 0.01, 0.0],
      [0.0, 1.0, 0.0],
      [0.0, 0.01, 0.96],
    ]);
  }

  pipeline = pipeline.sharpen({
    sigma: shot.grade.sharpen,
    m1: 0.8,
    m2: 1.4,
  });

  await pipeline
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(outputPath);

  return outputPath;
}

async function generateOgImage() {
  // Produce a crisp 1200x630 Open Graph social sharing image from the curated brand wall
  const src = path.join(OUTPUT_DIR, 'brand-emblem.jpg');
  const out = path.join(PUBLIC_OG_DIR, 'og-default.jpg');
  await fs.mkdir(PUBLIC_OG_DIR, { recursive: true });
  await sharp(src)
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out);
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  for (const shot of CURATED_SHOTS) {
    const out = await curateOne(shot);
    const stat = await fs.stat(out);
    console.log(`Curated ${path.basename(out)} (${Math.round(stat.size / 1024)} KB)`);
  }
  await generateOgImage();
  console.log('Generated public/images/og-default.jpg');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
