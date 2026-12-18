import { assertAdminUser, isApprovedTeacher } from './auth.js';
import { increment, arrayUnion, serverTimestamp } from './firestore.js';
import {
  DEFAULT_SCORING_RULES,
  getLevelFromXP,
  computeStreakUpdate,
  buildClientQuestions,
  gradeObjectiveAttempt,
  detectAttemptAnomalies,
  rankCompetitionEntries,
  getPeriodKeys,
  getActiveRule
} from './scoring.js';

function toMillis(val) {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val === 'string') return Date.parse(val) || 0;
  if (val.toMillis) return val.toMillis();
  return 0;
}

export async function handleStartTimedAttempt({ fsClient, uid, body }) {
  const { testId = null, compId = null, audience = 'student' } = body || {};
  if (!testId && !compId) {
    throw Object.assign(new Error('testId or compId is required.'), { status: 400, code: 'invalid-argument' });
  }
  if (audience !== 'student' && audience !== 'teacher') {
    throw Object.assign(new Error('Invalid audience.'), { status: 400, code: 'invalid-argument' });
  }

  if (audience === 'teacher' && !(await isApprovedTeacher(fsClient, uid))) {
    throw Object.assign(new Error('Approved teacher status required for teacher competitions.'), { status: 403, code: 'permission-denied' });
  }

  let comp = null;
  let effectiveTestId = testId;

  if (compId) {
    comp = await fsClient.getDoc(`competitions/${compId}`);
    if (!comp) throw Object.assign(new Error('Competition not found.'), { status: 404, code: 'not-found' });
    if (comp.audience && comp.audience !== audience) {
      throw Object.assign(new Error(`This competition is exclusively for ${comp.audience}s.`), { status: 403, code: 'permission-denied' });
    }
    const nowMs = Date.now();
    const startMs = toMillis(comp.startAt);
    const endMs = comp.endAt ? toMillis(comp.endAt) : Number.MAX_SAFE_INTEGER;
    if (nowMs < startMs || nowMs > endMs || comp.status === 'closed' || comp.status === 'published') {
      throw Object.assign(new Error('This competition is not currently open.'), { status: 400, code: 'failed-precondition' });
    }
    effectiveTestId = comp.testId || effectiveTestId;

    const maxAttempts = Number(comp.maxAttempts) || 1;
    const prev = await fsClient.queryCollection('attemptSessions', [
      { field: 'uid', value: uid },
      { field: 'compId', value: compId },
      { field: 'status', value: 'submitted' }
    ]);
    if (prev.length >= maxAttempts) {
      throw Object.assign(new Error('Maximum competition attempts reached.'), { status: 429, code: 'resource-exhausted' });
    }
  }

  let rawQuestions = [];
  let title = comp?.title || 'Assessment';
  let skillId = comp?.skillId || 'General';
  let durationSec = Number(comp?.durationSec) || 600;
  const randomize = comp?.randomizeQuestions !== false;

  const bank = effectiveTestId ? await fsClient.getDoc(`testQuestionBank/${effectiveTestId}`) : null;
  if (bank) {
    rawQuestions = bank.questions || [];
    title = comp?.title || bank.title || title;
    skillId = comp?.skillId || bank.skillId || skillId;
    durationSec = Number(comp?.durationSec || bank.durationSec) || 600;
  } else if (effectiveTestId) {
    const legacy = await fsClient.getDoc(`dailyTests/${effectiveTestId}`);
    if (!legacy) throw Object.assign(new Error('Assessment questions not found.'), { status: 404, code: 'not-found' });
    rawQuestions = legacy.questions || [];
    title = comp?.title || legacy.title || title;
    skillId = comp?.skillId || legacy.skillId || skillId;
  }

  if (!rawQuestions.length) {
    throw Object.assign(new Error('This assessment has no questions yet.'), { status: 400, code: 'failed-precondition' });
  }

  const sessionId = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
  const { clientQuestions, questionOrder, optionMaps } = buildClientQuestions(rawQuestions, sessionId, randomize);
  const nowMs = Date.now();
  const expiresAtMs = nowMs + (durationSec * 1000);

  await fsClient.setDoc(`attemptSessions/${sessionId}`, {
    uid,
    audience,
    compId: compId || null,
    testId: effectiveTestId || null,
    title,
    skillId,
    durationSec,
    questionOrder,
    optionMaps,
    questionsSnapshot: clientQuestions,
    status: 'in_progress',
    startedAt: new Date(nowMs),
    expiresAt: new Date(expiresAtMs)
  });

  return {
    sessionId,
    title,
    skillId,
    durationSec,
    expiresAtMs,
    questions: clientQuestions
  };
}

