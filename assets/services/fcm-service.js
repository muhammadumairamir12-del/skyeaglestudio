/* ════════════════════════════════════════════════════════════════════
   DOORSKILL — FIREBASE CLOUD MESSAGING (FCM) PUSH NOTIFICATION SERVICE
   Secure, frontend-only token registration + in-app notification storage.
   Push DELIVERY happens through a trusted backend (Cloudflare Worker),
   NEVER directly from frontend JavaScript. No service account keys here.
   ════════════════════════════════════════════════════════════════════ */

/* ═══ VAPID PUBLIC KEY (configure manually) ═══
   1. Go to Firebase Console → Project Settings → Cloud Messaging
   2. Under "Web Push certificates", generate a key pair
   3. Copy the PUBLIC key and paste it below (or set window.DS_VAPID_PUBLIC_KEY)
   The PRIVATE key never goes in frontend code — it is managed by Firebase/
   your secure backend.
   ════════════════════════════════════════════ */
const DS_VAPID_PUBLIC_KEY_DEFAULT = 'REPLACE_WITH_YOUR_VAPID_PUBLIC_KEY';

export const DS_VAPID_PUBLIC_KEY =
  (typeof window !== 'undefined' && window.DS_VAPID_PUBLIC_KEY) ||
  DS_VAPID_PUBLIC_KEY_DEFAULT;

import {
  getMessaging,
  getToken,
  onMessage,
  isSupported
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging.js";
import { auth } from "./firebase-client.js";
import {
  doc, setDoc, getDoc, deleteDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-client.js";

/* ═══ FCM SERVICE ═══ */
export const DS_FCM = {
  messaging: null,
  supported: false,
  initialized: false,
  uid: null,

  /** Initialize Firebase Messaging once auth/config is ready. */
  async init() {
    try {
      this.supported = await isSupported();
      if (!this.supported) {
        console.log('[DoorSkill FCM] Not supported in this browser.');
        return this;
      }
      this.messaging = getMessaging(auth.app);
      this.uid = auth.currentUser ? auth.currentUser.uid : (typeof localStorage !== 'undefined' ? localStorage.getItem('ds_uid') : null);
      this.initialized = true;
      console.log('[DoorSkill FCM] Initialized.', { supported: true, uid: this.uid });
    } catch (e) {
      console.warn('[DoorSkill FCM] Init failed:', e);
    }
    return this;
  },

  /** Request notification permission from the browser. Returns {granted, status, error}. */
  async requestPermission() {
    if (!this.supported) {
      return { granted: false, status: 'unsupported', error: 'FCM not supported in this browser.' };
    }
    if (typeof Notification === 'undefined') {
      return { granted: false, status: 'unsupported', error: 'Notifications API not available.' };
    }
    try {
      const permission = await Notification.requestPermission();
      return {
        granted: permission === 'granted',
        status: permission, // 'granted' | 'denied' | 'default'
        error: permission !== 'granted' ? 'Notification permission not granted.' : null
      };
    } catch (e) {
      return { granted: false, status: 'error', error: e.message };
    }
  },

  /** Obtain the FCM registration token using the VAPID public key. */
  async getRegistrationToken() {
    if (!this.supported || !this.messaging) return null;
    try {
      const token = await getToken(this.messaging, { vapidKey: DS_VAPID_PUBLIC_KEY });
      return token || null;
    } catch (e) {
      console.warn('[DoorSkill FCM] getToken failed:', e.code || e.message);
      return null;
    }
  },

  /** Persist the FCM token against the authenticated user's UID in Firestore. */
  async saveToken(uid, token) {
    if (!uid || !token) return false;
    try {
      const ref = doc(db, 'fcmTokens', `${uid}_web`);
      await setDoc(ref, {
        uid,
        token,
        platform: 'web',
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }, { merge: true });
      console.log('[DoorSkill FCM] Token saved for uid', uid);
      return true;
    } catch (e) {
      console.warn('[DoorSkill FCM] saveToken failed:', e.code || e.message);
      return false;
    }
  },

  /** Remove the stored FCM token (user disabled notifications). */
  async removeToken(uid) {
    if (!uid) return;
    try {
      await deleteDoc(doc(db, 'fcmTokens', `${uid}_web`));
      console.log('[DoorSkill FCM] Token removed for uid', uid);
    } catch (e) {
      console.warn('[DoorSkill FCM] removeToken failed:', e.code || e.message);
    }
  },

  /** Full registration flow: permission → token → store. Returns token or null. */
  async ensureRegistered() {
    if (!this.supported || !this.messaging) return null;
    const uid = this.uid || (typeof localStorage !== 'undefined' ? localStorage.getItem('ds_uid') : null);
    if (!uid) {
      console.warn('[DoorSkill FCM] No authenticated UID; skipping registration.');
      return null;
    }

    // Re-use existing stored token if present
    try {
      const existing = await getDoc(doc(db, 'fcmTokens', `${uid}_web`));
      if (existing.exists() && existing.data().token) {
        console.log('[DoorSkill FCM] Existing token found for uid', uid);
        return existing.data().token;
      }
    } catch (e) {
      console.warn('[DoorSkill FCM] Existing-token check failed:', e.code || e.message);
    }

    const permission = await this.requestPermission();
    if (!permission.granted) {
      console.log('[DoorSkill FCM] Permission not granted:', permission.status);
      return null;
    }

    const token = await this.getRegistrationToken();
    if (token) {
      await this.saveToken(uid, token);
      return token;
    }
    return null;
  },

  /** Listen for foreground push messages. Returns an unsubscribe function. */
  onForegroundMessage(callback) {
    if (!this.supported || !this.messaging || typeof callback !== 'function') {
      return () => {};
    }
    return onMessage(this.messaging, (payload) => {
      try {
        const notification = payload.notification || {};
        const data = payload.data || {};
        callback({
          title: notification.title || 'DoorSkill',
          body: notification.body || '',
          icon: notification.icon || '/assets/logo.png',
          data: data || {},
          raw: payload
        });
      } catch (e) {
        console.warn('[DoorSkill FCM] foreground callback error:', e);
      }
    });
  },

  /** Re-register on token rotation. Call once after init. */
  async rotateToken() {
    if (!this.supported || !this.messaging) return;
    try {
      const token = await this.getRegistrationToken();
      const uid = this.uid || (typeof localStorage !== 'undefined' ? localStorage.getItem('ds_uid') : null);
      if (token && uid) await this.saveToken(uid, token);
      return token;
    } catch (e) {
      console.warn('[DoorSkill FCM] rotateToken failed:', e.code || e.message);
    }
  }
};

/** Convenience: check whether push can currently be enabled (supported + not denied). */
export function fcmCanEnable() {
  if (typeof Notification === 'undefined') return false;
  if (DS_FCM.supported === false) return false;
  return Notification.permission !== 'denied';
}
