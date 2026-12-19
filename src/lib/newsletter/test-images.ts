import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Test-only CID copies: no uploads, external fetches or changes to the source artwork.
export async function embedNewsletterTestImages(html: string) {
  const publicRoot = await realpath(path.join(process.cwd(), 'public'));
  const hosts = new Set(['localhost', '127.0.0.1', '[::1]', 'yonkolevel.com', 'www.yonkolevel.com']);
  if (process.env.NEXT_PUBLIC_SITE_URL) hosts.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).hostname);
  if (process.env.VERCEL_URL) hosts.add(new URL(`https://${process.env.VERCEL_URL}`).hostname);
  const sources = Array.from(new Set(Array.from(html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g), match => match[1])));
  const attachments: { filename: string; content: string; contentType: string; contentId: string }[] = [];
  const embeddedSources: string[] = [];
  const contentIds = new Map<string, string>();
  const assetWarnings: string[] = [];
  let imageBytes = 0;

  for (const source of sources) {
    const url = new URL(source.replaceAll('&amp;', '&'));
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Test image URLs must use HTTP or HTTPS');
    const pathname = decodeURIComponent(url.pathname);
    const logo = pathname === '/images/logo.svg';
    const newsletterImage = /^\/images\/newsletter\/[a-zA-Z0-9_/-]+\.(?:jpg|jpeg|png)$/.test(pathname);
    if (!hosts.has(url.hostname) || (!logo && !newsletterImage)) {
      if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
        throw new Error(`Local image is outside the supported newsletter asset directory: ${pathname}`);
      }
      if (url.protocol !== 'https:') assetWarnings.push(`Use HTTPS for image: ${url.href}`);
      if (/\.(svg|webp)$/i.test(pathname)) assetWarnings.push(`Use PNG/JPEG for email compatibility: ${url.href}`);
      continue;
    }

    let bytes: Buffer;
    try {
      const file = await realpath(path.join(publicRoot, pathname));
      if (!file.startsWith(`${publicRoot}${path.sep}`)) throw new Error('Asset escapes public directory');
      bytes = await readFile(file);
    } catch {
      throw new Error(`Cannot embed newsletter asset: ${pathname}`);
    }
    if (logo) bytes = await sharp(bytes).resize({ width: 260 }).png().toBuffer();
    const metadata = await sharp(bytes).metadata();
    if (!['jpeg', 'png'].includes(metadata.format ?? '') || metadata.exif || metadata.iptc || metadata.xmp) {
      throw new Error(`Newsletter image must be PNG/JPEG without private metadata: ${pathname}`);
    }
    if (bytes.length > 160 * 1024 || (metadata.width ?? 0) > 1200) {
      throw new Error(`Newsletter image exceeds the 160 KiB / 1200px budget: ${pathname}`);
    }
    imageBytes += bytes.length;
    if (imageBytes > 500 * 1024) throw new Error('Inline newsletter images exceed the 500 KiB budget');
    const contentId = `newsletter-test-image-${attachments.length}@yonkolevel.com`;
    attachments.push({
      filename: logo ? 'yonko-logo.png' : path.basename(pathname),
      content: bytes.toString('base64'),
      contentType: metadata.format === 'png' ? 'image/png' : 'image/jpeg',
      contentId,
    });
    embeddedSources.push(url.href);
    contentIds.set(source, contentId);
  }

  html = html.replace(/(<img\b[^>]*\ssrc=")([^"]+)(")/g, (match, before: string, source: string, after: string) => {
    const contentId = contentIds.get(source);
    return contentId ? `${before}cid:${contentId}${after}` : match;
  });
  return { html, attachments, imageBytes, embeddedSources, assetWarnings };
}
