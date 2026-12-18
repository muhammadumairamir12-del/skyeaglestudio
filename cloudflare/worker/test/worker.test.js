import test from 'node:test';
import assert from 'node:assert/strict';

import worker from '../src/index.js';
import { verifyFirebaseIdToken } from '../src/auth.js';
import { toFirestoreValue, fromFirestoreValue, IncrementSentinel, ArrayUnionSentinel } from '../src/firestore.js';
import { checkRateLimit } from '../src/security.js';
import {
  getLevelFromXP,
  computeStreakUpdate,
  buildClientQuestions,
  gradeObjectiveAttempt,
  detectAttemptAnomalies,
  rankCompetitionEntries
} from '../src/scoring.js';
import { computeTeacherPerformanceScore } from '../src/teachers.js';

/** In-memory Firestore mock matching createFirestoreClient interface for integration testing. */
function createMockFirestore(initialDocs = {}) {
  const store = new Map();
  for (const [k, v] of Object.entries(initialDocs)) {
    store.set(k, structuredClone(v));
  }

  return {
    store,
    async getDoc(docPath) {
      const val = store.get(docPath);
      if (!val) return null;
      const segs = docPath.split('/');
      return { ...structuredClone(val), _id: segs[segs.length - 1] };
    },
    async setDoc(docPath, data, { merge = false } = {}) {
      await this.commitWrites([{ type: 'set', path: docPath, data, merge }]);
    },
    async updateDoc(docPath, data) {
      await this.commitWrites([{ type: 'update', path: docPath, data }]);
    },
    async queryCollection(colPath, filters = []) {
      const prefix = `${colPath}/`;
      const out = [];
      for (const [k, v] of store.entries()) {
        if (!k.startsWith(prefix)) continue;
        const rest = k.slice(prefix.length);
        if (rest.includes('/')) continue; // direct children only
        let match = true;
        for (const f of filters) {
          const fv = v[f.field];
          if (f.op === 'GREATER_THAN_OR_EQUAL') {
            if (!(String(fv) >= String(f.value instanceof Date ? f.value.toISOString() : f.value))) match = false;
          } else {
            if (fv !== f.value) match = false;
          }
        }
        if (match) out.push({ ...structuredClone(v), _id: rest });
      }
      return out;
    },
    async commitWrites(ops = []) {
      for (const op of ops) {
        const existing = store.get(op.path);
        if (op.type === 'update' && !existing) throw new Error(`Missing doc ${op.path}`);
        const base = (op.merge || op.type === 'update') && existing ? structuredClone(existing) : {};
        for (const [k, v] of Object.entries(op.data || {})) {
          if (v instanceof IncrementSentinel) {
            base[k] = (Number(base[k]) || 0) + v.amount;
          } else if (v instanceof ArrayUnionSentinel) {
            const cur = Array.isArray(base[k]) ? [...base[k]] : [];
            for (const el of v.elements) if (!cur.includes(el)) cur.push(el);
            base[k] = cur;
          } else if (v instanceof Date) {
            base[k] = v.toISOString();
          } else if (v && v.constructor && v.constructor.name === 'ServerTimestampSentinel') {
            base[k] = new Date().toISOString();
          } else {
            base[k] = structuredClone(v);
          }
        }
        store.set(op.path, base);
      }
    }
  };
}

function b64u(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function createTestJwtTooling() {
  const kp = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify']
  );
  const pubJwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
  pubJwk.kid = 'test-key-1';
  pubJwk.alg = 'RS256';
  pubJwk.use = 'sig';

  async function signJwt(payloadOverrides = {}) {
    const now = Math.floor(Date.now() / 1000);
    const header = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid: 'test-key-1' }));
    const payload = b64u(JSON.stringify({
      aud: 'doorskill-beff1',
      iss: 'https://securetoken.google.com/doorskill-beff1',
      sub: 'user_123',
      iat: now - 10,
      exp: now + 3600,
      ...payloadOverrides
    }));
    const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', kp.privateKey, new TextEncoder().encode(`${header}.${payload}`));
    return `${header}.${payload}.${b64u(sig)}`;
  }

  return { jwks: [pubJwk], signJwt };
}

