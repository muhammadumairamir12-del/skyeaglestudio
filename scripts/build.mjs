import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://www.doorskill.com').replace(/\/+$/, '');
const ROOT = process.cwd();

function getFirebasePublicConfig() {
  const projectId = process.env.FIREBASE_PROJECT_ID || (() => {
    const cfg = fs.readFileSync(path.join(ROOT, 'assets/firebase-config.js'), 'utf8');
    const m = cfg.match(/projectId:\s*"([^"]+)"/);
    return m ? m[1] : 'doorskill-beff1';
  })();
  const apiKey = process.env.FIREBASE_API_KEY || (() => {
    const cfg = fs.readFileSync(path.join(ROOT, 'assets/firebase-config.js'), 'utf8');
    const m = cfg.match(/apiKey:\s*"([^"]+)"/);
    return m ? m[1] : '';
  })();
  return { projectId, apiKey };
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return val.booleanValue;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) return (val.arrayValue.values || []).map(fromFirestoreValue);
  if ('mapValue' in val) {
    const out = {};
    for (const [k, v] of Object.entries(val.mapValue.fields || {})) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function parseFirestoreDoc(doc) {
  const out = { id: doc.name.split('/').pop() };
  for (const [k, v] of Object.entries(doc.fields || {})) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

async function runFirestoreQuery(projectId, apiKey, collectionId, field, value) {
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery${apiKey ? `?key=${apiKey}` : ''}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId }],
        where: {
          fieldFilter: {
            field: { fieldPath: field },
            op: 'EQUAL',
            value: { stringValue: value }
          }
        }
      }
    })
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Firestore ${collectionId} query failed (${res.status}): ${txt.slice(0, 160)}`);
  }
  const rows = await res.json();
  return Array.isArray(rows) ? rows.filter(r => r.document).map(r => parseFirestoreDoc(r.document)) : [];
}

export function renderSafeMarkdown(raw) {
  const safe = escapeHtml(raw || '');
  const codeBlocks = [];
  let text = safe.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre class="ds-code"><code>${code.trimEnd()}</code></pre>`);
    return `@@CODE_${idx}@@`;
  });
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const lines = text.split(/\r?\n/);
  const out = [];
  let inList = false;
  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      if (inList) { out.push('</ul>'); inList = false; }
      continue;
    }
    if (t.startsWith('@@CODE_')) {
      if (inList) { out.push('</ul>'); inList = false; }
      const idx = parseInt(t.replace(/[^0-9]/g, ''), 10);
      out.push(codeBlocks[idx] || '');
    } else if (t.startsWith('### ')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h3>${t.slice(4)}</h3>`);
    } else if (t.startsWith('## ') || t.startsWith('# ')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h2>${t.replace(/^#+\s+/, '')}</h2>`);
    } else if (t.startsWith('- ') || t.startsWith('* ')) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${t.slice(2)}</li>`);
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<p>${t}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  return out.join('\n');
}

function renderCoursePage(course, lessons) {
  const cSlug = course.slug || slugify(course.title || course.id);
  const canonical = `${SITE_URL}/courses/${cSlug}/`;
  const title = `${course.title} — Free Course | DoorSkill`;
  const desc = (course.description || `Learn ${course.title} free on DoorSkill.`).slice(0, 160);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Explore Skills', item: `${SITE_URL}/pages/explore.html` },
          { '@type': 'ListItem', position: 3, name: course.title, item: canonical }
        ]
      },
      {
        '@type': 'Course',
        name: course.title,
        description: desc,
        provider: { '@type': 'Organization', name: 'DoorSkill', sameAs: `${SITE_URL}/` },
        isAccessibleForFree: true,
        educationalLevel: course.level || course.difficulty || 'Beginner'
      }
    ]
  };

  const lessonsHtml = lessons.length === 0
    ? '<p class="text-muted">Lessons are being prepared for this course.</p>'
    : `<ol style="display:grid;gap:12px;list-style:none;padding:0;">${lessons.map((l, i) => {
        const lSlug = l.slug || slugify(l.title || `lesson-${i + 1}`);
        return `<li style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div style="font-weight:700;color:var(--dark);">${i + 1}. ${escapeHtml(l.title)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:4px;">${escapeHtml(l.moduleTitle || course.skillName || 'Lesson')} · ${escapeHtml(l.readingTime || '5 min read')}</div>
          </div>
          <a href="/courses/${cSlug}/${lSlug}.html" class="btn btn-fill btn-sm">Read Lesson →</a>
        </li>`;
      }).join('')}</ol>`;

  const sourceHtml = course.sourceAttribution
    ? `<div style="margin-top:28px;padding:16px 20px;background:var(--pink-bg);border:1px solid var(--border);border-radius:12px;font-size:13px;color:var(--mid);">
        <strong>Source &amp; License:</strong> ${escapeHtml(course.sourceAttribution)} · License: ${escapeHtml(course.license || 'Open License')}
      </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}"/>
