/* ═══════════════════════════════════════════════════════════════════
   DOORSKILL — AUTHENTICATION SERVICE
   Email/password + Google sign-in, session handling and user profiles.
   ═══════════════════════════════════════════════════════════════════ */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const cfg = typeof window !== "undefined" ? window.DS_FIREBASE_CONFIG : null;
if (!cfg) {
  throw new Error("Firebase config missing. Load assets/firebase-config.js before app modules.");
}

export const app = getApps().length ? getApp() : initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

setPersistence(auth, browserLocalPersistence).catch(() => {});

import {
  clearSession,
  friendlyAuthError,
  isValidEmail,
  checkPassword,
  getSafeRedirect,
  basePath,
  dashboardPath,
  finalizeAuthWithDeps,
  suggestStrongPassword,
  parseDeviceLabel,
  getLoginRateState,
  recordLoginFailure,
  clearLoginFailures
} from "./auth-core.js";

export {
  clearSession,
  friendlyAuthError,
  isValidEmail,
  checkPassword,
  getSafeRedirect,
  dashboardPath,
  suggestStrongPassword,
  parseDeviceLabel,
  getLoginRateState,
  recordLoginFailure,
  clearLoginFailures
};

async function fetchSessionInfo() {
  const fallbackUa = typeof navigator !== "undefined" ? navigator.userAgent : "";
  try {
    const res = await fetch("/api/session-info", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return {
        ip: String(data.ip || "unknown").slice(0, 64),
        device: parseDeviceLabel(data.userAgent || fallbackUa),
        timestamp: data.timestamp || new Date().toISOString()
      };
    }
  } catch {}
  return {
    ip: "unknown",
    device: parseDeviceLabel(fallbackUa),
    timestamp: new Date().toISOString()
  };
}

/* ── User profile ────────────────────────────────────────────────── */
export async function ensureUserProfile(user, extra = {}) {
  if (!user) throw new Error("No authenticated user.");
  const email = user.email || "";
  const fallbackName =
    (extra.fullName && String(extra.fullName).trim()) ||
    user.displayName ||
    (email ? email.split("@")[0] : "DoorSkill Learner");
  const fallbackPhoto = user.photoURL || "";

  try {
    const sessInfo = await fetchSessionInfo();
    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);
    const fullName =
      (extra.fullName && String(extra.fullName).trim()) ||
      snap.data()?.fullName ||
      fallbackName;
    const photoURL = user.photoURL || snap.data()?.photoURL || "";

    if (!snap.exists()) {
      const profile = {
        uid: user.uid,
        fullName,
        email,
        photoURL,
        role: "student",
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        lastLoginIp: sessInfo.ip,
        lastDevice: sessInfo.device,
        devices: [{ device: sessInfo.device, ip: sessInfo.ip, lastSeen: sessInfo.timestamp }],
        accountStatus: "active"
      };
      await setDoc(userRef, profile);
      return { ...profile, fullName, email, photoURL };
    }

    const existing = snap.data() || {};
    const prevDevices = Array.isArray(existing.devices) ? existing.devices : [];
    const nextDevices = [
      { device: sessInfo.device, ip: sessInfo.ip, lastSeen: sessInfo.timestamp },
      ...prevDevices.filter(d => d && (d.device !== sessInfo.device || d.ip !== sessInfo.ip))
    ].slice(0, 5);

    const updates = {};
    if (!existing.uid) updates.uid = user.uid;
    if (!existing.role) updates.role = "student";
    if (!existing.fullName && fullName) updates.fullName = fullName;
    if (!existing.email && email) updates.email = email;
    if (!existing.photoURL && photoURL) updates.photoURL = photoURL;
    if (!existing.accountStatus) updates.accountStatus = "active";
    updates.lastLoginAt = serverTimestamp();
    updates.lastLoginIp = sessInfo.ip;
    updates.lastDevice = sessInfo.device;
    updates.devices = nextDevices;
    await updateDoc(userRef, updates);

    return { ...existing, ...updates, fullName: existing.fullName || fullName, email: existing.email || email };
  } catch (err) {
    console.warn("ensureUserProfile fallback:", err?.code || err?.message || err);
    return {
      uid: user.uid,
      fullName: fallbackName,
      email,
      photoURL: fallbackPhoto,
      role: "student",
      accountStatus: "active"
    };
  }
}