/* ── 1. ENGINE PORT UNIT TESTS ── */
test('Scoring engine: XP/level curve, streaks, randomization, grading, anomalies, tie-breaks, teacher quality', () => {
  assert.equal(getLevelFromXP(0).level, 1);
  assert.equal(getLevelFromXP(400).level, 3);

  const day1 = computeStreakUpdate(null, 0, 0, new Date('2026-12-01T10:00:00Z'));
  assert.equal(day1.currentStreak, 1);
  const day2 = computeStreakUpdate('2026-12-01', 1, 1, new Date('2026-12-02T05:00:00Z'));
  assert.equal(day2.currentStreak, 2);

  const raw = [
    { id: 'q1', type: 'mcq', topic: 'Loops', question: '2+2?', options: ['3', '4', '5', '6'], points: 10 },
    { id: 'q2', type: 'true_false', topic: 'Logic', question: 'Sky is blue?', points: 10 },
    { id: 'q3', type: 'multiple_answer', topic: 'Arrays', question: 'Even?', options: ['1', '2', '3', '4'], points: 20 }
  ];
  const { clientQuestions, optionMaps } = buildClientQuestions(raw, 'sess_123', true);
  clientQuestions.forEach(q => {
    assert.equal('correctIndex' in q, false);
    assert.equal('answer' in q, false);
  });

  const responses = {
    q1: optionMaps.q1 ? optionMaps.q1.indexOf(1) : 1,
    q2: 0,
    q3: [1, 3]
  };
  const graded = gradeObjectiveAttempt({
    questions: clientQuestions,
    answerKey: {
      q1: { correctIndex: 1, points: 10 },
      q2: { answer: 'true', points: 10 },
      q3: { correctIndices: [1, 3], points: 20 }
    },
    responses,
    optionMaps,
    currentStreak: 3
  });
  assert.equal(graded.score, 40);
  assert.equal(graded.accuracyPct, 100);

  const flags = detectAttemptAnomalies({ objectiveCount: 10, timeSpentMs: 3000, durationSec: 60, accuracyPct: 100 });
  assert.ok(flags.includes('IMPLAUSIBLY_FAST_HIGH_SCORE'));

  const ranked = rankCompetitionEntries([
    { uid: 'slow', score: 80, accuracyPct: 80, timeSpentMs: 45000 },
    { uid: 'fast', score: 80, accuracyPct: 80, timeSpentMs: 25000 },
    { uid: 'top',  score: 90, accuracyPct: 90, timeSpentMs: 50000 }
  ]);
  assert.deepEqual(ranked.map(r => r.uid), ['top', 'fast', 'slow']);

  const tScore = computeTeacherPerformanceScore({
    completionRatePct: 90, studentPassRatePct: 85, verifiedRatingAvg: 4.8,
    qualityAuditScore: 92, academyCompletionPct: 100, challengeScoreAvg: 90
  });
  assert.ok(tScore.qualityScore > 88);
});

/* ── 2. FIREBASE JWT AUTHENTICATION TESTS ── */
test('Firebase ID token verification accepts valid RS256 token and rejects expired, wrong aud/iss, tampered tokens', async () => {
  const { jwks, signJwt } = await createTestJwtTooling();
  const valid = await signJwt({ sub: 'stu_1' });
  const verified = await verifyFirebaseIdToken(valid, 'doorskill-beff1', { jwksOverride: jwks });
  assert.equal(verified.uid, 'stu_1');

  const expired = await signJwt({ exp: Math.floor(Date.now() / 1000) - 60 });
  await assert.rejects(() => verifyFirebaseIdToken(expired, 'doorskill-beff1', { jwksOverride: jwks }), /expired/);

  const wrongAud = await signJwt({ aud: 'other-project' });
  await assert.rejects(() => verifyFirebaseIdToken(wrongAud, 'doorskill-beff1', { jwksOverride: jwks }), /audience/);

  const tampered = valid.slice(0, -4) + 'AAAA';
  await assert.rejects(() => verifyFirebaseIdToken(tampered, 'doorskill-beff1', { jwksOverride: jwks }), /signature/);
});

