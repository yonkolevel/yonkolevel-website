// Email-safe JPEG covers, composed from the existing homepage artwork.
// Uses the same optional external Playwright setup as app-diagrams/render.mjs:
// PLAYWRIGHT_MODULE=/path/to/playwright node scripts/build-newsletter-assets.mjs
// Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.
// Set NEWSLETTER_PHOTOS_DIR to the directory containing Ricardo's supplied photos
// to rebuild the Batch Baby and Push Play strips. Originals are never modified.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'public/images/newsletter/issue-001');
const font = (await fs.readFile(path.join(root, 'public/fonts/DepartureMono/DepartureMono-Regular.woff2'))).toString('base64');
const width = 1200;
const height = 680;
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH });

async function label(text, size, color = '#EDEDE8') {
  const page = await browser.newPage({ viewport: { width, height } });
  try {
    await page.setContent(`<style>
      @font-face { font-family: Departure; src: url(data:font/woff2;base64,${font}) format('woff2'); }
      body { margin: 0; background: transparent; }
      span { display: inline-block; font: ${size}px/1.2 Departure; color: ${color}; white-space: nowrap; }
    </style><span>${text}</span>`);
    await page.evaluate(() => document.fonts.ready);
    return await page.locator('span').screenshot({ omitBackground: true });
  } finally {
    await page.close();
  }
}

async function backdrop(file) {
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="white" opacity="0.18"/></svg>`);
  return sharp(path.join(root, file))
    .resize(width, height, { fit: 'cover' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png().toBuffer();
}

async function cover(name, background, layers) {
  await sharp({ create: { width, height, channels: 3, background: '#121212' } })
    .composite([{ input: await backdrop(background), top: 0, left: 0 }, ...layers])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(output, `${name}.jpg`));
  console.log(`${name}.jpg: ${width} × ${height}`);
}

try {
  const android = await sharp(path.join(root, 'public/products/midicircuit/marketing/mc-song.webp')).resize({ height: 600 }).png().toBuffer();
  const midicircuitIcon = await sharp(path.join(root, 'public/products/midicircuit/app-icon.png')).resize(96, 96).png().toBuffer();
  await cover('midicircuit-android', 'public/images/section-backgrounds/midicircuit-app-section-background.svg', [
    { input: midicircuitIcon, left: 80, top: 168 },
    { input: await label('MIDICIRCUIT', 44), left: 80, top: 308 },
    { input: await label('ANDROID BETA', 22, '#FF5C24'), left: 80, top: 384 },
    { input: android, left: 754, top: 40 },
  ]);

  await sharp(path.join(root, 'public/products/pushplay/marketing/pp-mac-iphone-ipad.webp'))
    .resize({ width: 1200, withoutEnlargement: true })
    .flatten({ background: '#121212' })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(output, 'push-play.jpg'));
  console.log('push-play.jpg: original homepage artwork, no crop or title overlays');

  const camera = await sharp(path.join(root, 'public/products/invisible-camera/marketing/ic-viewfinder.webp')).resize({ height: 600 }).png().toBuffer();
  await cover('invisible-camera', 'public/images/section-backgrounds/invisible-camera-app-section-background.svg', [
    { input: await label('INVISIBLE', 44), left: 80, top: 250 },
    { input: await label('CAMERA', 44), left: 80, top: 318 },
    { input: await label('FILM LOOKS IN MOTION', 22, '#F3B23F'), left: 80, top: 402 },
    { input: camera, left: 754, top: 40 },
  ]);
} finally {
  await browser.close();
}

// The same PNG fallback used in inbox tests, now publicly hosted for broadcasts.
await sharp(path.join(root, 'public/images/logo.svg'))
  .resize({ width: 260 })
  .png()
  .toFile(path.join(output, 'yonko-logo.png'));

// Small copies for small thumbnails; never attach the full-size blog/shop photos.
for (const [source, name, thumbnailWidth] of [
  ['public/images/blog/adc-japan-2026/og-cover.jpg', 'adc-japan.jpg', 352],
  ['public/images/blog/midicircuit-v2-launch/midicircuit-pins.jpg', 'midicircuit-pins.jpg', 152],
]) {
  await sharp(path.join(root, source)).rotate()
    .resize({ width: thumbnailWidth, withoutEnlargement: true })
    .toColourspace('srgb')
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(output, name));
}

const photosDirectory = process.env.NEWSLETTER_PHOTOS_DIR;
if (photosDirectory) {
  for (const strip of [
    { name: 'batch-baby.jpg', files: ['IMG_3533.JPG', 'IMG_3535.JPG'], tileWidth: 546, tileHeight: 728 },
    { name: 'push-play-in-action.jpg', files: ['IMG_3800.JPG', 'IMG_3797.JPG', 'IMG_3806.JPG'], tileWidth: 392, tileHeight: 392 },
  ]) {
    const gutter = 12;
    const layers = await Promise.all(strip.files.map(async (file, index) => ({
      input: await sharp(path.join(photosDirectory, file)).rotate()
        .resize(strip.tileWidth, strip.tileHeight, { fit: 'inside' })
        .toColourspace('srgb').png().toBuffer(),
      left: index * (strip.tileWidth + gutter),
      top: 0,
    })));
    await sharp({ create: {
      width: strip.files.length * strip.tileWidth + (strip.files.length - 1) * gutter,
      height: strip.tileHeight,
      channels: 3,
      background: '#191919',
    } }).composite(layers)
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(path.join(output, strip.name));
  }
} else {
  console.log('Photo strips unchanged; set NEWSLETTER_PHOTOS_DIR to rebuild them from the originals.');
}

for (const name of (await fs.readdir(output)).filter(name => /\.(jpg|png)$/.test(name))) {
  const file = path.join(output, name);
  const metadata = await sharp(file).metadata();
  console.log(`${name}: ${metadata.width} × ${metadata.height}, ${((await fs.stat(file)).size / 1024).toFixed(1)} KiB`);
}