<link rel="canonical" href="${canonical}"/>
<meta property="og:title" content="${escapeHtml(title)}"/>
<meta property="og:description" content="${escapeHtml(desc)}"/>
<meta property="og:type" content="website"/>
<meta property="og:url" content="${canonical}"/>
<meta property="og:image" content="${SITE_URL}/assets/og-preview.png"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${escapeHtml(title)}"/>
<meta name="twitter:description" content="${escapeHtml(desc)}"/>
<meta name="twitter:image" content="${SITE_URL}/assets/og-preview.png"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="stylesheet" href="/assets/shared.css"/>
</head>
<body>
<div id="navMount"></div>
<header style="padding:116px 5% 48px;background:linear-gradient(135deg,#fff 0%,var(--pink-bg) 55%,var(--rose-lt) 100%);border-bottom:1px solid var(--border);">
  <div class="container">
    <nav aria-label="Breadcrumb" style="font-size:13px;color:var(--muted);margin-bottom:14px;">
      <a href="/" style="color:var(--rose-dk);font-weight:600;">Home</a> /
      <a href="/pages/explore.html" style="color:var(--rose-dk);font-weight:600;">Explore Skills</a> /
      <span>${escapeHtml(course.title)}</span>
    </nav>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <span class="badge">${escapeHtml(course.skillName || 'Skill')}</span>
      <span class="badge">${escapeHtml(course.level || course.difficulty || 'Beginner')}</span>
      <span class="status-pill pill-published">100% Free</span>
    </div>
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(2rem,4vw,2.9rem);font-weight:900;color:var(--dark);margin-bottom:12px;">${escapeHtml(course.title)}</h1>
    <p style="font-size:16px;color:var(--mid);max-width:760px;line-height:1.7;margin-bottom:20px;">${escapeHtml(course.description || '')}</p>
    <a href="/pages/course.html?id=${encodeURIComponent(course.id)}" class="btn btn-fill">Enroll &amp; Track Progress →</a>
  </div>
</header>
<main class="ds-section">
  <div class="container" style="max-width:920px;">
    <h2 style="font-family:'Playfair Display',serif;font-size:24px;margin-bottom:18px;">Course Lessons (${lessons.length})</h2>
    ${lessonsHtml}
    ${sourceHtml}
  </div>
