import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, callFn } from "./firebase-client.js";
import { getPeriodKeys } from "./scoring-service.js";

/** List competitions with optional audience ('student'|'teacher') and cadence filters. */
export async function listCompetitions({ audience = 'all', cadence = 'all' } = {}) {
  try {
    const snap = await getDocs(collection(db, 'competitions'));
    const now = Date.now();
    return snap.docs.map(d => {
      const c = d.data();
      const startMs = c.startAt?.toMillis ? c.startAt.toMillis() : (c.startAt ? Date.parse(c.startAt) : 0);
      const endMs = c.endAt?.toMillis ? c.endAt.toMillis() : (c.endAt ? Date.parse(c.endAt) : Number.MAX_SAFE_INTEGER);
      let phase = c.status || 'active';
      if (phase !== 'published' && phase !== 'closed') {
        if (now < startMs) phase = 'upcoming';
        else if (now > endMs) phase = 'ended';
        else phase = 'active';
      }
      return { id: d.id, ...c, phase, startMs, endMs };
    }).filter(c => {
      const aOk = audience === 'all' || c.audience === audience;
      const cOk = cadence === 'all' || c.cadence === cadence;
      return aOk && cOk;
    }).sort((a, b) => (a.startMs || 0) - (b.startMs || 0));
  } catch (e) {
    console.warn('listCompetitions:', e);
    return [];
  }
}

/** Deterministic tie-break sort matching Cloud Functions engine. */
export function sortEntriesFairly(entries = []) {
  return [...entries].sort((a, b) => {
    if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
    if ((b.accuracyPct || 0) !== (a.accuracyPct || 0)) return (b.accuracyPct || 0) - (a.accuracyPct || 0);
    const aTime = a.timeSpentMs ?? Number.MAX_SAFE_INTEGER;
    const bTime = b.timeSpentMs ?? Number.MAX_SAFE_INTEGER;
    if (aTime !== bTime) return aTime - bTime;
    return String(a.uid || '').localeCompare(String(b.uid || ''));
  }).map((e, i) => ({ ...e, rank: e.rank || i + 1 }));
}

/** Fetch live rankings for an audience ('student'|'teacher'), period, and optional skillId. */
export async function fetchRankings({ audience = 'student', period = 'weekly', skillId = 'all' } = {}) {
  const keys = getPeriodKeys();
  const periodKey = keys[period] || 'alltime';
  const scopeKey = skillId === 'all'
    ? `${audience}_global_${periodKey}`
    : `${audience}_skill_${skillId.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${period === 'weekly' ? keys.weekly : 'alltime'}`;

  try {
    const snap = await getDocs(collection(db, 'rankings', scopeKey, 'entries'));
    if (!snap.empty) {
      return sortEntriesFairly(snap.docs.map(d => d.data()));
    }
  } catch (e) {
    console.warn('fetchRankings fallback:', e);
  }
  return [];
}

/** Fetch published historical results for a finished competition. */
export async function fetchCompetitionResults(compId) {
  try {
    const snap = await getDocs(collection(db, 'competitionResults', compId, 'standings'));
    return sortEntriesFairly(snap.docs.map(d => d.data()));
  } catch {
    return [];
  }
}

export async function startTimedAttempt({ testId = null, compId = null, audience = 'student' }) {
  return await callFn('startTimedAttempt', { testId, compId, audience });
}

export async function submitTimedAttempt({ sessionId, responses }) {
  return await callFn('submitTimedAttempt', { sessionId, responses });
}

export async function publishCompetitionResults(compId) {
  return await callFn('publishCompetitionResults', { compId });
}

export async function listTestsByAudience(audience = 'student') {
  try {
    const snap = await getDocs(query(collection(db, 'testQuestionBank'), where('audience', '==', audience)));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch {
    return [];
  }
}
