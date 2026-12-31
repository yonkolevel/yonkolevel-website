// Uses the official Resend CLI. Rendering, draft creation and sending are separate actions.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify, parseArgs } from 'node:util';
import { toPlainText } from '@react-email/render';
import nextEnv from '@next/env';

const { values } = parseArgs({ options: {
  render: { type: 'boolean' },
  'dry-run': { type: 'boolean' },
  prepare: { type: 'boolean' },
  send: { type: 'string' },
  status: { type: 'string' },
  'expect-subscribers': { type: 'string' },
  'issue-ready': { type: 'boolean' },
  name: { type: 'string' },
  subject: { type: 'string' },
  help: { type: 'boolean' },
} });

if (values.help) {
  console.log(`Usage: npm run newsletter:broadcast -- [action]
  --render                 Export exact broadcast HTML/text; no provider API calls
  --dry-run                Check content, sender, segment and public assets (default)
  --prepare                Create/reuse one named draft, never send it
  --send ID --expect-subscribers N
                           Recheck the exact draft and current audience, then send once
  --status ID              Inspect an existing broadcast
  --issue-ready            Explicitly approve use of archived Issue #002
  --name NAME              Stable unique issue name; required for preflight, draft and send
  --subject SUBJECT        Subject for this issue; required for preflight, draft and send

Uses RESEND_API_KEY and RESEND_AUDIENCE_ID from .env.local.
Sender defaults to Yonko Level <team@yonkolevel.com>; override with NEWSLETTER_FROM_EMAIL.
Public assets must match local files exactly. A queued/sent broadcast is never resent.
After an uncertain create/send result, inspect the provider before retrying.`);
  process.exit(0);
}

nextEnv.loadEnvConfig(process.cwd());
const modes = ['render', 'dry-run', 'prepare', 'send', 'status'].filter(key => values[key] !== undefined);
assert.ok(modes.length <= 1, 'Choose exactly one action');
const mode = modes[0] ?? 'dry-run';
for (const key of ['send', 'status']) {
  if (values[key] !== undefined) assert.match(values[key], /^[a-f\d-]{36}$/i, `--${key} needs a broadcast UUID`);
}
const expected = Number(values['expect-subscribers']);
if (mode === 'send') assert.ok(Number.isSafeInteger(expected) && expected > 0, '--send requires --expect-subscribers N');
if (!['render', 'status'].includes(mode)) {
  assert.ok(values.name?.trim() && values.subject?.trim(), 'Explicit --name and --subject are required for this action');
}
const name = values.name?.trim() || 'newsletter-render-preview';
const subject = values.subject?.trim() || 'Newsletter render preview';
assert.ok(process.env.RESEND_API_KEY, 'RESEND_API_KEY is required');
const segmentId = process.env.RESEND_AUDIENCE_ID;
assert.ok(segmentId, 'RESEND_AUDIENCE_ID is required');
const from = process.env.NEWSLETTER_FROM_EMAIL || 'Yonko Level <team@yonkolevel.com>';
const senderDomain = from.match(/@([^<>\s]+)>?$/)?.[1];
assert.equal(senderDomain, 'yonkolevel.com', 'Broadcast sender must use the verified yonkolevel.com domain');
const output = path.resolve('.email-output/broadcast');
const execute = promisify(execFile);
const digest = value => createHash('sha256').update(value).digest('hex');

async function resend(args) {
  const { stdout } = await execute('npm', ['exec', '--yes', '--package=resend-cli@2.26.2', '--', 'resend', ...args, '-q'], {
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: 'https://yonkolevel.com' },
    maxBuffer: 2 * 1024 * 1024,
    timeout: 90000,
  });
  return JSON.parse(stdout);
}

async function listAll(args) {
  const items = [];
  let after;
  do {
    const page = await resend([...args, '--limit', '100', ...(after ? ['--after', after] : [])]);
    assert.ok(Array.isArray(page.data), 'Unexpected list response');
    items.push(...page.data);
    if (!page.has_more) break;
    const next = page.data.at(-1)?.id;
    assert.ok(next && next !== after, 'Invalid pagination cursor');
    after = next;
  } while (true);
  return items;
}

function summary(broadcast) {
  return { id: broadcast.id, name: broadcast.name, status: broadcast.status,
    from: broadcast.from, subject: broadcast.subject,
    segmentId: broadcast.segment_id ?? broadcast.audience_id,
    sentAt: broadcast.sent_at };
}

