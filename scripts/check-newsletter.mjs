// Run against `npm run dev`: node scripts/check-newsletter.mjs
// Include browser theme-switching checks with PLAYWRIGHT_MODULE=/path/to/playwright
// and optionally CHROME_PATH=/path/to/chrome. No extra project dependency is needed.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd(), true);
const origin = process.env.NEWSLETTER_CHECK_ORIGIN ?? 'http://127.0.0.1:3000';
assert.ok(process.env.INTERNAL_SECRET, 'INTERNAL_SECRET is required for the preview API');

async function preview(body) {
  const response = await fetch(`${origin}/api/newsletter/preview`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-internal-secret': process.env.INTERNAL_SECRET,
    },
    body: JSON.stringify(body),
  });
  assert.equal(response.status, 200);
  return (await response.json()).html;
}

function assertPersonalIntro(html) {
  assert.match(html, /<a[^>]+href="https:\/\/x\.com\/its_txbrown"[^>]*>Ricardo<\/a>/);
  assert.match(html, /<p\b[^>]*>It’s been a long time[^<]+<\/p>/);
  assert.ok(html.includes('Life happened, but so did a lot of building.'));
  assert.ok(html.includes('Learn, Practise and Share'));
  assert.ok(html.includes('The Android beta has been available since summer'));
  assert.doesNotMatch(html, /A few things from us:/);
}

function assertPushPlayPhotos(html) {
  assert.match(html, /Push Play in action/);
  assert.match(html, /<img[^>]+src="[^"]+\/push-play-in-action\.jpg"/);
  assert.match(html, /<img[^>]+src="[^"]+\/push-play\.jpg"/, 'Keep the landing-page cover');
}

