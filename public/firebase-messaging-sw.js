importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDiKOEdhablthOeRg750VRqxNPx39WxJX4",
  authDomain: "gen-lang-client-0930307507.firebaseapp.com",
  projectId: "gen-lang-client-0930307507",
  storageBucket: "gen-lang-client-0930307507.firebasestorage.app",
  messagingSenderId: "865815902087",
  appId: "1:865815902087:web:414c03c2f0866117684522",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || payload?.data?.title || "AREA 21";
  const body =
    payload?.notification?.body ||
    payload?.data?.body ||
    "உங்கள் ஆர்டர் நிலவரம் புதுப்பிக்கப்பட்டது.";

  const targetUrl = payload?.data?.url || "/";

  self.registration.showNotification(title, {
    body,
    icon: "/assets/logo-CJuGubQw.png",
    badge: "/assets/favicon-C8zI8t6G.ico",
    data: { url: targetUrl },
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification?.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
      return undefined;
    })
  );
});

