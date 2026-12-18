import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('auth/login.html and auth/forgot-password.html have single h1, preconnect, and valid structure', () => {
  for (const file of ['auth/login.html', 'auth/forgot-password.html', 'auth/signup.html']) {
    const html = fs.readFileSync(file, 'utf8');
    const h1s = html.match(/<h1[\s>]/gi) || [];
    assert.equal(h1s.length, 1, `${file} should have exactly 1 <h1>, found ${h1s.length}`);
    assert.match(html, /rel=["']preconnect["']/i, `${file} should include preconnect hints`);
  }

  const forgot = fs.readFileSync('auth/forgot-password.html', 'utf8');
  assert.match(forgot, /name=["']robots["'][^>]*noindex/i, 'forgot-password.html should be noindex');

  for (const df of ['dashboard/student.html', 'dashboard/teacher.html', 'dashboard/learning.html']) {
    const html = fs.readFileSync(df, 'utf8');
    assert.match(html, /name=["']robots["'][^>]*noindex/i, `${df} should be noindex`);
  }
});

test('index.html has canonical, hreflang, JSON-LD, preconnect, and single h1', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /<link[^>]+rel=["']canonical["'][^>]+https:\/\/www\.doorskill\.com\//i);
  assert.match(html, /hreflang=["']en["'][^>]+https:\/\/www\.doorskill\.com\//i);
  assert.match(html, /hreflang=["']x-default["'][^>]+https:\/\/www\.doorskill\.com\//i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /SiteNavigationElement/i);
  assert.match(html, /rel=["']preconnect["']/i);
  assert.equal((html.match(/<h1[\s>]/gi) || []).length, 1);
  assert.doesNotMatch(html, /500\+|10K\+|200\+|150\+|10,000\+|1,500\+|1,247/, 'index.html should not contain fake hardcoded traffic/enrollment stats');
  assert.equal(fs.existsSync('ads.txt'), true, 'ads.txt should exist at root');
  assert.equal(fs.existsSync('pages/contact.html'), true, 'pages/contact.html should exist');
});

test('all public articles in pages/articles/ have canonical, hreflang, Article schema, and single h1', () => {
  const articles = fs.readdirSync('pages/articles').filter(f => f.endsWith('.html'));
  assert.ok(articles.length >= 3, 'Should have at least 3 published educational articles');
  for (const file of articles) {
    const html = fs.readFileSync(path.join('pages/articles', file), 'utf8');
    const url = `https://www.doorskill.com/pages/articles/${file}`;
    assert.ok(html.includes(`rel="canonical" href="${url}"`), `${file} missing canonical`);
    assert.ok(html.includes(`hreflang="en" href="${url}"`), `${file} missing hreflang`);
    assert.match(html, /"@type":\s*"Article"/, `${file} missing Article schema`);
    assert.equal((html.match(/<h1[\s>]/gi) || []).length, 1, `${file} should have exactly 1 <h1>`);
  }
});

test('all public pages in pages/ have optimized title, description, canonical, hreflang, schema, and single h1', () => {
  const files = fs.readdirSync('pages').filter(f => f.endsWith('.html'));
  assert.ok(files.includes('compare.html'), 'pages/compare.html should exist');

  for (const file of files) {
    const html = fs.readFileSync(path.join('pages', file), 'utf8');
    const url = `https://www.doorskill.com/pages/${file}`;
    const title = (html.match(/<title>([^<]*)<\/title>/i) || [, ''])[1];
    const desc = (html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) || [, ''])[1];

    assert.ok(title.length >= 40 && title.length <= 65, `${file} title length (${title.length}) should be 40-65 chars`);
    assert.ok(desc.length >= 120 && desc.length <= 165, `${file} description length (${desc.length}) should be 120-165 chars`);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), `${file} missing self-referencing canonical`);
    assert.ok(html.includes(`hreflang="en" href="${url}"`), `${file} missing hreflang="en"`);
    assert.ok(html.includes(`hreflang="x-default" href="${url}"`), `${file} missing hreflang="x-default"`);
    assert.match(html, /application\/ld\+json/i, `${file} missing JSON-LD`);
    assert.match(html, /rel=["']preconnect["']/i, `${file} missing preconnect`);
    assert.match(html, /property=["']og:image["']/i, `${file} missing og:image for WhatsApp/social preview`);
    assert.match(html, /name=["']twitter:image["']/i, `${file} missing twitter:image for X preview`);
    assert.match(html, /favicon-32\.png/i, `${file} should use crisp favicon-32.png`);
    assert.equal((html.match(/<h1[\s>]/gi) || []).length, 1, `${file} should have exactly 1 <h1>`);
  }
});

test('404.html, WebP assets, crisp favicons, HTTPS guard, cookie banner, and anti-spam are in place', () => {
  assert.equal(fs.existsSync('404.html'), true, '404.html should exist');
  const errHtml = fs.readFileSync('404.html', 'utf8');
  assert.match(errHtml, /name=["']robots["'][^>]*noindex/i);
  assert.match(errHtml, /href=["']\/index\.html["']/i);

  for (const asset of [
    'assets/logo.webp',
    'assets/doorskill-logo.webp',
    'assets/favicon-32.png',
    'assets/apple-touch-icon.png',
    'assets/og-preview.png'
  ]) {
    assert.equal(fs.existsSync(asset), true, `Missing optimized asset: ${asset}`);
  }
  assert.ok(fs.statSync('assets/logo.webp').size < 15000, 'logo.webp should be compressed (<15KB)');
  assert.ok(fs.statSync('assets/doorskill-logo.webp').size < 50000, 'doorskill-logo.webp should be compressed (<50KB)');
  assert.ok(fs.statSync('assets/favicon-32.png').size < 5000, 'favicon-32.png should be lightweight (<5KB)');

  const shared = fs.readFileSync('assets/shared.js', 'utf8');
  assert.match(shared, /enforceHttps/);
  assert.match(shared, /initCookieConsent/);
  assert.match(shared, /initFormAntiSpam/);
});

test('robots.txt, sitemap.xml, sw.js, and firebase.json are valid and secure', () => {
  const robots = fs.readFileSync('robots.txt', 'utf8');
  assert.doesNotMatch(robots, /^\s*Disallow:/im, 'robots.txt should not include any Disallow rules');
  assert.match(robots, /^\s*Allow:/im, 'robots.txt should list allowed pages');
  assert.match(robots, /Sitemap:\s*https:\/\/www\.doorskill\.com\/sitemap\.xml/i);

  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  const locs = [...sitemap.matchAll(/<loc>https:\/\/www\.doorskill\.com\/([^<]*)<\/loc>/g)].map(m => m[1] || 'index.html');
  assert.ok(locs.includes('pages/compare.html'), 'sitemap.xml should include pages/compare.html');
  for (const rel of locs) {
    assert.equal(fs.existsSync(rel), true, `sitemap.xml references missing file: ${rel}`);
  }

  const sw = fs.readFileSync('sw.js', 'utf8');
  assert.doesNotMatch(sw, /\/icon\.png|\/badge\.png/, 'sw.js should not reference missing /icon.png or /badge.png');

  const fb = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));
  const headerKeys = new Set(
    (fb.hosting?.headers || []).flatMap(rule => (rule.headers || []).map(h => h.key))
  );
  for (const required of ['Cache-Control', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Strict-Transport-Security', 'Cross-Origin-Opener-Policy']) {
    assert.ok(headerKeys.has(required), `firebase.json missing header: ${required}`);
  }
});
