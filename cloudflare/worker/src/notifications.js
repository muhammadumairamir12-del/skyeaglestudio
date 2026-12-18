/**
 * DoorSkill Worker — Notification sender
 * Sends FCM push via the Firebase HTTP v1 API using the service account
 * access token (never exposed to frontend). Writes an in-app Firestore
 * notification regardless of push result.
 */

import {
  getServiceAccountAccessToken
} from './firestore.js';

const FCM_V1_BASE = (env) =>
  `https://fcm.googleapis.com/v1/projects/${env.FIREBASE_PROJECT_ID || 'doorskill-beff1'}/messages:send`;

async function isAdmin(fsClient, uid) {
  try {
    const adminDoc = await fsClient.getDoc(`admins/${uid}`);
    if (adminDoc) return true;
  } catch {}
  try {
    const userDoc = await fsClient.getDoc(`users/${uid}`);
    if (userDoc && userDoc.role === 'admin') return true;
  } catch {}
  return false;
}

export async function handleSendNotification({ fsClient, uid: authUserUid, authUser, body, env }) {
  const {
    targetUid,
    type = 'announcement',
    title,
    body: msgBody,
    data = {}
  } = body || {};

  if (!targetUid || !title) {
    throw Object.assign(new Error('targetUid and title are required.'), { status: 400, code: 'bad-request' });
  }

  // Authorization: admins may notify anyone; users may only notify themselves.
  const admin = await isAdmin(fsClient, authUserUid);
  if (!admin && targetUid !== authUserUid) {
    throw Object.assign(new Error('Not authorized to send notifications to this user.'), { status: 403, code: 'unauthorized' });
  }

  // 1. Write in-app notification to Firestore (always).
  const notifId = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  await fsClient.setDoc(`notifications/${targetUid}/items/${notifId}`, {
    uid: targetUid,
    type,
    title,
    body: msgBody || '',
    read: false,
    createdAt: 'serverTimestamp',
    data
  }, { merge: true });

  // 2. Attempt FCM push delivery via HTTP v1 API.
  let fcmSent = false;
  let fcmTokenPresent = false;
  let fcmError = null;

  try {
    const tokenDoc = await fsClient.getDoc(`fcmTokens/${targetUid}_web`);
    const fcmToken = tokenDoc && tokenDoc.token;
    fcmTokenPresent = Boolean(fcmToken);

    if (fcmToken) {
      const accessToken = await getServiceAccountAccessToken(env);
      const res = await fetch(FCM_V1_BASE(env), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: {
            token: fcmToken,
            notification: {
              title,
              body: msgBody || '',
              icon: '/assets/logo.png'
            },
            data: {
              ...data,
              url: data.url || '/',
              title,
              body: msgBody || '',
              type,
              click_action: data.url || '/'
            },
            android: { priority: 'high' },
            apns: { headers: { 'apns-priority': '10' } }
          }
        })
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        fcmError = `FCM HTTP ${res.status}: ${errText.slice(0, 200)}`;
      } else {
        fcmSent = true;
      }
    }
  } catch (e) {
    fcmError = e.message || 'FCM send failed';
    console.error('[DoorSkill Worker] FCM send error:', e);
  }

  return {
    notifId,
    inAppSaved: true,
    fcmSent,
    fcmTokenPresent,
    fcmError
  };
}
