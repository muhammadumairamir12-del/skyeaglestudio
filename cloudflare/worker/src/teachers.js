import { assertAdminUser } from './auth.js';
import { serverTimestamp } from './firestore.js';
import { DEFAULT_SCORING_RULES, getActiveRule } from './scoring.js';

/**
 * Fair, transparent Teacher Performance Score (0-100).
 * Explicitly excludes raw student/follower counts so quality beats popularity.
 */
export function computeTeacherPerformanceScore({
  completionRatePct = 0,
  studentPassRatePct = 0,
  verifiedRatingAvg = 0,
  qualityAuditScore = 0,
  academyCompletionPct = 0,
  challengeScoreAvg = 0,
  weights = DEFAULT_SCORING_RULES.teacher.weights
}) {
  const clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || 0));
  const compScore = clamp(completionRatePct, 0, 100);
  const passScore = clamp(studentPassRatePct, 0, 100);
  const feedbackScore = clamp((Number(verifiedRatingAvg) || 0) * 20, 0, 100);
  const auditScore = clamp(qualityAuditScore, 0, 100);
  const academyChallenge = clamp((Number(academyCompletionPct) * 0.5) + (Number(challengeScoreAvg) * 0.5), 0, 100);

  const w = weights || DEFAULT_SCORING_RULES.teacher.weights;
  const weighted =
    (compScore * (w.completionOutcome ?? 0.30)) +
    (passScore * (w.assessmentPassRate ?? 0.25)) +
    (feedbackScore * (w.verifiedFeedback ?? 0.20)) +
    (auditScore * (w.qualityAudit ?? 0.15)) +
    (academyChallenge * (w.academyAndChallenges ?? 0.10));

  return {
    qualityScore: Math.round(weighted * 10) / 10,
    breakdown: {
      completionOutcome: Math.round(compScore),
      assessmentPassRate: Math.round(passScore),
      verifiedFeedback: Math.round(feedbackScore),
      qualityAudit: Math.round(auditScore),
      academyAndChallenges: Math.round(academyChallenge)
    }
  };
}

export async function recomputeTeacherInternal(fsClient, teacherId) {
  if (!teacherId) return null;

  const [tCourses, evals, progs, attempts, ruleDoc] = await Promise.all([
    fsClient.queryCollection('courses', [{ field: 'teacherId', value: teacherId }]),
    fsClient.queryCollection('teacherEvaluations', [{ field: 'teacherId', value: teacherId }]),
    fsClient.queryCollection('trainingProgress', [{ field: 'uid', value: teacherId }]),
    fsClient.queryCollection('testAttempts', [
      { field: 'studentId', value: teacherId },
      { field: 'audience', value: 'teacher' }
    ]),
    getActiveRule(fsClient, 'default')
  ]);

  let completionRatePct = 0;
  if (tCourses.length > 0) {
    const enrollLists = await Promise.all(
      tCourses.slice(0, 10).map(c => fsClient.queryCollection('enrollments', [{ field: 'courseId', value: c._id }]))
    );
    let totalE = 0, completedE = 0;
    enrollLists.forEach(list => list.forEach(e => {
      totalE++;
      if ((e.progressPercent || 0) >= 100) completedE++;
    }));
    completionRatePct = totalE > 0 ? Math.round((completedE / totalE) * 100) : 0;
  }

  let ratingSum = 0, ratingCount = 0, auditSum = 0, auditCount = 0;
  for (const ev of evals) {
    if (ev.verified && ev.rating) { ratingSum += ev.rating; ratingCount++; }
    if (ev.type === 'admin_audit' && ev.auditScore !== undefined) { auditSum += ev.auditScore; auditCount++; }
  }
  const verifiedRatingAvg = ratingCount > 0 ? Math.round((ratingSum / ratingCount) * 10) / 10 : 0;
  const qualityAuditScore = auditCount > 0 ? Math.round(auditSum / auditCount) : 75;

  let academyPct = 0;
  if (progs.length > 0) {
    academyPct = Math.round(progs.reduce((acc, p) => acc + (p.progressPercent || 0), 0) / progs.length);
  }

  let chSum = 0;
  attempts.forEach(a => { chSum += a.accuracyPct || 0; });
  const challengeScoreAvg = attempts.length > 0 ? Math.round(chSum / attempts.length) : 0;

  const computed = computeTeacherPerformanceScore({
    completionRatePct,
    studentPassRatePct: completionRatePct,
    verifiedRatingAvg,
    qualityAuditScore,
    academyCompletionPct: academyPct,
    challengeScoreAvg,
    weights: ruleDoc.teacher?.weights
  });

  await fsClient.setDoc(`teachers/${teacherId}`, {
    qualityScore: computed.qualityScore,
    verifiedRatingAvg,
    outcomeMetrics: computed.breakdown,
    metricsUpdatedAt: serverTimestamp()
  }, { merge: true });

  return computed;
}

export async function handleRecomputeTeacherScore({ fsClient, uid, body }) {
  await assertAdminUser(fsClient, uid);
  const { teacherId } = body || {};
  if (!teacherId) throw Object.assign(new Error('teacherId is required.'), { status: 400, code: 'invalid-argument' });
  return await recomputeTeacherInternal(fsClient, teacherId);
}

export async function handleSubmitVerifiedFeedback({ fsClient, uid, body }) {
  const { courseId, rating, comment = '' } = body || {};
  const numRating = Math.max(1, Math.min(5, Math.round(Number(rating) || 0)));
  if (!courseId || !numRating) {
    throw Object.assign(new Error('courseId and rating (1-5) required.'), { status: 400, code: 'invalid-argument' });
  }

  const enroll = await fsClient.getDoc(`enrollments/${uid}_${courseId}`);
  if (!enroll || (enroll.progressPercent || 0) < 50) {
    throw Object.assign(new Error('Complete at least 50% of the course to submit verified feedback.'), { status: 400, code: 'failed-precondition' });
  }

  const course = await fsClient.getDoc(`courses/${courseId}`);
  if (!course) throw Object.assign(new Error('Course not found.'), { status: 404, code: 'not-found' });

  await fsClient.setDoc(`teacherEvaluations/${uid}_${courseId}`, {
    studentId: uid,
    courseId,
    teacherId: course.teacherId,
    rating: numRating,
    comment: String(comment).slice(0, 600),
    verified: true,
    createdAt: serverTimestamp()
  }, { merge: true });

  const teacherScore = await recomputeTeacherInternal(fsClient, course.teacherId);
  return { ok: true, teacherScore };
}
