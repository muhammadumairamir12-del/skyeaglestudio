/**
 * DoorSkill Shared Scoring, XP, Streaks, Randomization, Grading & Tie-Breaking Engine
 * Zero-dependency ESM module for Cloudflare Workers Free (10ms CPU friendly).
 */

export const DEFAULT_SCORING_RULES = {
  student: {
    baseXpPerCorrect: 15,
    streakBonusPerDay: 5,
    maxStreakBonus: 50,
    perfectAccuracyBonus: 25,
    lessonCompletionXp: 10
  },
  teacher: {
    weights: {
      completionOutcome: 0.30,
      assessmentPassRate: 0.25,
      verifiedFeedback: 0.20,
      qualityAudit: 0.15,
      academyAndChallenges: 0.10
    },
    challengeBaseXp: 25
  }
};

export function getLevelFromXP(xp = 0) {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  const level = Math.floor(Math.sqrt(safeXp / 100)) + 1;
  const currentLevelXp = Math.pow(level - 1, 2) * 100;
  const nextLevelXp = Math.pow(level, 2) * 100;
  const span = Math.max(1, nextLevelXp - currentLevelXp);
  const progressPct = Math.min(100, Math.round(((safeXp - currentLevelXp) / span) * 100));
  return { level, xp: safeXp, currentLevelXp, nextLevelXp, progressPct };
}

export function toUtcDayKey(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return d.toISOString().slice(0, 10);
}

export function computeStreakUpdate(prevDayKey, currentStreak = 0, longestStreak = 0, now = new Date()) {
  const todayKey = toUtcDayKey(now);
  if (!prevDayKey) {
    return { currentStreak: 1, longestStreak: Math.max(longestStreak, 1), lastPracticeDate: todayKey, incremented: true };
  }
  if (prevDayKey === todayKey) {
    return { currentStreak: Math.max(1, currentStreak), longestStreak: Math.max(longestStreak, currentStreak, 1), lastPracticeDate: todayKey, incremented: false };
  }
  const prevMs = Date.parse(`${prevDayKey}T00:00:00.000Z`);
  const todayMs = Date.parse(`${todayKey}T00:00:00.000Z`);
  const dayDiff = Math.round((todayMs - prevMs) / 86400000);
  if (dayDiff === 1) {
    const next = (currentStreak || 0) + 1;
    return { currentStreak: next, longestStreak: Math.max(longestStreak, next), lastPracticeDate: todayKey, incremented: true };
  }
  return { currentStreak: 1, longestStreak: Math.max(longestStreak, 1), lastPracticeDate: todayKey, incremented: true };
}

