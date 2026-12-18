import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-client.js";

export const DEFAULT_RULES = {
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

export const BADGE_CATALOG = {
  first_enroll: { icon: '📚', name: 'First Step', desc: 'Enrolled in your first skill' },
  test_pass:    { icon: '✅', name: 'Test Passer', desc: 'Scored 60%+ on a timed test' },
  perfect_score:{ icon: '💯', name: 'Perfectionist', desc: 'Scored 100% accuracy on an assessment' },
  streak_7:     { icon: '🔥', name: '7-Day Streak', desc: 'Practiced 7 consecutive UTC days' },
  xp_500:       { icon: '⚡', name: 'Rising Scholar', desc: 'Earned 500+ XP' },
  complete:     { icon: '🏅', name: 'Course Graduate', desc: 'Completed a full course' },
  medal_gold:   { icon: '🥇', name: 'Gold Medalist', desc: 'Ranked #1 in an official competition' },
  medal_silver: { icon: '🥈', name: 'Silver Medalist', desc: 'Ranked #2 in an official competition' },
  medal_bronze: { icon: '🥉', name: 'Bronze Medalist', desc: 'Ranked #3 in an official competition' }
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

export function getPeriodKeys(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const daily = d.toISOString().slice(0, 10);
  const monthly = daily.slice(0, 7);
  const tmp = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  const weekly = `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
  return { daily, weekly, monthly, alltime: 'alltime' };
}

export async function fetchScoringRules() {
  try {
    const snap = await getDoc(doc(db, 'scoringRules', 'default'));
    if (snap.exists()) return { ...DEFAULT_RULES, ...snap.data() };
  } catch {}
  return DEFAULT_RULES;
}
