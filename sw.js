/* ════════════════════════════════════════════════════════════════════
   DOORSKILL — FIREBASE CLOUD MESSAGING SERVICE WORKER
   Handles background push notifications received via FCM.
   ════════════════════════════════════════════════════════════════════ */

// Compat SDK works inside service workers.
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDLPAfokHz2ZHdRh8ppAEsdWHCkeloI1g0",
  authDomain: "doorskill-beff1.firebaseapp.com",
  databaseURL: "https://doorskill-beff1-default-rtdb.firebaseio.com",
  projectId: "doorskill-beff1",
  storageBucket: "doorskill-beff1.firebasestorage.app",
  messagingSenderId: "620272735898",
  appId: "1:620272735898:web:b35d24737ef79c01a67123",
  measurementId: "G-BNMTE2V0B2"
});

const messaging = firebase.messaging();

/* ══ BACKGROUND MESSAGE ══
   Fires when a push arrives while the app is in the background/closed. */
messaging.onBackgroundMessage((payload) => {
  console.log('[DoorSkill SW] Background message received:', payload);

  const notification = payload.notification || {};
  const data = payload.data || {};

  const options = {
    body: notification.body || '',
    icon: '/assets/logo.png',
    vibrate: [100, 50, 100],
    tag: data.tag || 'doorskill',
    renotify: data.renotify !== false,
    data: {
      url: data.url || '/',
      title: notification.title || 'DoorSkill',
      body: notification.body || '',
      type: data.type || 'announcement',
      courseId: data.courseId || null,
      lessonId: data.lessonId || null,
      dateOfArrival: Date.now(),
      primaryKey: String(Date.now())
    }
  };

  self.registration.showNotification(notification.title || 'DoorSkill', options);
});

/* ══ NOTIFICATION CLICK ══
   Opens the relevant DoorSkill page when a notification is clicked. */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const notifData = event.notification.data || {};
  const targetUrl = notifData.url || '/';

  // Resolve relative URLs against the current origin.
  let resolvedUrl = targetUrl;
  if (resolvedUrl && !resolvedUrl.startsWith('http://') && !resolvedUrl.startsWith('https://')) {
    resolvedUrl = new URL(targetUrl, self.location.origin).href;
  }

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If a DoorSkill tab is already open, navigate/focus it.
      for (const client of clientList) {
        try {
          const clientUrl = new URL(client.url);
          const targetUrlObj = new URL(resolvedUrl);
          if (clientUrl.origin === targetUrlObj.origin) {
            return client.focus().then(() => {
              if ('navigate' in client) {
                return client.navigate(resolvedUrl);
              }
              return client;
            });
          }
        } catch (e) {
          // ignore malformed client URLs
        }
      }
      // Otherwise open a new window.
      return clients.openWindow(resolvedUrl);
    })
  );
});

/* ══ PUSH EVENT (fallback for raw Web Push) ══ */
self.addEventListener('push', (event) => {
  if (!event.data) return;
  try {
    const data = event.data.json();
    const options = {
      body: data.body || '',
      icon: '/assets/logo.png',
      vibrate: [100, 50, 100],
      data: {
        url: data.url || '/',
        title: data.title || 'DoorSkill',
        dateOfArrival: Date.now()
      }
    };
    event.waitUntil(self.registration.showNotification(data.title || 'DoorSkill', options));
  } catch (e) {
    console.warn('[DoorSkill SW] push event parse error:', e);
  }
});