</main>
<div id="footerMount"></div>
<script src="/assets/firebase-config.js"></script>
<script src="/assets/shared.js"></script>
<script>
document.getElementById('navMount').innerHTML = getNavHTML('explore', '/');
document.getElementById('footerMount').innerHTML = getFooterHTML('/');
initNavScroll();
initMobileMenu();
</script>
</body>
</html>`;
}

function renderLessonPage(course, lesson, idx, lessons) {
  const cSlug = course.slug || slugify(course.title || course.id);
  const lSlug = lesson.slug || slugify(lesson.title || `lesson-${idx + 1}`);
  const canonical = `${SITE_URL}/courses/${cSlug}/${lSlug}.html`;
  const title = `${lesson.title} — ${course.title} | DoorSkill`;
  const rawText = typeof lesson.content === 'string' ? lesson.content : '';
  const desc = (lesson.description || rawText.replace(/[#*`\n]+/g, ' ').trim() || lesson.title).slice(0, 160);
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  const related = lessons.filter((_, i) => i !== idx).slice(0, 4);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: course.title, item: `${SITE_URL}/courses/${cSlug}/` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: canonical }
        ]
      },
      {
        '@type': 'Article',
        headline: lesson.title,
        description: desc,
        author: { '@type': 'Organization', name: course.teacherName || 'DoorSkill Curriculum Team' },
        publisher: { '@type': 'Organization', name: 'DoorSkill', url: `${SITE_URL}/` },
        mainEntityOfPage: canonical
      }
    ]
  };

  const bodyHtml = renderSafeMarkdown(rawText);
  const quizHtml = Array.isArray(lesson.quizQuestions) && lesson.quizQuestions.length > 0
    ? `<section style="margin-top:28px;padding:22px;background:#fff;border:1.5px solid var(--border);border-radius:16px;">
        <h2 style="font-size:18px;margin-bottom:12px;">Practice Quiz</h2>
        ${lesson.quizQuestions.map((q, qi) => `<div style="margin-bottom:12px;"><strong>${qi + 1}. ${escapeHtml(q.q || q.question || '')}</strong><ul>${(q.options || []).map(o => `<li>${escapeHtml(o)}</li>`).join('')}</ul></div>`).join('')}
      </section>`
    : '';
  const exHtml = lesson.exercise
    ? `<section style="margin-top:24px;padding:22px;background:var(--pink-bg);border:1.5px solid var(--border);border-radius:16px;">
        <h2 style="font-size:18px;margin-bottom:8px;">Practice Exercise</h2>
        <p>${escapeHtml(lesson.exercise)}</p>
      </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}"/>
<link rel="canonical" href="${canonical}"/>
<meta property="og:title" content="${escapeHtml(title)}"/>
<meta property="og:description" content="${escapeHtml(desc)}"/>
<meta property="og:type" content="article"/>
<meta property="og:url" content="${canonical}"/>
<meta property="og:image" content="${SITE_URL}/assets/og-preview.png"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${escapeHtml(title)}"/>
<meta name="twitter:description" content="${escapeHtml(desc)}"/>
<meta name="twitter:image" content="${SITE_URL}/assets/og-preview.png"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="stylesheet" href="/assets/shared.css"/>
<style>
.lesson-article{background:#fff;border:1.5px solid var(--border);border-radius:18px;padding:32px;line-height:1.8;color:var(--dark);}
.lesson-article h2,.lesson-article h3{font-family:'Playfair Display',serif;margin:22px 0 10px;}
.lesson-article p{margin-bottom:12px;color:var(--mid);}
.lesson-article ul{padding-left:22px;margin-bottom:14px;color:var(--mid);}
.lesson-article code{background:var(--pink-bg);color:var(--rose-dk);padding:2px 6px;border-radius:6px;font-family:monospace;}
.ds-code{background:#1A0A14;color:#F8FAFC;border-radius:12px;padding:16px;overflow-x:auto;margin:14px 0;}
.ds-code code{background:none;color:inherit;padding:0;}
</style>
</head>
<body>
<div id="navMount"></div>
<header style="padding:116px 5% 40px;background:linear-gradient(135deg,#fff 0%,var(--pink-bg) 55%,var(--rose-lt) 100%);border-bottom:1px solid var(--border);">
  <div class="container" style="max-width:860px;">
    <nav aria-label="Breadcrumb" style="font-size:13px;color:var(--muted);margin-bottom:12px;">
      <a href="/" style="color:var(--rose-dk);font-weight:600;">Home</a> /
      <a href="/courses/${cSlug}/" style="color:var(--rose-dk);font-weight:600;">${escapeHtml(course.title)}</a> /
      <span>${escapeHtml(lesson.title)}</span>
    </nav>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <span class="badge">${escapeHtml(lesson.moduleTitle || course.skillName || 'Lesson')}</span>
      <span class="badge">${escapeHtml(lesson.readingTime || '5 min read')}</span>
    </div>
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,4vw,2.6rem);font-weight:900;color:var(--dark);">${escapeHtml(lesson.title)}</h1>
  </div>
</header>
<main class="ds-section">
  <div class="container" style="max-width:860px;">
    <article class="lesson-article">
      ${bodyHtml}
      ${exHtml}
      ${quizHtml}
    </article>

    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:24px;">
      ${prev ? `<a href="/courses/${cSlug}/${prev.slug || slugify(prev.title)}.html" class="btn btn-outline">← ${escapeHtml(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="/courses/${cSlug}/${next.slug || slugify(next.title)}.html" class="btn btn-fill">${escapeHtml(next.title)} →</a>` : `<a href="/courses/${cSlug}/" class="btn btn-fill">Back to Course Overview →</a>`}
    </div>

    ${related.length > 0 ? `<section style="margin-top:32px;"><h2 style="font-size:18px;margin-bottom:12px;">More Lessons in ${escapeHtml(course.title)}</h2><ul>${related.map(r => `<li><a href="/courses/${cSlug}/${r.slug || slugify(r.title)}.html" style="color:var(--rose-dk);font-weight:600;">${escapeHtml(r.title)}</a></li>`).join('')}</ul></section>` : ''}

    <footer style="margin-top:28px;padding:14px 18px;background:var(--pink-bg);border:1px solid var(--border);border-radius:12px;font-size:12.5px;color:var(--mid);">
      <strong>Source &amp; License:</strong> ${escapeHtml(lesson.sourceAttribution || course.sourceAttribution || 'DoorSkill Curriculum Team')} · License: ${escapeHtml(lesson.license || course.license || 'Original / Open License')}
    </footer>
  </div>
</main>
<div id="footerMount"></div>
<script src="/assets/firebase-config.js"></script>
<script src="/assets/shared.js"></script>
<script>
document.getElementById('navMount').innerHTML = getNavHTML('explore', '/');
document.getElementById('footerMount').innerHTML = getFooterHTML('/');
initNavScroll();
initMobileMenu();
</script>
</body>
</html>`;
}

function updateIndexCoursesHtml(courses) {
  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const markerRe = /<!-- BUILD:COURSES_START -->[\s\S]*?<!-- BUILD:COURSES_END -->/;
  if (!markerRe.test(html)) return;

  const inner = courses.length === 0
    ? `<div style="grid-column:1/-1;background:#fff;border:1.5px solid var(--border);border-radius:var(--r-lg);padding:40px 24px;text-align:center;">
        <div style="font-size:40px;margin-bottom:10px;">📚</div>
        <h3 style="font-size:18px;font-weight:800;color:var(--dark);margin-bottom:8px;">Courses Are Being Reviewed</h3>
        <p style="font-size:14px;color:var(--mid);max-width:480px;margin:0 auto 18px;">Published courses will appear here automatically after review. Explore our 10 skill tracks or apply to teach free.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a href="pages/explore.html" class="btn btn-outline btn-sm">Explore Skill Tracks</a>
          <a href="auth/teacher-apply.html" class="btn btn-fill btn-sm">Apply to Teach →</a>
        </div>
      </div>`
    : courses.slice(0, 6).map(c => {
        const cSlug = c.slug || slugify(c.title || c.id);
        return `<a href="/courses/${cSlug}/" style="text-decoration:none;color:inherit;background:#fff;border:1.5px solid var(--border);border-radius:var(--r-lg);overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="height:120px;display:flex;align-items:center;justify-content:center;font-size:48px;background:var(--pink-bg);">${escapeHtml(c.thumbnail || '📚')}</div>
          <div style="padding:18px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--rose);margin-bottom:6px;">${escapeHtml(c.skillName || 'Skill')} · ${escapeHtml(c.level || c.difficulty || 'Beginner')}</div>
            <div style="font-size:15px;font-weight:700;color:var(--dark);margin-bottom:8px;">${escapeHtml(c.title)}</div>
            <p style="font-size:13px;color:var(--muted);line-height:1.5;">${escapeHtml((c.description || '').slice(0, 100))}</p>
          </div>
          <div style="padding:12px 18px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:700;color:var(--green);">FREE</span>
            <span style="font-size:13px;font-weight:600;color:var(--rose);">Open Course →</span>
          </div>
        </a>`;
      }).join('\n');

  html = html.replace(markerRe, `<!-- BUILD:COURSES_START -->\n${inner}\n<!-- BUILD:COURSES_END -->`);
  fs.writeFileSync(indexPath, html, 'utf8');
}

function generateSitemapAndRobots(generatedPaths) {
  const staticUrls = [
    '/',
    '/pages/explore.html',
    '/pages/categories.html',
    '/pages/competitions.html',
    '/pages/how-it-works.html',
    '/pages/compare.html',
    '/pages/community.html',
    '/pages/leaderboard.html',
    '/pages/certificates.html',
    '/pages/about.html',
    '/pages/contact.html',
    '/pages/privacy.html',
    '/pages/terms.html',
    '/pages/articles/learn-python-for-beginners.html',
    '/pages/articles/web-development-roadmap.html',
    '/pages/articles/free-online-certificates-guide.html',
    '/auth/signup.html',
    '/auth/teacher-apply.html'
  ];

  const allUrls = [...new Set([...staticUrls, ...generatedPaths])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    allUrls.map(u => `  <url>\n    <loc>${SITE_URL}${u}</loc>\n    <changefreq>${u === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${u === '/' ? '1.0' : '0.8'}</priority>\n  </url>`).join('\n')
  }\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');

  const allowLines = allUrls.filter(u => u !== '/').map(u => `Allow: ${u}`).join('\n');
  const botAgents = ['*', 'Googlebot', 'GPTBot', 'ChatGPT-User', 'Google-Extended', 'ClaudeBot', 'Anthropic-AI', 'PerplexityBot', 'OAI-SearchBot'];
  const robots = botAgents.map(ua => `User-agent: ${ua}\nAllow: /index.html\n${allowLines}`).join('\n\n')
    + `\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots, 'utf8');
}

export async function runBuild() {
  const { projectId, apiKey } = getFirebasePublicConfig();
  let courses = [];
  let lessons = [];

  try {
    courses = await runFirestoreQuery(projectId, apiKey, 'courses', 'status', 'published');
    lessons = await runFirestoreQuery(projectId, apiKey, 'lessons', 'status', 'published');
  } catch (err) {
    console.warn(`[build] Firestore fetch skipped/unavailable (${err.message}). Generating clean empty-state build.`);
  }

  const coursesDir = path.join(ROOT, 'courses');
  fs.mkdirSync(coursesDir, { recursive: true });

  const generatedPaths = [];
  for (const course of courses) {
    const cSlug = course.slug || slugify(course.title || course.id);
    const cDir = path.join(coursesDir, cSlug);
    fs.mkdirSync(cDir, { recursive: true });

    const cLessons = lessons
      .filter(l => l.courseId === course.id)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    fs.writeFileSync(path.join(cDir, 'index.html'), renderCoursePage(course, cLessons), 'utf8');
    generatedPaths.push(`/courses/${cSlug}/`);

    cLessons.forEach((lesson, idx) => {
      const lSlug = lesson.slug || slugify(lesson.title || `lesson-${idx + 1}`);
      fs.writeFileSync(path.join(cDir, `${lSlug}.html`), renderLessonPage(course, lesson, idx, cLessons), 'utf8');
      generatedPaths.push(`/courses/${cSlug}/${lSlug}.html`);
    });
  }

  updateIndexCoursesHtml(courses);
  generateSitemapAndRobots(generatedPaths);

  console.log(`[build] Generated ${courses.length} course pages and ${generatedPaths.length - courses.length} lesson pages.`);
  return { coursesCount: courses.length, generatedPaths };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('build.mjs')) {
  runBuild();
}
