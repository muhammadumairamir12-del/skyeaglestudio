import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const cfg = typeof DS_FIREBASE_CONFIG !== 'undefined' ? DS_FIREBASE_CONFIG : null;
if (!cfg) {
  throw new Error('Firebase config missing. Load assets/firebase-config.js before using Firebase services.');
}

export const app = getApps().length ? getApp() : initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app);

function getWorkerBaseUrl() {
  if (typeof DS_WORKER_URL !== 'undefined' && DS_WORKER_URL && !DS_WORKER_URL.includes('YOUR_CLOUDFLARE_SUBDOMAIN')) {
    return DS_WORKER_URL.replace(/\/+$/, '');
  }
  return '';
}

/**
 * Call a trusted DoorSkill backend endpoint (/api/<name> on Vercel or DS_WORKER_URL) with Firebase ID Token.
 */
export async function callFn(name, data = {}) {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in first.');
  }
  const baseUrl = getWorkerBaseUrl();
  const idToken = await user.getIdToken();
  const res = await fetch(`${baseUrl}/api/${name}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`
    },
    body: JSON.stringify(data || {})
  });
  let payload = {};
  try { payload = await res.json(); } catch {}
  if (!res.ok) {
    const msg = payload?.error?.message || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.code = payload?.error?.code || 'worker-error';
    throw err;
  }
  return payload.result;
}