function createSeededRng(seedStr) {
  let h = 2166136261;
  const str = String(seedStr || 'doorskill');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return function nextRand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(items, seedStr) {
  const arr = [...items];
  const rand = createSeededRng(seedStr);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildClientQuestions(rawQuestions = [], seedStr = '', randomize = true) {
  const indexed = rawQuestions.map((q, idx) => ({
    id: q.id || `q_${idx}`,
    type: q.type || 'mcq',
    topic: q.topic || 'General',
    question: q.question || '',
    points: Number(q.points) || 10,
    options: Array.isArray(q.options) ? [...q.options] : (q.type === 'true_false' ? ['True', 'False'] : [])
  }));
  const ordered = randomize ? seededShuffle(indexed, `${seedStr}_order`) : indexed;
  const optionMaps = {};
  const clientQuestions = ordered.map(q => {
    if (q.type === 'mcq' && q.options.length > 1 && randomize) {
      const idxMap = seededShuffle(q.options.map((_, i) => i), `${seedStr}_${q.id}`);
      optionMaps[q.id] = idxMap;
      return { ...q, options: idxMap.map(origIdx => q.options[origIdx]) };
    }
    return q;
  });
  return {
    clientQuestions,
    questionOrder: clientQuestions.map(q => q.id),
    optionMaps
  };
}

export function gradeObjectiveAttempt({
  questions = [],
  answerKey = {},
  responses = {},
  optionMaps = {},
  rule = DEFAULT_SCORING_RULES.student,
  currentStreak = 1
}) {
  let score = 0;
  let maxScore = 0;
  let objectiveCount = 0;
  let correctCount = 0;
  let pendingManualCount = 0;
  const topicStats = {};
  const itemResults = [];

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const qId = q.id || `q_${i}`;
    const key = answerKey[qId] || {};
    const pts = Number(key.points ?? q.points) || 10;
    const type = q.type || 'mcq';
    const topic = q.topic || 'General';
    maxScore += pts;

    if (!topicStats[topic]) topicStats[topic] = { topic, total: 0, correct: 0 };
    const clientResp = responses[qId];

    if (type === 'written' || type === 'practical') {
      pendingManualCount++;
      itemResults.push({ qId, type, pendingReview: true, earned: 0, maxPoints: pts });
      continue;
    }

    objectiveCount++;
    topicStats[topic].total++;
    let isCorrect = false;

    if (type === 'multiple_answer') {
      const expected = Array.isArray(key.correctIndices) ? [...key.correctIndices].map(Number).sort((a, b) => a - b) : [];
      const map = optionMaps[qId];
      const submittedRaw = Array.isArray(clientResp) ? clientResp.map(Number) : [];
      const submittedOrig = map ? submittedRaw.map(ci => map[ci]) : submittedRaw;
      const cleanSub = [...new Set(submittedOrig)].sort((a, b) => a - b);
      isCorrect = expected.length > 0 &&
        expected.length === cleanSub.length &&
        expected.every((v, idx) => v === cleanSub[idx]);
    } else if (type === 'true_false') {
      const expectedIdx = key.answer === 'true' || key.correctIndex === 0 ? 0 : 1;
      isCorrect = Number(clientResp) === expectedIdx;
    } else {
      const map = optionMaps[qId];
      const origChoice = map && clientResp !== undefined && clientResp !== null ? map[Number(clientResp)] : Number(clientResp);
      isCorrect = Number.isInteger(origChoice) && origChoice === Number(key.correctIndex);
    }

    if (isCorrect) {
      correctCount++;
      score += pts;
      topicStats[topic].correct++;
    }

    itemResults.push({
      qId,
      type,
      correct: isCorrect,
      earned: isCorrect ? pts : 0,
      maxPoints: pts,
      explanation: key.explanation || ''
    });
  }

  const accuracyPct = objectiveCount > 0 ? Math.round((correctCount / objectiveCount) * 100) : 0;
  const streakBonus = Math.min(rule.maxStreakBonus || 50, Math.max(0, (currentStreak || 1) - 1) * (rule.streakBonusPerDay || 5));
  const accuracyBonus = objectiveCount > 0 && accuracyPct === 100 ? (rule.perfectAccuracyBonus || 25) : 0;
  const xpEarned = (correctCount * (rule.baseXpPerCorrect || 15)) + (correctCount > 0 ? streakBonus : 0) + accuracyBonus;

  const weakTopics = Object.values(topicStats)
    .filter(t => t.total > 0 && (t.correct / t.total) < 0.7)
    .map(t => ({ topic: t.topic, accuracyPct: Math.round((t.correct / t.total) * 100) }));

  return {
    score,
    maxScore,
    accuracyPct,
    xpEarned,
    objectiveCount,
    correctCount,
    pendingManualCount,
    weakTopics,
    itemResults
  };
}

export function detectAttemptAnomalies({ objectiveCount = 0, timeSpentMs = 0, durationSec = 0, accuracyPct = 0, recentAttemptsLastHour = 0 }) {
  const flags = [];
  if (objectiveCount >= 3 && timeSpentMs > 0 && timeSpentMs < objectiveCount * 1200 && accuracyPct >= 80) {
    flags.push('IMPLAUSIBLY_FAST_HIGH_SCORE');
  }
  if (durationSec > 0 && timeSpentMs > (durationSec * 1000) + 20000) {
    flags.push('EXPIRED_TIMER_WINDOW');
  }
  if (recentAttemptsLastHour > 15) {
    flags.push('HIGH_SUBMISSION_VELOCITY');
  }
  return flags;
}

export function rankCompetitionEntries(entries = []) {
  const sorted = [...entries].sort((a, b) => {
    if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
    if ((b.accuracyPct || 0) !== (a.accuracyPct || 0)) return (b.accuracyPct || 0) - (a.accuracyPct || 0);
    const aTime = a.timeSpentMs ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.timeSpentMs ?? Number.MAX_SAFE_INTEGER;
    if (aTime !== bTime) return aTime - bTime;
    const aSub = a.submittedAtMs ?? Number.MAX_SAFE_INTEGER;
    const bSub = b.submittedAtMs ?? Number.MAX_SAFE_INTEGER;
    if (aSub !== bSub) return aSub - bSub;
    return String(a.uid || '').localeCompare(String(b.uid || ''));
  });
  return sorted.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
    medal: idx === 0 ? 'gold' : idx === 1 ? 'silver' : idx === 2 ? 'bronze' : null
  }));
}

export function getPeriodKeys(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const daily = toUtcDayKey(d);
  const monthly = daily.slice(0, 7);
  const tmp = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  const weekly = `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
  return { daily, weekly, monthly, alltime: 'alltime' };
}

export async function getActiveRule(fsClient, ruleId = 'default') {
  const doc = await fsClient.getDoc(`scoringRules/${ruleId}`);
  if (doc) return { ...DEFAULT_SCORING_RULES, ...doc };
  return DEFAULT_SCORING_RULES;
}