export async function handleSubmitTimedAttempt({ fsClient, uid, body }) {
  const { sessionId, responses = {} } = body || {};
  if (!sessionId || typeof sessionId !== 'string') {
    throw Object.assign(new Error('sessionId is required.'), { status: 400, code: 'invalid-argument' });
  }

  const session = await fsClient.getDoc(`attemptSessions/${sessionId}`);
  if (!session) throw Object.assign(new Error('Session not found.'), { status: 404, code: 'not-found' });
  if (session.uid !== uid) throw Object.assign(new Error('Session does not belong to you.'), { status: 403, code: 'permission-denied' });
  if (session.status !== 'in_progress') {
    throw Object.assign(new Error('Session already submitted (duplicate submission prevented).'), { status: 409, code: 'already-exists' });
  }

  const now = new Date();
  const nowMs = now.getTime();
  const startedMs = toMillis(session.startedAt) || nowMs;
  const expiresMs = toMillis(session.expiresAt) || nowMs;
  const timeSpentMs = Math.max(0, nowMs - startedMs);

  // Load private answer keys server-side
  let answerKey = {};
  if (session.testId) {
    const keyDoc = await fsClient.getDoc(`testAnswerKeys/${session.testId}`);
    if (keyDoc && keyDoc.answers) {
      answerKey = keyDoc.answers;
    } else {
      const legacy = await fsClient.getDoc(`dailyTests/${session.testId}`);
      if (legacy && Array.isArray(legacy.questions)) {
        legacy.questions.forEach((q, idx) => {
          const qId = q.id || `q_${idx}`;
          answerKey[qId] = {
            correctIndex: q.correctIndex,
            correctIndices: q.correctIndices,
            answer: q.answer,
            points: q.points || 10,
            explanation: q.explanation || ''
          };
        });
      }
    }
  }

  const profileCol = session.audience === 'teacher' ? 'teachers' : 'students';
  const profile = (await fsClient.getDoc(`${profileCol}/${uid}`)) || {};
  const ruleDoc = await getActiveRule(fsClient, 'default');
  const studentRule = ruleDoc.student || DEFAULT_SCORING_RULES.student;
  const streakInfo = computeStreakUpdate(profile.lastPracticeDate, profile.currentStreak || 0, profile.longestStreak || 0, now);

  const graded = gradeObjectiveAttempt({
    questions: session.questionsSnapshot || [],
    answerKey,
    responses,
    optionMaps: session.optionMaps || {},
    rule: studentRule,
    currentStreak: streakInfo.currentStreak
  });

  const oneHourAgo = new Date(nowMs - 3600000);
  const recentAttempts = await fsClient.queryCollection('attemptSessions', [
    { field: 'uid', value: uid },
    { field: 'submittedAt', op: 'GREATER_THAN_OR_EQUAL', value: oneHourAgo }
  ]);

  const anomalyFlags = detectAttemptAnomalies({
    objectiveCount: graded.objectiveCount,
    timeSpentMs,
    durationSec: session.durationSec,
    accuracyPct: graded.accuracyPct,
    recentAttemptsLastHour: recentAttempts.length
  });

  const isExpired = nowMs > expiresMs + 20000;
  const effectiveXp = isExpired ? 0 : graded.xpEarned;
  const effectiveScore = isExpired ? 0 : graded.score;

  const newXp = (profile.xp || 0) + effectiveXp;
  const levelInfo = getLevelFromXP(newXp);
  const newTotalPoints = (profile.totalPoints || 0) + effectiveScore;

  const prevSkillStats = profile.skillStats || {};
  const skKey = session.skillId || 'General';
  const prevSk = prevSkillStats[skKey] || { xp: 0, testsTaken: 0, accuracySum: 0, accuracyAvg: 0, weakTopics: [] };
  const nextTests = (prevSk.testsTaken || 0) + 1;
  const nextAccSum = (prevSk.accuracySum || 0) + graded.accuracyPct;
  const updatedSkillStats = {
    ...prevSkillStats,
    [skKey]: {
      xp: (prevSk.xp || 0) + effectiveXp,
      testsTaken: nextTests,
      accuracySum: nextAccSum,
      accuracyAvg: Math.round(nextAccSum / nextTests),
      weakTopics: graded.weakTopics.map(w => w.topic)
    }
  };

  const newBadges = new Set(profile.badges || []);
  if (graded.accuracyPct >= 60) newBadges.add('test_pass');
  if (graded.accuracyPct === 100 && graded.objectiveCount >= 3) newBadges.add('perfect_score');
  if (streakInfo.currentStreak >= 7) newBadges.add('streak_7');
  if (newXp >= 500) newBadges.add('xp_500');

  const ops = [
    {
      type: 'update',
      path: `attemptSessions/${sessionId}`,
      data: {
        status: 'submitted',
        responses,
        score: effectiveScore,
        maxScore: graded.maxScore,
        accuracyPct: graded.accuracyPct,
        xpEarned: effectiveXp,
        timeSpentMs,
        weakTopics: graded.weakTopics,
        itemResults: graded.itemResults,
        suspiciousFlags: anomalyFlags,
        submittedAt: now
      }
    },
    {
      type: 'set',
      path: `${profileCol}/${uid}`,
      merge: true,
      data: {
        xp: newXp,
        level: levelInfo.level,
        totalPoints: newTotalPoints,
        currentStreak: streakInfo.currentStreak,
        longestStreak: streakInfo.longestStreak,
        lastPracticeDate: streakInfo.lastPracticeDate,
        skillStats: updatedSkillStats,
        badges: Array.from(newBadges),
        lastActive: serverTimestamp()
      }
    },
    {
      type: 'set',
      path: `testAttempts/${sessionId}`,
      data: {
        studentId: uid,
        audience: session.audience,
        compId: session.compId || null,
        testId: session.testId || null,
        testTitle: session.title,
        skillId: skKey,
        score: effectiveScore,
        maxScore: graded.maxScore,
        accuracyPct: graded.accuracyPct,
        xpEarned: effectiveXp,
        timeSpentMs,
        weakTopics: graded.weakTopics,
        submittedAt: now
      }
    }
  ];

  if (!isExpired) {
    const periods = getPeriodKeys(now);
    const displayName = profile.fullName || (session.audience === 'teacher' ? 'Teacher' : 'Student');
    const skillSlug = skKey.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    const scopes = [
      `${session.audience}_global_${periods.daily}`,
      `${session.audience}_global_${periods.weekly}`,
      `${session.audience}_global_${periods.monthly}`,
      `${session.audience}_global_alltime`,
      `${session.audience}_skill_${skillSlug}_${periods.weekly}`,
      `${session.audience}_skill_${skillSlug}_alltime`
    ];
    for (const scopeKey of scopes) {
      ops.push({
        type: 'set',
        path: `rankings/${scopeKey}/entries/${uid}`,
        merge: true,
        data: {
          uid,
          audience: session.audience,
          name: displayName,
          skillId: skKey,
          score: increment(effectiveScore),
          xp: increment(effectiveXp),
          testsCompleted: increment(1),
          accuracyPct: graded.accuracyPct,
          timeSpentMs,
          level: levelInfo.level,
          streak: streakInfo.currentStreak,
          updatedAt: serverTimestamp()
        }
      });
    }
    if (session.compId) {
      ops.push({
        type: 'set',
        path: `rankings/comp_${session.compId}/entries/${uid}`,
        merge: true,
        data: {
          uid,
          audience: session.audience,
          name: displayName,
          skillId: skKey,
          score: effectiveScore,
          accuracyPct: graded.accuracyPct,
          timeSpentMs,
          submittedAtMs: nowMs,
          xpEarned: effectiveXp,
          updatedAt: serverTimestamp()
        }
      });
    }
  }

  if (anomalyFlags.length > 0) {
    const flagId = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    ops.push({
      type: 'set',
      path: `suspiciousActivity/${flagId}`,
      data: {
        uid,
        audience: session.audience,
        sessionId,
        compId: session.compId || null,
        flags: anomalyFlags,
        timeSpentMs,
        accuracyPct: graded.accuracyPct,
        status: 'open',
        createdAt: serverTimestamp()
      }
    });
  }

  await fsClient.commitWrites(ops);

  return {
    sessionId,
    score: effectiveScore,
    maxScore: graded.maxScore,
    accuracyPct: graded.accuracyPct,
    xpEarned: effectiveXp,
    totalXp: newXp,
    level: levelInfo.level,
    streak: streakInfo.currentStreak,
    weakTopics: graded.weakTopics,
    pendingManualCount: graded.pendingManualCount,
    itemResults: graded.itemResults,
    expired: isExpired
  };
}

