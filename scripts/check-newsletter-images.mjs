// Run with node --experimental-strip-types; no provider calls or email sends.
import assert from 'node:assert/strict';
import { embedNewsletterTestImages } from '../src/lib/newsletter/test-images.ts';

const url = 'https://yonkolevel.com/images/newsletter/issue-001/yonko-logo.png';
const html = `<a href="${url}">link</a><img src="${url}"/><img src="${url}?v=2"/><img src="${url}"/>`;
const result = await embedNewsletterTestImages(html);
assert.equal(result.attachments.length, 2);
assert.ok(result.html.includes(`href="${url}"`), 'Links must not be changed');
assert.equal((result.html.match(/src="cid:newsletter-test-image-0@yonkolevel.com"/g) ?? []).length, 2);
assert.ok(result.html.includes('src="cid:newsletter-test-image-1@yonkolevel.com"'), 'Distinct query strings must use distinct content IDs');
console.log('Newsletter image embedding preserves links and exact image sources.');
