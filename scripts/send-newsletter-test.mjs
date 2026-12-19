// Reusable client for the existing internal test-send endpoint. Never sends to an audience.
import { randomUUID } from 'node:crypto';
import { parseArgs } from 'node:util';
import nextEnv from '@next/env';

const { values } = parseArgs({
  options: {
    to: { type: 'string' },
    theme: { type: 'string', default: 'light' },
    subject: { type: 'string' },
    origin: { type: 'string', default: 'http://127.0.0.1:3000' },
    'dry-run': { type: 'boolean', default: false },
    'idempotency-key': { type: 'string' },
    status: { type: 'string' },
    help: { type: 'boolean' },
  },
});

if (values.help) {
  console.log(`Usage: npm run newsletter:test -- [options]

  --to EMAIL               One recipient (defaults to ricardo@yonkolevel.com)
  --theme light|dark       Light by default; still adapts to inbox dark mode
  --subject TEXT           Override the subject; [TEST] is added automatically
  --dry-run                Render and validate images without sending
  --idempotency-key KEY    Reuse a printed key to retry an uncertain request safely
  --status EMAIL_ID        Check the status of a prior test
  --origin URL             Local app origin (default http://127.0.0.1:3000)

Requires the local Next server and INTERNAL_SECRET in .env.local.
Actual sends/status checks also require RESEND_API_KEY.
A successful send is never automatically repeated.`);
  process.exit(0);
}

nextEnv.loadEnvConfig(process.cwd(), true);
if (!process.env.INTERNAL_SECRET) throw new Error('INTERNAL_SECRET is required in .env.local');
if (!['light', 'dark'].includes(values.theme)) throw new Error('--theme must be light or dark');
const origin = new URL(values.origin);
// Never forward the internal secret to an arbitrary remote URL.
if (!['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname) || !['http:', 'https:'].includes(origin.protocol)) {
  throw new Error('--origin must be a local Next server');
}
const url = new URL('/api/newsletter/send-test', origin);
const headers = { 'content-type': 'application/json', 'x-internal-secret': process.env.INTERNAL_SECRET };
const idempotencyKey = values['idempotency-key'] ?? `newsletter-test/${randomUUID()}`;
const checkingStatus = values.status !== undefined;
const sending = !checkingStatus && !values['dry-run'];
if (sending) console.log(`Test request key: ${idempotencyKey}`);

try {
  if (checkingStatus) url.searchParams.set('id', values.status);
  const response = await fetch(url, {
    method: checkingStatus ? 'GET' : 'POST',
    headers,
    ...(checkingStatus ? {} : { body: JSON.stringify({
      to: values.to,
      theme: values.theme,
      subject: values.subject,
      dryRun: values['dry-run'],
      embedImages: true,
      idempotencyKey,
    }) }),
    signal: AbortSignal.timeout(60000),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? `HTTP ${response.status}`);
  console.log(JSON.stringify(result, null, 2));
  if (result.id && !checkingStatus) console.log(`Check delivery: npm run newsletter:test -- --status ${result.id}`);
} catch (error) {
  console.error(error.message);
  if (sending) console.error(`Do not retry with a new key if the outcome is uncertain. Reuse --idempotency-key ${idempotencyKey} with the same draft and options.`);
  process.exitCode = 1;
}
