import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, callFn } from "./firebase-client.js";

export async function fetchPerformanceHistory(uid, audience = null) {
  try {
    const snap = await getDocs(query(collection(db, 'testAttempts'), where('studentId', '==', uid)));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(a => !audience || !a.audience || a.audience === audience)
      .sort((a, b) => (b.submittedAt?.seconds || 0) - (a.submittedAt?.seconds || 0));
  } catch {
    return [];
  }
}

export async function submitVerifiedFeedback({ courseId, rating, comment }) {
  return await callFn('submitVerifiedFeedback', { courseId, rating, comment });
}

export async function fetchTeacherFeedback(teacherId) {
  try {
    const snap = await getDocs(query(collection(db, 'teacherEvaluations'), where('teacherId', '==', teacherId)));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  } catch {
    return [];
  }
}
