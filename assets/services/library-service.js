import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, auth } from "./firebase-client.js";
import {
  LIBRARY_SKILLS,
  LIBRARY_COURSES,
  LIBRARY_SOURCES
} from "../data/doorskill-library.js";
import {
  SKILL_CATEGORIES,
  SKILL_LIST,
  SKILL_ICONS,
  SKILL_COURSES,
  getSkills80Stats
} from "../data/skills-80.js";

/**
 * Safely imports the 10-skill learning content library into Firestore in `draft` status.
 * Uses { merge: true } and skips overwriting courses that are already published.
 */
export async function importLibraryToFirestore(onProgress) {
  const createdAt = serverTimestamp();
  let importedCourses = 0;
  let skippedPublished = 0;

  // 1. Categories & Skills
  for (const skill of LIBRARY_SKILLS) {
    await setDoc(doc(db, 'categories', skill.categoryId), {
      id: skill.categoryId,
      name: skill.name,
      icon: skill.icon,
      description: skill.description,
      updatedAt: createdAt
    }, { merge: true });

    await setDoc(doc(db, 'skills', skill.id), {
      id: skill.id,
      categoryId: skill.categoryId,
      name: skill.name,
      icon: skill.icon,
      description: skill.description,
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      updatedAt: createdAt
    }, { merge: true });
  }

  // 2. Source attributions & per-repository import reports
  for (const src of LIBRARY_SOURCES) {
    const attrId = src.repo.replace(/[^a-zA-Z0-9_-]+/g, '_');
    await setDoc(doc(db, 'sourceAttribution', attrId), {
      ...src,
      updatedAt: createdAt
    }, { merge: true });

    const relatedCourses = LIBRARY_COURSES.filter(c => (c.sourceAttribution || '').includes(src.repo));
    const lessonsImported = relatedCourses.reduce((acc, c) => acc + (c.lessons?.length || 0), 0);
    await setDoc(doc(db, 'importReports', attrId), {
      repositoryName: src.repo,
      url: src.url,
      downloadStatus: src.accessible ? 'downloaded' : 'failed',
      licenseStatus: src.license,
      importMode: src.importMode,
      coursesCreated: relatedCourses.length,
      lessonsImported,
      skippedReason: src.accessible ? (src.importMode === 'links_only' ? 'Links-only / license restriction' : '') : 'Repository unreachable (404)',
      importErrors: src.accessible ? '' : 'HTTP 404 / Repository not found',
      importedAt: createdAt
    }, { merge: true });
  }

  // 3. Courses, Modules, Lessons, Resources, Exercises, Quizzes, Projects (in draft)
  for (const c of LIBRARY_COURSES) {
    const courseRef = doc(db, 'courses', c.id);
    const existing = await getDoc(courseRef);
    if (existing.exists() && existing.data().status === 'published') {
      skippedPublished++;
      continue;
    }

    await setDoc(courseRef, {
      id: c.id,
      skillId: c.skillId,
      skillName: c.skillName,
      skillCategory: c.skillName,
      categoryId: c.categoryId,
      title: c.title,
      description: c.description,
      level: c.level,
      difficulty: c.level,
      order: c.order,
      estimatedDuration: c.estimatedDuration,
      thumbnail: c.thumbnail || '📚',
      outcomes: c.learningObjectives || [],
      learningObjectives: c.learningObjectives || [],
      lessonCount: (c.lessons || []).length,
      teacherId: 'doorskill-editorial',
      teacherName: 'DoorSkill Curriculum Team',
      sourceAttribution: c.sourceAttribution,
      sourceUrl: c.sourceUrl,
      license: c.license,
      needsEditorialReview: Boolean(c.needsEditorialReview),
      status: 'draft',
      createdAt,
      updatedAt: createdAt
    }, { merge: true });

    for (const m of (c.modules || [])) {
      await setDoc(doc(db, 'modules', m.id), {
        id: m.id,
        courseId: c.id,
        skillId: c.skillId,
        title: m.title,
        order: m.order,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (const l of (c.lessons || [])) {
      await setDoc(doc(db, 'lessons', l.id), {
        id: l.id,
        courseId: c.id,
        skillId: c.skillId,
        moduleId: l.moduleId,
        moduleTitle: l.moduleTitle,
        title: l.title,
        order: l.order,
        type: l.type || 'article',
        content: l.content || '',
        videoUrl: l.videoUrl || '',
        pdfUrl: l.pdfUrl || '',
        teacherId: 'doorskill-editorial',
        sourceAttribution: c.sourceAttribution,
        license: c.license,
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (let i = 0; i < (c.resourceLinks || []).length; i++) {
      const r = c.resourceLinks[i];
      const rid = `${c.id}-res-${i + 1}`;
      await setDoc(doc(db, 'resources', rid), {
        id: rid,
        courseId: c.id,
        skillId: c.skillId,
        title: r.title,
        url: r.url,
        license: c.license,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (const ex of (c.exercises || [])) {
      await setDoc(doc(db, 'exercises', ex.id), {
        id: ex.id,
        courseId: c.id,
        skillId: c.skillId,
        title: ex.title,
        instructions: ex.instructions,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    if ((c.quizzes || []).length > 0) {
      const qid = `${c.id}-quiz`;
      await setDoc(doc(db, 'quizzes', qid), {
        id: qid,
        courseId: c.id,
        skillId: c.skillId,
        title: `${c.title} — Knowledge Check`,
        questions: c.quizzes,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    if (c.project) {
      const pid = `${c.id}-project`;
      await setDoc(doc(db, 'projects', pid), {
        id: pid,
        courseId: c.id,
        skillId: c.skillId,
        title: c.project.title,
        description: c.project.description,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    importedCourses++;
    if (onProgress) onProgress(importedCourses, LIBRARY_COURSES.length);
  }

  return { importedCourses, skippedPublished, totalCourses: LIBRARY_COURSES.length };
}

/**
 * Updates publication status (`published` or `draft`) on a course and its child records.
 */
export async function setCourseLibraryStatus(courseId, status, courseObj = null) {
  await updateDoc(doc(db, 'courses', courseId), {
    status,
    reviewedAt: serverTimestamp(),
    reviewedBy: auth.currentUser?.email || 'admin'
  });

  const libCourse = courseObj || LIBRARY_COURSES.find(c => c.id === courseId);
  if (!libCourse) return;

  const updates = { status };
  for (const m of (libCourse.modules || [])) {
    await updateDoc(doc(db, 'modules', m.id), updates).catch(() => {});
  }
  for (const l of (libCourse.lessons || [])) {
    await updateDoc(doc(db, 'lessons', l.id), updates).catch(() => {});
  }
  for (let i = 0; i < (libCourse.resourceLinks || []).length; i++) {
    await updateDoc(doc(db, 'resources', `${courseId}-res-${i + 1}`), updates).catch(() => {});
  }
  for (const ex of (libCourse.exercises || [])) {
    await updateDoc(doc(db, 'exercises', ex.id), updates).catch(() => {});
  }
  if ((libCourse.quizzes || []).length > 0) {
    await updateDoc(doc(db, 'quizzes', `${courseId}-quiz`), updates).catch(() => {});
  }
  if (libCourse.project) {
    await updateDoc(doc(db, 'projects', `${courseId}-project`), updates).catch(() => {});
  }
}

/**
 * Records student learning progress for exercises, quizzes, or project submissions.
 */
export async function saveStudentCourseActivity(studentId, courseId, patch) {
  if (!studentId || !courseId) throw new Error('Student and course ID are required.');
  const progressRef = doc(db, 'learningProgress', `${studentId}_${courseId}`);
  await setDoc(progressRef, {
    studentId,
    courseId,
    ...patch,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

/**
 * Imports the 80 individual skills (10 categories × 8 skills) and their
 * 240 courses (3 levels each) into Firestore in `draft` status.
 * Uses { merge: true } and skips overwriting courses that are already published.
 */
export async function importSkills80ToFirestore(onProgress) {
  const createdAt = serverTimestamp();
  let importedSkills = 0;
  let importedCourses = 0;
  let skippedPublished = 0;

  // ══ DUPLICATE ID VALIDATION ══
  // Abort import if any duplicate IDs are detected across courses, modules,
  // lessons, exercises, quizzes, projects, or resources.
  const courseIds = new Set();
  const moduleIds = new Set();
  const lessonIds = new Set();
  const exerciseIds = new Set();
  const quizIds = new Set();
  const projectIds = new Set();
  const resourceIds = new Set();

  for (const c of SKILL_COURSES) {
    if (courseIds.has(c.id)) {
      throw new Error(`Import aborted: duplicate course ID "${c.id}"`);
    }
    courseIds.add(c.id);

    for (const m of (c.modules || [])) {
      if (moduleIds.has(m.id)) {
        throw new Error(`Import aborted: duplicate module ID "${m.id}" in course "${c.id}"`);
      }
      moduleIds.add(m.id);
    }

    for (const l of (c.lessons || [])) {
      if (lessonIds.has(l.id)) {
        throw new Error(`Import aborted: duplicate lesson ID "${l.id}" in course "${c.id}"`);
      }
      lessonIds.add(l.id);
    }

    for (const ex of (c.exercises || [])) {
      if (exerciseIds.has(ex.id)) {
        throw new Error(`Import aborted: duplicate exercise ID "${ex.id}" in course "${c.id}"`);
      }
      exerciseIds.add(ex.id);
    }

    const qid = `${c.id}-quiz`;
    if (quizIds.has(qid)) {
      throw new Error(`Import aborted: duplicate quiz ID "${qid}"`);
    }
    quizIds.add(qid);

    if (c.project) {
      const pid = `${c.id}-project`;
      if (projectIds.has(pid)) {
        throw new Error(`Import aborted: duplicate project ID "${pid}"`);
      }
      projectIds.add(pid);
    }

    for (let i = 0; i < (c.resourceLinks || []).length; i++) {
      const rid = `${c.id}-res-${i + 1}`;
      if (resourceIds.has(rid)) {
        throw new Error(`Import aborted: duplicate resource ID "${rid}"`);
      }
      resourceIds.add(rid);
    }
  }

  // 1. Categories
  for (const cat of SKILL_CATEGORIES) {
    await setDoc(doc(db, 'categories', cat.id), {
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      description: cat.description,
      color: cat.color,
      updatedAt: createdAt
    }, { merge: true });
  }

  // 2. Skills (80 individual skills)
  for (const skill of SKILL_LIST) {
    await setDoc(doc(db, 'skills', skill.id), {
      id: skill.id,
      name: skill.name,
      categoryId: skill.categoryId,
      icon: SKILL_ICONS[skill.id] || '📚',
      description: skill.description,
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      courseCount: 3,
      updatedAt: createdAt
    }, { merge: true });
    importedSkills++;
    if (onProgress) onProgress(importedSkills, importedCourses);
  }

  // 3. Courses, Modules, Lessons, Resources, Exercises, Quizzes, Projects (in draft)
  for (const c of SKILL_COURSES) {
    const courseRef = doc(db, 'courses', c.id);
    const existing = await getDoc(courseRef);
    if (existing.exists() && existing.data().status === 'published') {
      skippedPublished++;
      continue;
    }

    await setDoc(courseRef, {
      id: c.id,
      skillId: c.skillId,
      skillName: c.skillName,
      skillCategory: c.skillName,
      categoryId: c.categoryId,
      title: c.title,
      description: c.description,
      level: c.level,
      difficulty: c.level,
      order: c.order,
      estimatedDuration: c.estimatedDuration,
      thumbnail: c.thumbnail,
      outcomes: c.learningObjectives || [],
      learningObjectives: c.learningObjectives || [],
      lessonCount: (c.lessons || []).length,
      teacherId: 'doorskill-editorial',
      teacherName: 'DoorSkill Curriculum Team',
      sourceAttribution: c.sourceAttribution,
      sourceUrl: c.sourceUrl,
      license: c.license,
      needsEditorialReview: Boolean(c.needsEditorialReview),
      status: 'draft',
      createdAt,
      updatedAt: createdAt
    }, { merge: true });

    for (const m of (c.modules || [])) {
      await setDoc(doc(db, 'modules', m.id), {
        id: m.id,
        courseId: c.id,
        skillId: c.skillId,
        title: m.title,
        order: m.order,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (const l of (c.lessons || [])) {
      await setDoc(doc(db, 'lessons', l.id), {
        id: l.id,
        courseId: c.id,
        skillId: c.skillId,
        moduleId: l.moduleId,
        moduleTitle: l.moduleTitle,
        title: l.title,
        order: l.order,
        type: l.type || 'article',
        content: l.content || '',
        videoUrl: l.videoUrl || '',
        pdfUrl: l.pdfUrl || '',
        duration: l.duration || '',
        teacherId: 'doorskill-editorial',
        sourceAttribution: c.sourceAttribution,
        license: c.license,
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (let i = 0; i < (c.resourceLinks || []).length; i++) {
      const r = c.resourceLinks[i];
      const rid = `${c.id}-res-${i + 1}`;
      await setDoc(doc(db, 'resources', rid), {
        id: rid,
        courseId: c.id,
        skillId: c.skillId,
        title: r.title,
        url: r.url,
        license: c.license,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    for (const ex of (c.exercises || [])) {
      await setDoc(doc(db, 'exercises', ex.id), {
        id: ex.id,
        courseId: c.id,
        skillId: c.skillId,
        title: ex.title,
        instructions: ex.instructions,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    if ((c.quizzes || []).length > 0) {
      const qid = `${c.id}-quiz`;
      await setDoc(doc(db, 'quizzes', qid), {
        id: qid,
        courseId: c.id,
        skillId: c.skillId,
        title: `${c.title} — Knowledge Check`,
        questions: c.quizzes,
        passingPercentage: 60,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    if (c.project) {
      const pid = `${c.id}-project`;
      await setDoc(doc(db, 'projects', pid), {
        id: pid,
        courseId: c.id,
        skillId: c.skillId,
        title: c.project.title,
        description: c.project.description,
        teacherId: 'doorskill-editorial',
        status: 'draft',
        createdAt
      }, { merge: true });
    }

    importedCourses++;
    if (onProgress) onProgress(importedSkills, importedCourses);
  }

  return { importedSkills, importedCourses, skippedPublished, totalCourses: SKILL_COURSES.length };
}
