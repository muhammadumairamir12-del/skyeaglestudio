import { isAdminUser } from './auth.js';
import { increment, serverTimestamp } from './firestore.js';
import { getLevelFromXP } from './scoring.js';
import { recomputeTeacherInternal } from './teachers.js';

export async function handleEvaluatePracticalSubmission({ fsClient, uid, body }) {
  const { submissionId, grade, feedback = '' } = body || {};
  const numericGrade = Math.max(0, Math.min(100, Number(grade)));
  if (!submissionId || Number.isNaN(numericGrade)) {
    throw Object.assign(new Error('submissionId and valid grade (0-100) are required.'), { status: 400, code: 'invalid-argument' });
  }

  const sub = await fsClient.getDoc(`submissions/${submissionId}`);
  if (!sub) throw Object.assign(new Error('Submission not found.'), { status: 404, code: 'not-found' });

  const isAdmin = await isAdminUser(fsClient, uid);
  if (!isAdmin && sub.teacherId !== uid) {
    throw Object.assign(new Error('Only admin or assigned teacher can grade this work.'), { status: 403, code: 'permission-denied' });
  }

  const xpBonus = Math.round(numericGrade * 0.5);
  const targetCol = sub.audience === 'teacher' ? 'teachers' : 'students';
  const targetUid = sub.studentId || sub.uid;

  const ops = [
    {
      type: 'update',
      path: `submissions/${submissionId}`,
      data: {
        grade: numericGrade,
        feedback: String(feedback).slice(0, 1000),
        graded: true,
        gradedBy: uid,
        gradedAt: serverTimestamp()
      }
    }
  ];

  if (targetUid) {
    const prof = (await fsClient.getDoc(`${targetCol}/${targetUid}`)) || {};
    const nextXp = (prof.xp || 0) + xpBonus;
    ops.push({
      type: 'set',
      path: `${targetCol}/${targetUid}`,
      merge: true,
      data: {
        xp: nextXp,
        level: getLevelFromXP(nextXp).level,
        totalPoints: increment(numericGrade)
      }
    });
  }

  await fsClient.commitWrites(ops);
  return { ok: true, grade: numericGrade, xpAwarded: xpBonus };
}

export async function handleCompleteTrainingModule({ fsClient, uid, body }) {
  const { programId, moduleId } = body || {};
  if (!programId || !moduleId) {
    throw Object.assign(new Error('programId and moduleId are required.'), { status: 400, code: 'invalid-argument' });
  }

  const program = await fsClient.getDoc(`trainingPrograms/${programId}`);
  if (!program) throw Object.assign(new Error('Training program not found.'), { status: 404, code: 'not-found' });

  const totalMods = (program.modules || []).length || 1;
  const progPath = `trainingProgress/${uid}_${programId}`;
  const userProg = await fsClient.getDoc(progPath);
  const prevMods = userProg ? (userProg.completedModules || []) : [];

  if (prevMods.includes(moduleId)) {
    return { alreadyCompleted: true, progressPercent: userProg.progressPercent || 0 };
  }

  const updatedMods = [...prevMods, moduleId];
  const progressPercent = Math.min(100, Math.round((updatedMods.length / totalMods) * 100));
  const targetCol = program.audience === 'teacher' ? 'teachers' : 'students';
  const prof = (await fsClient.getDoc(`${targetCol}/${uid}`)) || {};
  const xpGain = 20;
  const nextXp = (prof.xp || 0) + xpGain;

  await fsClient.commitWrites([
    {
      type: 'set',
      path: progPath,
      merge: true,
      data: {
        uid,
        programId,
        audience: program.audience || 'student',
        completedModules: updatedMods,
        progressPercent,
        updatedAt: serverTimestamp()
      }
    },
    {
      type: 'set',
      path: `${targetCol}/${uid}`,
      merge: true,
      data: {
        xp: nextXp,
        level: getLevelFromXP(nextXp).level
      }
    }
  ]);

  if (program.audience === 'teacher') {
    await recomputeTeacherInternal(fsClient, uid).catch(() => {});
  }

  return { ok: true, progressPercent, xpAwarded: xpGain };
}