async function readRole(user) {
  let userData = {};
  let isAdmin = false;
  let teacherStatus = null;

  try {
    const userSnap = await getDoc(doc(db, "users", user.uid));
    if (userSnap.exists()) userData = userSnap.data();
  } catch {}

  try {
    const adminSnap = await getDoc(doc(db, "admins", user.uid));
    isAdmin = adminSnap.exists();
  } catch {}

  try {
    const teacherSnap = await getDoc(doc(db, "teachers", user.uid));
    if (teacherSnap.exists()) teacherStatus = teacherSnap.data().status || "pending";
  } catch {}

  let role = "student";
  if (isAdmin || userData.role === "admin") role = "admin";
  else if (teacherStatus) role = "teacher";

  return { role, teacherStatus, userData };
}

/* The existing dashboards read this document for XP, badges and enrollments.
   Create it once for new students without touching existing records. */
async function ensureStudentRecord(user, profile) {
  try {
    const ref = doc(db, "students", user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) return;
    await setDoc(ref, {
      uid: user.uid,
      fullName: profile.fullName || user.displayName || "",
      email: user.email || profile.email || "",
      photoURL: user.photoURL || profile.photoURL || "",
      role: "student",
      totalPoints: 0,
      xp: 0,
      level: 1,
      enrolledSkills: [],
      badges: [],
      bio: "",
      createdAt: serverTimestamp()
    });
  } catch {}
}

/**
 * Loads/creates the profile, applies the session, and returns the
 * destination to navigate to.
 */
export async function finalizeAuth(user, extra = {}) {
  return finalizeAuthWithDeps(user, extra, {
    ensureUserProfile,
    readRole,
    ensureStudentRecord,
    signOutFn: () => signOut(auth),
    storage: typeof localStorage !== "undefined" ? localStorage : null,
    loc: typeof window !== "undefined" ? window.location : null
  });
}

/* ── Sign-in methods ─────────────────────────────────────────────── */
export async function signInWithEmail(email, password) {
  await setPersistence(auth, browserLocalPersistence).catch(() => {});
  const cred = await signInWithEmailAndPassword(auth, String(email).trim(), password);
  return finalizeAuth(cred.user);
}

export async function registerWithEmail(fullName, email, password) {
  const cred = await createUserWithEmailAndPassword(auth, String(email).trim(), password);
  try {
    await updateProfile(cred.user, { displayName: String(fullName).trim() });
  } catch {}
  try {
    await sendEmailVerification(cred.user);
  } catch {}
  return finalizeAuth(cred.user, { fullName });
}

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return finalizeAuth(result.user);
  } catch (error) {
    if (error && (error.code === "auth/popup-blocked" || error.code === "auth/operation-not-supported-in-this-environment")) {
      await signInWithRedirect(auth, googleProvider);
      return { redirecting: true };
    }
    throw error;
  }
}

export async function handleGoogleRedirect() {
  const result = await getRedirectResult(auth);
  if (result && result.user) return finalizeAuth(result.user);
  return null;
}

export async function sendResetEmail(email) {
  await sendPasswordResetEmail(auth, String(email).trim());
}

export async function signOutUser() {
  clearSession();
  await signOut(auth);
}

/**
 * Resolve the current session once. Returns the signed-in user or null.
 */
export function getCurrentUser() {
  return new Promise(resolve => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      unsubscribe();
      resolve(user);
    });
  });
}

/**
 * Redirect already-authenticated visitors away from auth pages.
 * Returns true when a redirect was started.
 */
export async function redirectIfSignedIn() {
  const user = await getCurrentUser();
  if (!user) return false;
  try {
    const { target } = await finalizeAuth(user);
    window.location.replace(target);
    return true;
  } catch (error) {
    if (error.code === "doorskill/account-banned") {
      window.location.replace(basePath() + "auth/login.html?error=banned");
      return true;
    }
    return false;
  }
}