/* ── 3. FULL WORKER API INTEGRATION TESTS ── */
test('Worker end-to-end: auth, server-side grading, duplicate prevention, separate student/teacher rankings, publishing', async () => {
  const fsMock = createMockFirestore({
    'admins/admin_1': { role: 'super_admin' },
    'users/stu_1': { role: 'student' },
    'students/stu_1': { fullName: 'Amina', xp: 0, totalPoints: 0, currentStreak: 0, badges: [] },
    'users/tea_1': { role: 'teacher' },
    'teachers/tea_1': { fullName: 'Prof. Tariq', status: 'approved', xp: 0, badges: [] },
    'users/tea_pending': { role: 'teacher' },
    'teachers/tea_pending': { fullName: 'Pending Teacher', status: 'pending' },
    'testQuestionBank/test_py': {
      title: 'Python Basics',
      skillId: 'Python',
      audience: 'student',
      durationSec: 300,
      questions: [
        { id: 'q0', type: 'mcq', topic: 'Syntax', question: 'Print keyword?', options: ['echo', 'print', 'say', 'log'], points: 10 },
        { id: 'q1', type: 'true_false', topic: 'Types', question: 'int is numeric?', points: 10 }
      ]
    },
    'testAnswerKeys/test_py': {
      answers: {
        q0: { correctIndex: 1, points: 10 },
        q1: { answer: 'true', points: 10 }
      }
    },
    'competitions/comp_stu_1': {
      title: 'Weekly Python Challenge',
      audience: 'student',
      cadence: 'weekly',
      skillId: 'Python',
      testId: 'test_py',
      durationSec: 300,
      randomizeQuestions: false,
      maxAttempts: 1,
      status: 'active',
      startAt: new Date(Date.now() - 60000).toISOString(),
      endAt: new Date(Date.now() + 3600000).toISOString()
    },
    'competitions/comp_tea_1': {
      title: 'Pedagogy Mastery Challenge',
      audience: 'teacher',
      cadence: 'weekly',
      skillId: 'Pedagogy',
      testId: 'test_py',
      durationSec: 300,
      randomizeQuestions: false,
      maxAttempts: 1,
      status: 'active',
      startAt: new Date(Date.now() - 60000).toISOString(),
      endAt: new Date(Date.now() + 3600000).toISOString()
    }
  });

  const env = { FIREBASE_PROJECT_ID: 'doorskill-beff1', ALLOWED_ORIGINS: 'http://127.0.0.1:5500' };
  const callAs = async (uid, path, body) => {
    const req = new Request(`https://worker.test${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Origin': 'http://127.0.0.1:5500' },
      body: JSON.stringify(body)
    });
    return await worker.fetch(req, env, {}, {
      authOverride: async () => ({ uid }),
      fsClientOverride: fsMock
    });
  };

  // Unapproved teacher blocked from teacher competition
  const pendingRes = await callAs('tea_pending', '/api/startTimedAttempt', { compId: 'comp_tea_1', audience: 'teacher' });
  assert.equal(pendingRes.status, 403);

  // Student blocked from teacher competition
  const crossRes = await callAs('stu_1', '/api/startTimedAttempt', { compId: 'comp_tea_1', audience: 'teacher' });
  assert.equal(crossRes.status, 403);

  // Student starts competition -> answer keys stripped
  const startRes = await callAs('stu_1', '/api/startTimedAttempt', { compId: 'comp_stu_1', audience: 'student' });
  assert.equal(startRes.status, 200);
  const { result: session } = await startRes.json();
  assert.equal(session.questions.length, 2);
  assert.equal('correctIndex' in session.questions[0], false);

  // Student submits answers -> server grades & awards XP
  const subRes = await callAs('stu_1', '/api/submitTimedAttempt', {
    sessionId: session.sessionId,
    responses: { q0: 1, q1: 0 }
  });
  assert.equal(subRes.status, 200);
  const { result: graded } = await subRes.json();
  assert.equal(graded.score, 20);
  assert.equal(graded.accuracyPct, 100);
  assert.ok(graded.xpEarned > 0);

  // Duplicate submission prevented
  const dupRes = await callAs('stu_1', '/api/submitTimedAttempt', {
    sessionId: session.sessionId,
    responses: { q0: 1, q1: 0 }
  });
  assert.equal(dupRes.status, 409);

  // Approved teacher enters teacher competition
  const tStart = await callAs('tea_1', '/api/startTimedAttempt', { compId: 'comp_tea_1', audience: 'teacher' });
  assert.equal(tStart.status, 200);
  const { result: tSession } = await tStart.json();
  const tSub = await callAs('tea_1', '/api/submitTimedAttempt', {
    sessionId: tSession.sessionId,
    responses: { q0: 1, q1: 0 }
  });
  assert.equal(tSub.status, 200);

  // Verify separate student and teacher rankings exist
  const stuRankings = await fsMock.queryCollection('rankings/student_global_alltime/entries');
  const teaRankings = await fsMock.queryCollection('rankings/teacher_global_alltime/entries');
  assert.equal(stuRankings.length, 1);
  assert.equal(stuRankings[0].uid, 'stu_1');
  assert.equal(teaRankings.length, 1);
  assert.equal(teaRankings[0].uid, 'tea_1');

  // Non-admin cannot publish competition results
  const nonAdmPub = await callAs('stu_1', '/api/publishCompetitionResults', { compId: 'comp_stu_1' });
  assert.equal(nonAdmPub.status, 403);

  // Admin publishes competition results -> gold medal awarded
  const admPub = await callAs('admin_1', '/api/publishCompetitionResults', { compId: 'comp_stu_1' });
  assert.equal(admPub.status, 200);
  const { result: pubOut } = await admPub.json();
  assert.equal(pubOut.participantCount, 1);
  const stuAfter = await fsMock.getDoc('students/stu_1');
  assert.ok(stuAfter.badges.includes('medal_gold'));
});

/* ── 4. FIRESTORE REST ENCODING & RATE LIMIT TESTS ── */
test('Firestore REST value conversion round-trips types cleanly & rate limiter enforces bounds', () => {
  const sample = { name: 'DoorSkill', count: 42, ratio: 0.75, active: true, tags: ['ai', 'web'], meta: { ok: true } };
  const encoded = toFirestoreValue(sample);
  const decoded = fromFirestoreValue(encoded);
  assert.deepEqual(decoded, sample);

  for (let i = 0; i < 3; i++) assert.equal(checkRateLimit('test_rl', 3, 60000).allowed, true);
  assert.equal(checkRateLimit('test_rl', 3, 60000).allowed, false);
});
