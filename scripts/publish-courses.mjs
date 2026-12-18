import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createFirestoreClient } from '../cloudflare/worker/src/firestore.js';

const PLACEHOLDER_RX = /\b(coming soon|lorem ipsum|placeholder|todo:|tbd|under construction|lesson pending)\b/i;

export function checkCourseQuality(course, lessons = [], { minLessons = 3 } = {}) {
  const failures = [];
  const title = String(course?.title || '').trim();
  const description = String(course?.description || '').trim();

  if (title.length < 3) failures.push('missing-or-short-title');
  if (PLACEHOLDER_RX.test(title)) failures.push('placeholder-in-title');
  if (description.length < 20) failures.push('missing-or-short-description');
  if (PLACEHOLDER_RX.test(description)) failures.push('placeholder-in-description');

  if (!Array.isArray(lessons) || lessons.length < minLessons) {
    failures.push(`too-few-lessons (${Array.isArray(lessons) ? lessons.length : 0} < ${minLessons})`);
  } else {
    for (let i = 0; i < lessons.length; i++) {
      const l = lessons[i] || {};
      const lt = String(l.title || '').trim();
      const lc = String(l.content || '').trim();
      if (!lt) failures.push(`lesson-${i + 1}-empty-title`);
      if (lc.length < 50) failures.push(`lesson-${i + 1}-empty-or-short-content`);
      if (PLACEHOLDER_RX.test(lt) || PLACEHOLDER_RX.test(lc)) {
        failures.push(`lesson-${i + 1}-placeholder-text`);
      }
    }
  }

  return {
    passed: failures.length === 0,
    failures
  };
}

export async function runQualityPublish({
  coursesDir = path.join(process.cwd(), 'assets', 'data', 'courses'),
  only = [],
  minLessons = 3,
  limit = 0,
  publish = false,
  env = process.env
} = {}) {
  const files = fs.readdirSync(coursesDir).filter(f => f.endsWith('.json')).sort();
  const onlySet = new Set(only.filter(Boolean));
  const fsClient = publish ? createFirestoreClient(env) : null;

  const passed = [];
  const failed = [];
  const published = [];

  for (const file of files) {
    let raw;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(coursesDir, file), 'utf8'));
    } catch {
      continue;
    }
    if (Array.isArray(raw) || !raw?.id) continue;
    if (onlySet.size > 0 && !onlySet.has(raw.id) && !onlySet.has(raw.slug)) continue;

    const lessons = Array.isArray(raw.lessons) ? raw.lessons : [];
    const qc = checkCourseQuality(raw, lessons, { minLessons });

    if (!qc.passed) {
      failed.push({ id: raw.id, title: raw.title || file, lessonCount: lessons.length, reasons: qc.failures });
      continue;
    }

    passed.push({ id: raw.id, title: raw.title, lessonCount: lessons.length });

    if (publish && fsClient && (limit === 0 || published.length < limit)) {
      const now = new Date().toISOString();
      await fsClient.setDoc(`courses/${raw.id}`, { status: 'published', publishedAt: now, updatedAt: now }, { merge: true });
      for (let i = 0; i < lessons.length; i++) {
        const l = lessons[i] || {};
        const lId = String(l.id || `${raw.id}-l${i + 1}`).trim();
        await fsClient.setDoc(`lessons/${lId}`, { status: 'published', updatedAt: now }, { merge: true });
      }
      published.push(raw.id);
    }
  }

  return {
    mode: publish ? 'publish' : 'dry-run',
    minLessons,
    passedCount: passed.length,
    failedCount: failed.length,
    publishedCount: published.length,
    published,
    failed
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const publish = args.includes('--publish');
  const onlyArg = args.find(a => a.startsWith('--only='));
  const only = onlyArg ? onlyArg.slice('--only='.length).split(',').map(s => s.trim()).filter(Boolean) : [];
  const minArg = args.find(a => a.startsWith('--min-lessons='));
  const minLessons = minArg ? Number(minArg.split('=')[1]) : 3;
  const limitArg = args.find(a => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;

  runQualityPublish({ only, minLessons, limit, publish })
    .then(res => {
      console.log(JSON.stringify(res, null, 2));
    })
    .catch(err => {
      console.error('[publish-courses] Fatal:', err.message);
      process.exit(1);
    });
}
