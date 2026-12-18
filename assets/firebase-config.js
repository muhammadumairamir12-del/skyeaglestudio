/* ═══════════════════════════════════════════════════════════════════
   DOORSKILL — CENTRALIZED FIREBASE WEB CONFIG
   This file is the single source of truth for the public Firebase web
   config used by the frontend. It is a classic script so both classic
   pages and ES modules can read the global `DS_FIREBASE_CONFIG`.

   To point a deployment at another Firebase project, set
   `window.__DS_FIREBASE_CONFIG__` before this file runs, or add meta tags:
     <meta name="BJv5j1G9lm9vqtxE4YJi-6tQdfbhLMm3sFku0IiQbbW5ZvFOqeoS9Gy5s_iqeFzLa7YKhF4JhkmgWDFsYg5Q_jg" content="...">
     <meta name="firebase-auth-domain" content="...">
     <meta name="firebase-project-id" content="...">
     <meta name="firebase-storage-bucket" content="...">
     <meta name="firebase-messaging-sender-id" content="...">
     <meta name="firebase-app-id" content="...">

   SECURITY: Never place Admin SDK credentials or service account keys
   in this file. Web API keys are public identifiers, not secrets.
   ═══════════════════════════════════════════════════════════════════ */
(function (root) {
  var DEFAULTS = {
    apiKey: "AIzaSyDLPAfokHz2ZHdRh8ppAEsdWHCkeloI1g0",
    authDomain: "doorskill-beff1.firebaseapp.com",
    databaseURL: "https://doorskill-beff1-default-rtdb.firebaseio.com",
    projectId: "doorskill-beff1",
    storageBucket: "doorskill-beff1.firebasestorage.app",
    messagingSenderId: "620272735898",
    appId: "1:620272735898:web:b35d24737ef79c01a67123",
    measurementId: "G-BNMTE2V0B2",
    // VAPID public key from Firebase Console → Cloud Messaging → Web Push certificates.
    vapidKey: "BJv5j1G9lm9vqtxE4YJi-6tQdfbhLMm3sFku0IiQbbW5ZvFOqeoS9Gy5s_iqeFzLa7YKhF4JhkmgWDFsYg5Q_jg"
  };

  var overrides = {};
  if (root.__DS_FIREBASE_CONFIG__ && typeof root.__DS_FIREBASE_CONFIG__ === "object") {
    overrides = root.__DS_FIREBASE_CONFIG__;
  }

  // Optional <meta> overrides, useful for different hosting environments.
  var doc = root.document;
  if (doc && doc.querySelector) {
    var metaMap = {
      apiKey: "firebase-api-key",
      authDomain: "firebase-auth-domain",
      projectId: "firebase-project-id",
      storageBucket: "firebase-storage-bucket",
      messagingSenderId: "firebase-messaging-sender-id",
      appId: "firebase-app-id",
      measurementId: "firebase-measurement-id"
    };
    Object.keys(metaMap).forEach(function (key) {
      var meta = doc.querySelector('meta[name="' + metaMap[key] + '"]');
      if (meta && meta.getAttribute("content")) overrides[key] = meta.getAttribute("content");
    });

    // Optional VAPID public key override via <meta name="firebase-vapid-key" content="...">.
    var vapidMeta = doc.querySelector('meta[name="firebase-vapid-key"]');
    if (vapidMeta && vapidMeta.getAttribute("content")) {
      overrides.vapidKey = vapidMeta.getAttribute("content");
    }
  }

  root.DS_FIREBASE_CONFIG = Object.assign({}, DEFAULTS, overrides);
  // Expose VAPID public key globally for the FCM service module.
  root.DS_VAPID_PUBLIC_KEY = overrides.vapidKey || DEFAULTS.vapidKey || null;
})(typeof window !== "undefined" ? window : globalThis);
