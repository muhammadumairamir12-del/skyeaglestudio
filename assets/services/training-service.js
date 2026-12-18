import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, callFn } from "./firebase-client.js";

/** Default Teacher Training Academy curriculum structure (seeded or used as guide when Firestore is empty). */
export const DEFAULT_TEACHER_ACADEMY = [
  {
    id: 'academy_methodology',
    audience: 'teacher',
    title: 'Teaching Methodology & Active Pedagogy',
    description: 'Master structured explanation, scaffolding, and active recall techniques for online learners.',
    modules: [
      { id: 'm1', title: 'Structuring Clear Learning Outcomes', durationMin: 12, summary: 'Define measurable skills before recording any lesson.' },
      { id: 'm2', title: 'Active Recall & Spaced Practice', durationMin: 15, summary: 'Embed mini-checks and practical prompts inside every module.' }
    ]
  },
  {
    id: 'academy_course_design',
    audience: 'teacher',
    title: 'Course Creation & Studio Excellence',
    description: 'Design high-completion curricula combining video, downloadable PDFs, and hands-on projects.',
    modules: [
      { id: 'c1', title: 'Modular Lesson Pacing (5-12 min rule)', durationMin: 10, summary: 'Keep lessons focused on one core concept per unit.' },
      { id: 'c2', title: 'Writing Effective Study Guides & Notes', durationMin: 14, summary: 'Create printable reference sheets students actually review.' }
    ]
  },
  {
    id: 'academy_assessment',
    audience: 'teacher',
    title: 'Assessment & Competition Question Design',
    description: 'Write fair, unambiguous MCQs, multi-answer diagnostics, and practical rubrics.',
    modules: [
      { id: 'a1', title: 'Crafting Distractors That Test Real Understanding', durationMin: 15, summary: 'Avoid trick wording while testing conceptual transfer.' },
      { id: 'a2', title: 'Fair Practical Assignment Rubrics', durationMin: 12, summary: 'Score applied student work consistently and transparently.' }
    ]
  }
];

export async function listTrainingPrograms(audience = 'teacher') {
  try {
    const snap = await getDocs(query(collection(db, 'trainingPrograms'), where('audience', '==', audience)));
    if (!snap.empty) return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch {}
  return audience === 'teacher' ? DEFAULT_TEACHER_ACADEMY : [];
}

export async function getUserTrainingProgress(uid) {
  try {
    const snap = await getDocs(query(collection(db, 'trainingProgress'), where('uid', '==', uid)));
    const map = {};
    snap.forEach(d => { map[d.data().programId] = d.data(); });
    return map;
  } catch {
    return {};
  }
}

export async function completeTrainingModule(programId, moduleId) {
  return await callFn('completeTrainingModule', { programId, moduleId });
}

/** Build Today's Learning Plan & weak-area training recommendations for a student. */
export function buildStudentDailyPlan({ student = {}, enrollments = [], competitions = [], tests = [] }) {
  const plan = [];
  const inProgress = enrollments.find(e => (e.progressPercent || 0) < 100);
  if (inProgress) {
    plan.push({
      icon: '▶️',
      title: 'Continue your active course lesson',
      meta: `${inProgress.progressPercent || 0}% complete`,
      actionLabel: 'Resume →',
      href: `learning.html?course=${inProgress.courseId}`
    });
  } else {
    plan.push({
      icon: '🔍',
      title: 'Pick a new free skill to start today',
      meta: '150+ skills available',
      actionLabel: 'Explore →',
      href: '../pages/explore.html'
    });
  }

  const dailyComp = competitions.find(c => c.audience === 'student' && c.phase === 'active');
  if (dailyComp) {
    plan.push({
      icon: '🏆',
      title: `Compete: ${dailyComp.title}`,
      meta: `${dailyComp.cadence || 'daily'} · ${dailyComp.skillId || 'Global'}`,
      actionLabel: 'Enter Now →',
      href: `../pages/competitions.html?comp=${dailyComp.id}`
    });
  } else if (tests.length > 0) {
    plan.push({
      icon: '📝',
      title: `Attempt Daily Practice: ${tests[0].title}`,
      meta: `Skill: ${tests[0].skillId || 'General'}`,
      actionLabel: 'Practice →',
      actionTab: 'page-tests'
    });
  }

  // Weak-area recommendations from skillStats
  const skillStats = student.skillStats || {};
  const recommendations = [];
  Object.entries(skillStats).forEach(([skillName, st]) => {
    if ((st.accuracyAvg || 0) < 75 || (st.weakTopics && st.weakTopics.length > 0)) {
      const slug = skillName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      recommendations.push({
        skillName,
        accuracyAvg: st.accuracyAvg || 0,
        weakTopics: st.weakTopics || [],
        href: `../pages/skill.html?id=${encodeURIComponent(slug)}&name=${encodeURIComponent(skillName)}`
      });
    }
  });

  return { plan, recommendations };
}
