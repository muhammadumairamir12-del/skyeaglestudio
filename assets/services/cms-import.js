/* ═══════════════════════════════════════════════════════════════════
   DOORSKILL — CMS BULK LESSON IMPORTER & VALIDATOR
   Parses and validates Markdown (.md) and JSON lesson bundles.
   ═══════════════════════════════════════════════════════════════════ */

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'lesson';
}

export function estimateReadingTime(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

/**
 * Parses a Markdown lesson file with optional YAML-like frontmatter:
 * ---
 * title: Day 1 - Variables
 * slug: day-1-variables
 * order: 1
 * readingTime: 5 min read
 * videoUrl: https://...
 * sourceUrl: https://...
 * license: MIT
 * attribution: ...
 * exercise: ...
 * ---
 * # Lesson Body...
 */
export function parseMarkdownLesson(filename, rawText, fallbackOrder = 1) {
  const text = String(rawText || '').trim();
  if (!text) {
    return { valid: false, error: `${filename}: File is empty.` };
  }

  let meta = {};
  let body = text;
  const fmMatch = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (fmMatch) {
    body = fmMatch[2].trim();
    for (const line of fmMatch[1].split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      if (key) meta[key] = val;
    }
  }

  let title = meta.title || '';
  if (!title) {
    const h1 = body.match(/^#\s+(.+)$/m);
    if (h1) title = h1[1].trim();
  }
  if (!title) {
    return { valid: false, error: `${filename}: Missing lesson title (add 'title:' in frontmatter or '# Heading').` };
  }
  if (body.length < 20) {
    return { valid: false, error: `${filename}: Lesson content is too short (< 20 characters).` };
  }

  const order = parseInt(meta.order, 10) || fallbackOrder;
  return {
    valid: true,
    lesson: {
      title,
      slug: meta.slug ? slugify(meta.slug) : slugify(title),
      order,
      type: meta.videoUrl ? 'video' : 'article',
      readingTime: meta.readingTime || estimateReadingTime(body),
      videoUrl: meta.videoUrl || '',
      exercise: meta.exercise || '',
      sourceUrl: meta.sourceUrl || '',
      license: meta.license || '',
      sourceAttribution: meta.attribution || '',
      content: body,
      status: 'draft'
    }
  };
}

export function validateJsonLessons(rawJson) {
  let parsed;
  try {
    parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
  } catch (e) {
    return { lessons: [], errors: [`Invalid JSON: ${e.message}`] };
  }
  const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.lessons) ? parsed.lessons : null);
  if (!arr) {
    return { lessons: [], errors: ['JSON must be an array of lessons or { "lessons": [...] }.'] };
  }
  const lessons = [];
  const errors = [];
  arr.forEach((item, i) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Item #${i + 1}: Must be an object.`);
      return;
    }
    if (!item.title || !String(item.title).trim()) {
      errors.push(`Item #${i + 1}: Missing "title".`);
      return;
    }
    if (!item.content || String(item.content).trim().length < 20) {
      errors.push(`Item #${i + 1} (${item.title}): "content" must be at least 20 characters.`);
      return;
    }
    lessons.push({
      title: String(item.title).trim(),
      slug: slugify(item.slug || item.title),
      order: parseInt(item.order, 10) || (i + 1),
      type: item.type || (item.videoUrl ? 'video' : 'article'),
      readingTime: item.readingTime || estimateReadingTime(item.content),
      videoUrl: item.videoUrl || '',
      exercise: item.exercise || '',
      quizQuestions: Array.isArray(item.quizQuestions) ? item.quizQuestions : [],
      sourceUrl: item.sourceUrl || '',
      license: item.license || '',
      sourceAttribution: item.sourceAttribution || item.attribution || '',
      content: String(item.content).trim(),
      status: 'draft'
    });
  });
  return { lessons, errors };
}
