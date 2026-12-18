/* ════════════════════════════════════════════════════════════════════
   DOORSKILL — NOTIFICATION SERVICE (in-app + FCM push)
   - In-app notifications stored in Firestore subcollection: notifications/{uid}/items
   - FCM tokens stored in: fcmTokens/{uid}_web
   - Push delivery goes through the trusted Cloudflare Worker backend (/api/sendNotification),
     NEVER directly from frontend with server keys.
   ════════════════════════════════════════════════════════════════════ */

import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, query, where, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db, auth, callFn } from "./firebase-client.js";

/* ═══ IN-APP NOTIFICATIONS ═══ */

/** Fetch a user's notifications, newest first. */
export async function fetchNotifications(uid) {
  try {
    const snap = await getDocs(collection(db, 'notifications', uid, 'items'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const va = a.createdAt?.seconds || (a.createdAt ? new Date(a.createdAt).getTime() / 1000 : 0);
        const vb = b.createdAt?.seconds || (b.createdAt ? new Date(b.createdAt).getTime() / 1000 : 0);
        return vb - va;
      });
  } catch {
    return [];
  }
}

/** Mark notifications as read. */
export async function markAllNotificationsRead(uid, items = []) {
  await Promise.all(
    items.filter(n => !n.read).map(n =>
      updateDoc(doc(db, 'notifications', uid, 'items', n.id), { read: true }).catch(() => {})
    )
  );
}

/** Create a single in-app notification for a user. (Admin/backend only path.) */
export async function createInAppNotification(uid, { type, title, body, data = {} } = {}) {
  if (!uid || !title) throw new Error('uid and title are required.');
  const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  await setDoc(doc(db, 'notifications', uid, 'items', id), {
    uid,
    type: type || 'announcement',
    title,
    body: body || '',
    read: false,
    createdAt: serverTimestamp(),
    data
  });
  return id;
}

/** Count unread notifications for a user. */
export async function countUnreadNotifications(uid) {
  try {
    const snap = await getDocs(query(collection(db, 'notifications', uid, 'items'), where('read', '==', false)));
    return snap.size;
  } catch {
    return 0;
  }
}

/* ═══ FCM TOKEN MANAGEMENT ═══ */

/** Persist the FCM registration token against the authenticated UID. */
export async function saveFcmToken(uid, token) {
  if (!uid || !token) return false;
  try {
    const ref = doc(db, 'fcmTokens', `${uid}_web`);
    await setDoc(ref, {
      uid,
      token,
      platform: 'web',
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp()
    }, { merge: true });
    return true;
  } catch (e) {
    console.warn('[DoorSkill] saveFcmToken failed:', e.code || e.message);
    return false;
  }
}

/** Remove the stored FCM token (user disabled push). */
export async function removeFcmToken(uid) {
  if (!uid) return;
  try {
    await deleteDoc(doc(db, 'fcmTokens', `${uid}_web`));
  } catch (e) {
    console.warn('[DoorSkill] removeFcmToken failed:', e.code || e.message);
  }
}

/** Get the stored FCM token for a uid. */
export async function getFcmToken(uid) {
  if (!uid) return null;
  try {
    const snap = await getDoc(doc(db, 'fcmTokens', `${uid}_web`));
    return snap.exists() ? snap.data().token : null;
  } catch {
    return null;
  }
}

/* ═══ SEND NOTIFICATION (in-app + optional FCM push via backend) ═══ */

/**
 * Send a notification to a user: writes an in-app notification AND attempts
 * FCM delivery through the secure Cloudflare Worker backend.
 *
 * @param {string} targetUid - recipient UID
 * @param {object} payload - {type, title, body, data, sendPush}
 * @returns {object} { inAppSaved: bool, fcmSent: bool, fcmToken: bool, error?: string }
 */
export async function sendNotification(targetUid, { type = 'announcement', title, body, data = {}, sendPush = true } = {}) {
  if (!targetUid || !title) {
    return { inAppSaved: false, fcmSent: false, fcmToken: false, error: 'Missing targetUid or title.' };
  }

  let inAppSaved = false;
  let fcmSent = false;
  let fcmToken = false;
  let error = null;

  // 1. Always write the in-app notification (works without backend).
  try {
    await createInAppNotification(targetUid, { type, title, body, data });
    inAppSaved = true;
  } catch (e) {
    error = e.message;
  }

  // 2. Attempt FCM push via the secure backend worker (not from frontend with keys).
  if (sendPush) {
    try {
      const hasWorker = typeof DS_WORKER_URL !== 'undefined' && DS_WORKER_URL &&
        !DS_WORKER_URL.includes('YOUR_CLOUDFLARE_SUBDOMAIN');
      if (hasWorker) {
        // Verify a token exists before calling backend.
        const existingToken = await getFcmToken(targetUid);
        fcmToken = Boolean(existingToken);
        if (existingToken) {
          const result = await callFn('sendNotification', {
            targetUid,
            type,
            title,
            body,
            data
          });
          fcmSent = Boolean(result && result.fcmSent);
        }
      } else {
        // Worker not configured — in-app only.
        console.log('[DoorSkill] Cloudflare Worker not configured; FCM push skipped.');
      }
    } catch (e) {
      // Non-fatal: in-app notification already saved.
      console.warn('[DoorSkill] FCM push via backend failed:', e.code || e.message);
      error = error || (e.code || e.message);
    }
  }

  return { inAppSaved, fcmSent, fcmToken, error };
}

/** Broadcast a notification to multiple users. */
export async function sendBroadcastNotification(uids, { type = 'announcement', title, body, data = {}, sendPush = true } = {}) {
  const results = await Promise.allSettled(
    uids.map(uid => sendNotification(uid, { type, title, body, data, sendPush }))
  );
  return results.map((r, i) => ({
    uid: uids[i],
    inAppSaved: r.status === 'fulfilled' && r.value.inAppSaved,
    fcmSent: r.status === 'fulfilled' && r.value.fcmSent,
    error: r.status === 'rejected' ? (r.reason && r.reason.message) : null
  }));
}
