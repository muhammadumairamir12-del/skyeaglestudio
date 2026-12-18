import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createFirestoreClient } from '../cloudflare/worker/src/firestore.js';

const DEFAULT_COURSES_DIR = path.join(process.cwd(), 'assets', 'data', 'courses');

export function validateCourseFile(fileName, rawData) {
  if (Array.isArray(rawData)) {
    return { kind: 'skip', reason: 'index-array-file' };
  }
  if (!rawData || typeof rawData !== 'object') {
    return { kind: 'error', reason: 'invalid-json-object' };
  }
  const id = String(rawData.id || fileName.replace(/\.json$/i, '')).trim();
  const title = String(rawData.title || '').trim();
  const description = String(rawData.description || '').trim();
  const lessons = Array.isArray(rawData.lessons) ? rawData.lessons : [];

  if (!id || !title) {
    return { kind: 'error', reason: 'missing-id-or-title' };
  }
  if (!lessons.length) {
    return { kind: 'error', reason: 'no-lessons-array' };
  }

  const courseDoc = {
    id,
    slug: rawData.slug || id,
    skillId: rawData.skillId || '',
    skillName: rawData.skillName || '',
    categoryId: rawData.categoryId || '',
    category: rawData.categoryName || rawData.category || '',
    title,
    description,
    level: rawData.level || rawData.difficulty || 'Beginner',
    order: Number(rawData.order || 1),
    estimatedDuration: rawData.estimatedDuration || '',
    thumbnail: rawData.thumbnail || '📚',
    status: 'draft',
    sourceUrl: rawData.sourceUrl || '',
    license: rawData.license || 'See source repository LICENSE',
    sourceAttribution: rawData.sourceAttribution || '',
    learningObjectives: Array.isArray(rawData.learningObjectives) ? rawData.learningObjectives : [],
    lessonCount: lessons.length,
    updatedAt: new Date().toISOString()
  };

  const lessonDocs = [];
  for (let i = 0; i < lessons.length; i++) {
    const l = lessons[i] || {};
    const lId = String(l.id || `${id}-l${i + 1}`).trim();
    const lTitle = String(l.title || '').trim();
    const lContent = String(l.content || '').trim();
    if (!lTitle) {
      return { kind: 'error', reason: `lesson-${i + 1}-missing-title` };
    }
    lessonDocs.push({
      id: lId,
      slug: l.slug || lId,
      courseId: id,
      courseSlug: courseDoc.slug,
      courseTitle: title,
      moduleId: l.moduleId || `${id}-m1`,
      moduleTitle: l.moduleTitle || 'Module 1',
      order: Number(l.order || i + 1),
      type: l.type || 'article',
      title: lTitle,
      content: lContent,
      videoUrl: l.videoUrl || '',
      pdfUrl: l.pdfUrl || '',
      duration: l.duration || '',
      status: 'draft',
      sourceUrl: courseDoc.sourceUrl,
      license: courseDoc.license,
      attribution: courseDoc.sourceAttribution,
      updatedAt: new Date().toISOString()
    });
  }

  return { kind: 'course', courseDoc, lessonDocs };
}

export async function runImportCourses({
  coursesDir = DEFAULT_COURSES_DIR,
  write = false,
  limit = 0,
  env = process.env
} = {}) {
  const files = fs.readdirSync(coursesDir).filter(f => f.endsWith('.json')).sort();
  const report = {
    mode: write ? 'write' : 'dry-run',
    totalFiles: files.length,
    validCourses: 0,
    validLessons: 0,
    writtenCourses: 0,
    writtenLessons: 0,
    skipped: [],
    errors: [],
    courses: []
  };

  const fsClient = write ? createFirestoreClient(env) : null;

  for (const file of files) {
    if (limit > 0 && report.validCourses >= limit) break;
    let raw;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(coursesDir, file), 'utf8'));
    } catch (e) {
      report.errors.push({ file, reason: `json-parse-error: ${e.message}` });
      continue;
    }

    const res = validateCourseFile(file, raw);
    if (res.kind === 'skip') {
      report.skipped.push({ file, reason: res.reason });
      continue;
    }
    if (res.kind === 'error') {
      report.errors.push({ file, reason: res.reason });
      continue;
    }

    report.validCourses++;
    report.validLessons += res.lessonDocs.length;
    report.courses.push({
      id: res.courseDoc.id,
      title: res.courseDoc.title,
      lessons: res.lessonDocs.length,
      status: res.courseDoc.status
    });

    if (write && fsClient) {
      await fsClient.setDoc(`courses/${res.courseDoc.id}`, res.courseDoc, { merge: true });
      report.writtenCourses++;
      for (const lesson of res.lessonDocs) {
        await fsClient.setDoc(`lessons/${lesson.id}`, lesson, { merge: true });
        report.writtenLessons++;
      }
    }
  }

  return report;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const write = args.includes('--write');
  const limitArg = args.find(a => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;

  runImportCourses({ write, limit })
    .then(report => {
      console.log(JSON.stringify({
        mode: report.mode,
        totalFiles: report.totalFiles,
        validCourses: report.validCourses,
        validLessons: report.validLessons,
        writtenCourses: report.writtenCourses,
        writtenLessons: report.writtenLessons,
        skippedCount: report.skipped.length,
        skipped: report.skipped,
        errorCount: report.errors.length,
        errors: report.errors
      }, null, 2));
    })
    .catch(err => {
      console.error('[import-courses] Fatal:', err.message);
      process.exit(1);
    });
}