async function assertEmailImages(html) {
  const sources = [...new Set([...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(match => match[1]))];
  let totalBytes = 0;
  for (const source of sources) {
    const pathname = new URL(source).pathname;
    const bytes = await fs.readFile(fileURLToPath(new URL(`../public${pathname}`, import.meta.url)));
    totalBytes += bytes.length;
    assert.ok(bytes.length <= 160 * 1024, `${pathname} exceeds the 160 KiB image budget`);
    // Preserve the existing header/footer logo; its SVG inbox compatibility remains a send-readiness check.
    if (pathname === '/images/logo.svg') continue;
    const metadata = await sharp(bytes).metadata();
    assert.ok(['jpeg', 'png'].includes(metadata.format), `${pathname} must use an email-safe format`);
    assert.ok(metadata.width <= 1200, `${pathname} exceeds 2× the 600px email width`);
    assert.ok(!metadata.exif && !metadata.iptc && !metadata.xmp, `${pathname} must not retain private metadata`);
  }
  assert.ok(totalBytes <= 500 * 1024, `Total image payload exceeds 500 KiB: ${totalBytes}`);
  console.log(`Draft images: ${sources.length} unique assets, ${(totalBytes / 1024).toFixed(1)} KiB total`);
}

const feature = {
  variant: 'feature',
  appTag: 'Test app',
  headline: 'Main story',
  copy: 'Main story copy.',
  ctaText: 'Open main story',
  ctaUrl: 'https://yonkolevel.com/main',
};
const minimal = {
  issueNumber: '#TEST',
  issueDate: 'Draft',
  biggestNews: feature,
  culturalPicks: [],
  unsubscribeUrl: 'https://yonkolevel.com/unsubscribe',
};

// Every endpoint check below is explicitly non-sending.
async function dryRunTest(body = {}) {
  const response = await fetch(`${origin}/api/newsletter/send-test`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-internal-secret': process.env.INTERNAL_SECRET },
    body: JSON.stringify({ ...body, dryRun: true }),
  });
  return { response, result: await response.json() };
}
const unauthorisedTest = await fetch(`${origin}/api/newsletter/send-test`, {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ dryRun: true }),
});
assert.equal(unauthorisedTest.status, 401);
const unauthorisedStatus = await fetch(`${origin}/api/newsletter/send-test?id=00000000-0000-0000-0000-000000000000`);
assert.equal(unauthorisedStatus.status, 401);
for (const body of [{ to: ['one@example.com', 'two@example.com'] }, { to: 'one@example.com,two@example.com' }, { to: '' }, { theme: 'unknown' }, { cc: 'extra@example.com' }]) {
  assert.equal((await dryRunTest(body)).response.status, 400);
}
const testPreview = await dryRunTest();
assert.equal(testPreview.response.status, 200);
assert.equal(testPreview.result.dryRun, true);
assert.equal(testPreview.result.id, undefined, 'A dry run must never return a sent email ID');
assert.equal(testPreview.result.inlineImages, 9, 'All draft images, including the PNG logo fallback, must be embedded');
assert.deepEqual(testPreview.result.assetWarnings, []);
assert.ok(testPreview.result.imageBytes < 500 * 1024);
assert.ok(testPreview.result.htmlBytes < 102 * 1024);
assert.equal((await dryRunTest()).result.idempotencyKey, testPreview.result.idempotencyKey, 'Identical requests must deduplicate');
assert.notEqual((await dryRunTest({ subject: 'Different test subject' })).result.idempotencyKey, testPreview.result.idempotencyKey, 'Changed content must not collide with an older test');
for (const invalid of [{ ...minimal, appUpdates: [null] }, { ...minimal, shopPicks: [null] }, { ...minimal, biggestNews: { variant: 'changelog', items: [null] } }]) {
  assert.equal((await dryRunTest({ props: invalid })).response.status, 400);
  assert.equal((await dryRunTest({ package: { props: invalid } })).response.status, 400);
}
const nestedWarning = await dryRunTest({ embedImages: false, props: { ...minimal, appUpdates: [{ ...feature, imageUrl: 'http://localhost:3000/image.png' }] } });
assert.ok(nestedWarning.result.assetWarnings.some(warning => warning.includes('localhost:3000/image.png')));
const minimalTest = await dryRunTest({ props: minimal });
const revisedTest = await dryRunTest({ props: { ...minimal, editorialNote: 'A revised draft.' } });
assert.equal(minimalTest.response.status, 200);
assert.equal(revisedTest.response.status, 200);
assert.notEqual(minimalTest.result.idempotencyKey, revisedTest.result.idempotencyKey, 'Body edits must change the fallback key, even when issue and subject stay the same');
assert.equal((await dryRunTest({ props: { ...minimal, biggestNews: { ...feature, imageUrl: `${origin}/.env.local` } } })).response.status, 422, 'Local assets outside the image allowlist must be rejected');
console.log('Test-send API: auth, single-recipient guard, dry run, inline images and content-aware retry keys passed; no email sent.');

