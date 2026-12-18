import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { renderSafeMarkdown } from '../scripts/build.mjs';

test('renderSafeMarkdown escapes XSS scripts and renders headings, code blocks, and lists', () => {
  const md = '# Title\n\nHello **world**\n\n```python\nprint("hi")\n```\n\n- item 1\n\n<script>alert(1)</script>';
  const html = renderSafeMarkdown(md);
  assert.doesNotMatch(html, /<script>/i);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /<h2>Title<\/h2>/);
  assert.match(html, /<strong>world<\/strong>/);
  assert.match(html, /<pre class="ds-code"><code>print\(&quot;hi&quot;\)<\/code><\/pre>/);
  assert.match(html, /<ul>\s*<li>item 1<\/li>\s*<\/ul>/);
});

test('vercel.json configures buildCommand and security headers', () => {
  const v = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  assert.equal(v.buildCommand, 'npm run build');
  const headerKeys = new Set(v.headers.flatMap(r => r.headers.map(h => h.key)));
  for (const k of ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Strict-Transport-Security']) {
    assert.ok(headerKeys.has(k), `Missing Vercel security header: ${k}`);
  }
});