async function main() {
  if (mode === 'status') {
    console.log(JSON.stringify(summary(await resend(['broadcasts', 'get', values.status])), null, 2));
    return;
  }
  const flags = ['--name', name, '--from', from, '--subject', subject, '--segment-id', segmentId];
  const rendered = await resend(['broadcasts', 'create', ...flags, '--react-email', 'emails/NewsletterBroadcast.tsx', '--dry-run']);
  assert.equal(rendered.dryRun, true, 'Expected a non-sending CLI render');
  const html = rendered.request.html;
  assert.equal(typeof html, 'string');
  if (mode !== 'render') {
    assert.ok(!html.includes('[[TODO:'), 'The newsletter has unfinished [[TODO: ...]] placeholders; complete them before broadcast preflight, preparation or sending');
    assert.ok(!html.includes('#002') || values['issue-ready'], 'Issue #002 is archived; broadcast preflight, preparation and sending require --issue-ready');
  }
  assert.ok(html.includes('{{{RESEND_UNSUBSCRIBE_URL}}}'), 'Missing per-recipient unsubscribe URL');
  assert.ok(!html.includes('https://yonkolevel.com/preferences'), 'Broken preferences link must not be sent');
  assert.ok(html.includes('Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ'), 'Missing mailing address');
  assert.ok(Buffer.byteLength(html) < 102 * 1024, 'HTML exceeds Gmail clipping budget');
  const sources = [...new Set([...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(match => match[1]))];
  for (const source of sources) {
    const url = new URL(source);
    assert.equal(url.origin, 'https://yonkolevel.com', 'Images must use the production origin');
    assert.match(url.pathname, /^\/images\/newsletter\/[a-zA-Z0-9_/-]+\.(jpg|png)$/, 'Use newsletter JPEG/PNG assets only');
  }
  await mkdir(output, { recursive: true });
  const htmlFile = path.join(output, 'newsletter.html');
  const textFile = path.join(output, 'newsletter.txt');
  await writeFile(htmlFile, html);
  await writeFile(textFile, toPlainText(html));
  console.log(JSON.stringify({ action: mode, from, subject, htmlBytes: Buffer.byteLength(html),
    images: sources.length, htmlFile, textFile, contentHash: digest(html) }, null, 2));
  if (mode === 'render') return;

  const domains = await listAll(['domains', 'list']);
  assert.ok(domains.some(domain => domain.name === senderDomain && domain.status === 'verified'), 'Sender domain is not verified');
  const contacts = await listAll(['segments', 'contacts', segmentId]);
  assert.ok(contacts.every(contact => typeof contact.unsubscribed === 'boolean'), 'Unknown contact subscription status');
  const subscribed = contacts.filter(contact => !contact.unsubscribed).length;
  assert.ok(subscribed > 0, 'No subscribed contacts');
  if (mode === 'send') assert.equal(subscribed, expected, 'Audience count changed; review it before sending');
  let imageBytes = 0;
  for (const source of sources) {
    const local = await readFile(path.join(process.cwd(), 'public', new URL(source).pathname));
    const response = await fetch(source, { redirect: 'error', signal: AbortSignal.timeout(20000) });
    assert.ok(response.ok, `Public asset unavailable: ${source} (${response.status})`);
    const remote = Buffer.from(await response.arrayBuffer());
    assert.equal(digest(remote), digest(local), `Public asset differs from the approved local image: ${source}`);
    imageBytes += remote.length;
  }
  assert.ok(imageBytes < 500 * 1024, 'Image budget exceeded');
  console.log(JSON.stringify({ subscribed, unsubscribed: contacts.length - subscribed, imageBytes, preflight: 'passed' }));
  if (mode === 'dry-run') return;

  async function checkDraft(id) {
    const draft = await resend(['broadcasts', 'get', id]);
    assert.equal(draft.name, name, 'Unexpected issue name');
    assert.equal(draft.from, from, 'Unexpected sender');
    assert.equal(draft.segment_id ?? draft.audience_id, segmentId, 'Unexpected segment');
    assert.equal(draft.subject, subject, 'Subject changed');
    assert.equal(digest(draft.html), digest(html), 'Draft differs from current content; review and update it before sending');
    assert.equal(draft.text, toPlainText(html), 'Draft plain text differs from current content; review and update it before sending');
    return draft;
  }
  if (mode === 'prepare') {
    const matches = (await listAll(['broadcasts', 'list'])).filter(item => item.name === name);
    assert.ok(matches.length <= 1, 'Multiple drafts use this issue name; inspect them before proceeding');
    const created = matches.length
      ? matches[0]
      : await resend(['broadcasts', 'create', ...flags, '--html-file', htmlFile, '--text-file', textFile]);
    await writeFile(path.join(output, 'draft-receipt.json'), JSON.stringify(summary(created), null, 2));
    const draft = await checkDraft(created.id);
    assert.equal(draft.status, 'draft', `Issue already has status ${draft.status}; no replacement was created`);
    await writeFile(path.join(output, 'draft-receipt.json'), JSON.stringify(summary(draft), null, 2));
    console.log(JSON.stringify(summary(draft), null, 2));
    console.log('Draft only. Inspect it, then use --send ID --expect-subscribers N. Do not create a replacement after an uncertain response.');
    return;
  }
  const draft = await checkDraft(values.send);
  if (draft.status !== 'draft') {
    console.log(JSON.stringify({ ...summary(draft), action: 'not-resent' }, null, 2));
    return;
  }
  console.log(`Sending the existing draft ${draft.id} to ${subscribed} currently subscribed contacts.`);
  const result = await resend(['broadcasts', 'send', draft.id]);
  await writeFile(path.join(output, 'send-receipt.json'), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(summary(await resend(['broadcasts', 'get', draft.id])), null, 2));
}

main().catch(error => {
  console.error(error.stderr || error.message);
  if (mode === 'prepare' || mode === 'send') console.error('If the provider outcome is uncertain, inspect its existing broadcast before retrying. Never change the issue name to retry.');
  process.exitCode = 1;
});
