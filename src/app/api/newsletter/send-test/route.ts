import { createHash } from 'node:crypto';
import { render, toPlainText } from '@react-email/render';
import { NextResponse } from 'next/server';
import * as React from 'react';
import { Resend } from 'resend';
import NewsletterEmail from '@/emails/NewsletterEmail';
import {
  collectNewsletterAssetWarnings,
  isNewsletterProps,
  resolveNewsletterRenderInput,
} from '@/lib/newsletter/render';
import { embedNewsletterTestImages } from '@/lib/newsletter/test-images';

export const runtime = 'nodejs';

function isAuthorized(request: Request) {
  const secret = process.env.INTERNAL_SECRET;
  return Boolean(secret && request.headers.get('x-internal-secret') === secret);
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'A JSON object is required.' }, { status: 400 });
  }
  const to = body.to ?? 'ricardo@yonkolevel.com';
  if (typeof to !== 'string' || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(to) || body.cc || body.bcc) {
    return NextResponse.json({ error: 'Test sends accept exactly one recipient email address.' }, { status: 400 });
  }
  if (body.theme !== undefined && body.theme !== 'light' && body.theme !== 'dark') {
    return NextResponse.json({ error: 'Theme must be light or dark.' }, { status: 400 });
  }
  if ((body.dryRun !== undefined && typeof body.dryRun !== 'boolean') || (body.embedImages !== undefined && typeof body.embedImages !== 'boolean')) {
    return NextResponse.json({ error: 'dryRun and embedImages must be booleans.' }, { status: 400 });
  }
  if (body.idempotencyKey !== undefined && (typeof body.idempotencyKey !== 'string' || !/^[A-Za-z0-9/_-]{1,256}$/.test(body.idempotencyKey))) {
    return NextResponse.json({ error: 'Invalid idempotency key.' }, { status: 400 });
  }

  const pkg = body.package && typeof body.package === 'object' && !Array.isArray(body.package)
    ? body.package as Record<string, unknown> : undefined;
  if (('props' in body && !isNewsletterProps(body.props)) || (pkg && 'props' in pkg && !isNewsletterProps(pkg.props))) {
    return NextResponse.json({ error: 'Invalid newsletter props.' }, { status: 400 });
  }
  const renderInput = resolveNewsletterRenderInput(body);
  const subject = `[TEST] ${renderInput.subject}`;
  if (/[\r\n]/.test(subject)) return NextResponse.json({ error: 'Subject must be a single line.' }, { status: 400 });
  const rendered = await render(React.createElement(NewsletterEmail, renderInput.props));
  let prepared: Awaited<ReturnType<typeof embedNewsletterTestImages>>;
  try {
    prepared = body.embedImages === false
      ? { html: rendered, attachments: [], imageBytes: 0, embeddedSources: [], assetWarnings: [] }
      : await embedNewsletterTestImages(rendered);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to prepare test images.' }, { status: 422 });
  }
  if (Buffer.byteLength(prepared.html) >= 102 * 1024) {
    return NextResponse.json({ error: 'Email HTML exceeds the 102 KiB clipping budget.' }, { status: 422 });
  }
  const from = process.env.NEWSLETTER_FROM_EMAIL ?? 'Yonko Level <onboarding@resend.dev>';
  const payload = { from, to: [to], subject, html: prepared.html, text: toPlainText(prepared.html), attachments: prepared.attachments };
  const idempotencyKey = typeof body.idempotencyKey === 'string'
    ? body.idempotencyKey
    : `newsletter-test/${createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 24)}`;
  const summary = {
    to, from, subject, idempotencyKey,
    theme: renderInput.props.theme ?? 'light',
    usedProvidedProps: renderInput.usedProvidedProps,
    inlineImages: prepared.attachments.length,
    imageBytes: prepared.imageBytes,
    htmlBytes: Buffer.byteLength(prepared.html),
    assetWarnings: Array.from(new Set([
      ...collectNewsletterAssetWarnings(renderInput.props).filter(warning => !prepared.embeddedSources.some(source => warning.endsWith(source))),
      ...prepared.assetWarnings,
    ])),
  };
  // This returns before creating a provider client: validation cannot accidentally send.
  if (body.dryRun === true) return NextResponse.json({ success: true, dryRun: true, ...summary });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'RESEND_API_KEY is not configured' }, { status: 500 });
  const { data, error } = await new Resend(apiKey).emails.send(payload, { idempotencyKey });
  if (error) return NextResponse.json({ error: error.message }, { status: 502 });
  return NextResponse.json({ success: true, id: data?.id, ...summary });
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const id = new URL(request.url).searchParams.get('id');
  if (!id || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)) {
    return NextResponse.json({ error: 'A valid email ID is required.' }, { status: 400 });
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'RESEND_API_KEY is not configured' }, { status: 500 });
  const { data, error } = await new Resend(apiKey).emails.get(id);
  if (error) return NextResponse.json({ error: error.message }, { status: 502 });
  return NextResponse.json({ id: data?.id, to: data?.to, subject: data?.subject, lastEvent: data?.last_event });
}
