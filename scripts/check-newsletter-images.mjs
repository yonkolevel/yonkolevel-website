// Compile the TypeScript helper in memory using the project's TypeScript dependency.
// No provider calls or email sends.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import ts from 'typescript';

const helperPath = fileURLToPath(new URL('../src/lib/newsletter/test-images.ts', import.meta.url));
const source = ts.transpileModule(readFileSync(helperPath, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;
const exports = {};
vm.runInThisContext(`(function (exports, require, process, Buffer) { ${source}\n})`, { filename: helperPath })(exports, createRequire(helperPath), process, Buffer);
const { embedNewsletterTestImages } = exports;

const url = 'https://yonkolevel.com/images/newsletter/issue-001/yonko-logo.png';
const html = `<a href="${url}">link</a><img src="${url}"/><img src="${url}?v=2"/><img src="${url}"/>`;
const result = await embedNewsletterTestImages(html);
assert.equal(result.attachments.length, 2);
assert.ok(result.html.includes(`href="${url}"`), 'Links must not be changed');
assert.equal((result.html.match(/src="cid:newsletter-test-image-0@yonkolevel.com"/g) ?? []).length, 2);
assert.ok(result.html.includes('src="cid:newsletter-test-image-1@yonkolevel.com"'), 'Distinct query strings must use distinct content IDs');
console.log('Newsletter image embedding preserves links and exact image sources.');