export async function finalizeCompetition(fsClient, compId) {
  const comp = await fsClient.getDoc(`competitions/${compId}`);
  if (!comp) throw Object.assign(new Error('Competition not found.'), { status: 404, code: 'not-found' });

  const entries = await fsClient.queryCollection(`rankings/comp_${compId}/entries`);
  const ranked = rankCompetitionEntries(entries);
  const ops = [];

  for (const entry of ranked) {
    ops.push({
      type: 'set',
      path: `competitionResults/${compId}/standings/${entry.uid}`,
      data: {
        ...entry,
        compId,
        compTitle: comp.title || 'Competition',
        audience: comp.audience || 'student',
        publishedAt: serverTimestamp()
      }
    });
    if (entry.medal) {
      const targetCol = comp.audience === 'teacher' ? 'teachers' : 'students';
      ops.push({
        type: 'set',
        path: `${targetCol}/${entry.uid}`,
        merge: true,
        data: { badges: arrayUnion(`medal_${entry.medal}`) }
      });
    }
  }

  ops.push({
    type: 'update',
    path: `competitions/${compId}`,
    data: {
      status: 'published',
      participantCount: ranked.length,
      publishedAt: serverTimestamp()
    }
  });

  // Firestore batch commit supports up to 500 writes
  for (let i = 0; i < ops.length; i += 400) {
    await fsClient.commitWrites(ops.slice(i, i + 400));
  }

  return { ok: true, participantCount: ranked.length, standings: ranked };
}

export async function handlePublishCompetitionResults({ fsClient, uid, body }) {
  await assertAdminUser(fsClient, uid);
  const { compId } = body || {};
  if (!compId) throw Object.assign(new Error('compId is required.'), { status: 400, code: 'invalid-argument' });
  return await finalizeCompetition(fsClient, compId);
}

export async function handleScheduledCompetitionRollup(fsClient) {
  const nowMs = Date.now();
  const activeComps = await fsClient.queryCollection('competitions', [{ field: 'status', value: 'active' }]);
  let publishedCount = 0;
  for (const c of activeComps) {
    const endMs = c.endAt ? toMillis(c.endAt) : Number.MAX_SAFE_INTEGER;
    if (nowMs > endMs) {
      await finalizeCompetition(fsClient, c._id);
      publishedCount++;
    }
  }
  return { checked: activeComps.length, publishedCount };
}