const drafts = {};
for (const theme of ['light', 'dark']) {
  const html = await preview({
    theme,
    props: {
      ...minimal,
      appUpdates: [{ ...feature, appTag: 'Second app', headline: 'Second story', ctaUrl: 'https://yonkolevel.com/second' }],
      shopPicks: [{ title: 'Shop item', note: 'Still available.', url: 'https://yonkolevel.com/shop' }],
    },
  });
  assert.match(html, /Second story/, 'App updates must appear in the email');
  assert.match(html, /href="https:\/\/yonkolevel.com\/second"/);
  assert.match(html, /From the shop/);
  assert.match(html, /Shop item/);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, 'Only the lead story should be h1');
  assert.match(html, /<h2\b[^>]*>Second story<\/h2>/);

  const legacy = await preview({ theme, props: minimal });
  assert.match(legacy, /Main story/);
  assert.doesNotMatch(legacy, /App updates|From the shop|Second story|Push Play in action|push-play-in-action\.jpg/);

  const draft = await preview({ theme });
  drafts[theme] = draft;
  assertPersonalIntro(draft);
  assert.ok(draft.includes('Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ'));
  assertPushPlayPhotos(draft);
  await assertEmailImages(draft);
  for (const text of ['Midicircuit', 'Push Play', 'Invisible Camera', 'ADC Japan 2026', 'Midicircuit pins']) {
    assert.ok(draft.includes(text), `Missing ${text} in ${theme} draft`);
  }
  assert.match(draft, /What We(?:&#x27;|&#39;|')re Into/);
  assert.match(draft, /EP-136 K\.O\. Sidekick/);
  assert.match(draft, /Batch Baby/);
  assert.match(draft, /My new favourite local coffee shop\./);
  assert.match(draft, /href="https:\/\/www\.batchbaby\.co\.uk\/"/);
  assert.match(draft, /<img[^>]+src="[^"]+\/batch-baby\.jpg"/);
  assert.match(draft, /href="https:\/\/teenage\.engineering\/products\/ep-136"/);
  assert.match(draft, /<img[^>]+src="[^"]+\/ep-136-sidekick\.jpg"/);
  assert.doesNotMatch(draft, /The Session|What Makes a Great Sample Pack|Music as Markdown/);
  assert.ok(Buffer.byteLength(draft) < 102 * 1024, 'Email must remain below the clipping threshold before provider processing');
}

const response = await fetch(`${origin}/newsletter/preview`);
assert.equal(response.status, 200);
const web = await response.text();
assertPersonalIntro(web);
assert.ok(web.includes('Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ'));
assertPushPlayPhotos(web);
for (const text of ['Push Play', 'Invisible Camera', 'ADC Japan 2026', 'From the shop', 'Midicircuit pins']) {
  assert.ok(web.includes(text), `Missing ${text} in the web draft`);
}
assert.match(web, /What We(?:&#x27;|&#39;|')re Into/);
assert.match(web, /EP-136 K\.O\. Sidekick/);
assert.match(web, /Batch Baby/);
assert.match(web, /My new favourite local coffee shop\./);
assert.match(web, /href="https:\/\/www\.batchbaby\.co\.uk\/"/);
assert.match(web, /<img[^>]+src="[^"]+\/batch-baby\.jpg"/);
assert.match(web, /href="https:\/\/teenage\.engineering\/products\/ep-136"/);
assert.match(web, /<img[^>]+src="[^"]+\/ep-136-sidekick\.jpg"/);
assert.doesNotMatch(web, /The Session|What Makes a Great Sample Pack|Music as Markdown/);
assert.equal((web.match(/<h1\b/g) ?? []).length, 1);
if (process.env.PLAYWRIGHT_MODULE) {
  const require = createRequire(import.meta.url);
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH });
  try {
    for (const theme of ['light', 'dark']) {
      for (const colorScheme of ['dark', 'light']) {
        for (const width of [320, 1146]) {
          const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme });
          try {
            await page.setContent(drafts[theme], { waitUntil: 'networkidle' });
            const rows = await page.locator('img[width="600"]').evaluateAll(images => images.map(image => {
              const row = image.closest('table');
              const style = getComputedStyle(row);
              return {
                background: style.backgroundColor,
                border: style.borderBottomColor,
                imageWidth: image.getBoundingClientRect().width,
                rowWidth: row.getBoundingClientRect().width,
              };
            }));
            const dark = theme === 'dark' || colorScheme === 'dark';
            const context = `${theme} email / ${colorScheme} viewer / ${width}px`;
            assert.equal(rows.length, 3, `Expected all three feature covers: ${context}`);
            for (const row of rows) {
              assert.equal(row.background, dark ? 'rgb(28, 28, 26)' : 'rgb(255, 255, 255)', `Cover gutters must match the section background: ${context}`);
              assert.equal(row.border, dark ? 'rgb(47, 47, 45)' : 'rgb(226, 225, 220)', `Cover dividers must follow the active theme: ${context}`);
              assert.equal(row.imageWidth, Math.min(width, 600), `Preserve cover width: ${context}`);
              assert.equal(row.rowWidth, width, `Preserve full-width section: ${context}`);
            }
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `No overflow: ${context}`);
          } finally {
            await page.close();
          }
        }
      }
    }
    console.log('Cover rows: explicit themes and automatic dark-mode switching passed at 320/1146px.');
  } finally {
    await browser.close();
  }
} else {
  console.log('Browser theme-switching checks skipped; set PLAYWRIGHT_MODULE to run them.');
}
console.log('Newsletter: app updates, shop, legacy props, both themes, and web draft passed.');
