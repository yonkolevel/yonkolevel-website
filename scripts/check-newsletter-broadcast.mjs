// Non-sending checks: invalid actions must stop before invoking the provider CLI.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const script = 'scripts/newsletter-broadcast.mjs';
const id = '00000000-0000-4000-8000-000000000000';
for (const [args, message] of [
  [['--send', ''], /broadcast UUID/],
  [['--status', ''], /broadcast UUID/],
  [['--send', id], /requires --expect-subscribers/],
  [['--send', id, '--expect-subscribers', '0'], /requires --expect-subscribers/],
  [['--send', id, '--expect-subscribers', '4.5'], /requires --expect-subscribers/],
  [['--prepare', '--send', id], /Choose exactly one action/],
  [['--prepare', '--render'], /Choose exactly one action/],
  [['--prepare'], /Explicit --name and --subject are required/],
  [['--send', id, '--expect-subscribers', '4'], /Explicit --name and --subject are required/],
]) {
  const result = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 15000 });
  assert.equal(result.status, 1, `Invalid arguments did not fail: ${args.join(' ')}`);
  assert.match(result.stderr, message);
}

const result = spawnSync(process.execPath, [script, '--render'], { encoding: 'utf8', timeout: 120000 });
assert.equal(result.status, 0, result.stderr);
const html = await readFile('.email-output/broadcast/newsletter.html', 'utf8');
const text = await readFile('.email-output/broadcast/newsletter.txt', 'utf8');
assert.ok(html.includes('href="{{{RESEND_UNSUBSCRIBE_URL}}}"'));
assert.ok(text.includes('{{{RESEND_UNSUBSCRIBE_URL}}}'));
assert.ok(!html.includes('Manage preferences'));
assert.ok(!/src="[^\"]+(?:\.svg|localhost|127\.0\.0\.1)/.test(html));
assert.ok(!html.includes('cid:'));
assert.ok(html.includes('/yonko-logo.png'));
assert.ok(html.includes('Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ'));
assert.ok(html.includes('Circuits legacy wallpapers'));
assert.ok(html.includes('#002'));
const unfinished = spawnSync(process.execPath, [script, '--dry-run', '--name', 'draft-check', '--subject', 'Draft check'], { encoding: 'utf8', timeout: 120000 });
assert.equal(unfinished.status, 1, 'Unfinished drafts must not pass broadcast preflight');
assert.match(unfinished.stderr, /Issue #002 is archived/);
assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
console.log('Broadcast: action guards, explicit draft protection, PNG logo, address and per-recipient unsubscribe passed; no draft created or email sent.');
