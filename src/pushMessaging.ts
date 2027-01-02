import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getMessaging, getToken, isSupported } from "firebase/messaging";
import { db } from "../firebase";

export type PushLang = "en" | "ta" | "si";

const SW_PATH = "/firebase-messaging-sw.js";

export async function registerOrderPushToken(params: {
  orderId: string;
  lang: PushLang;
  vapidKey: string;
}): Promise<string | null> {
  const { orderId, lang, vapidKey } = params;
  const orderRef = doc(db, "orders", orderId);

  await setDoc(
    orderRef,
    {
      lang,
      pushUpdatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  if (typeof window === "undefined" || typeof Notification === "undefined") {
    return null;
  }

  const supported = await isSupported().catch(() => false);
  if (!supported) return null;

  let permission = Notification.permission;
  if (permission === "default") {
    permission = await Notification.requestPermission();
  }
  if (permission !== "granted") return null;

  const swReg = await navigator.serviceWorker.register(SW_PATH);
  const messaging = getMessaging();
  const token = await getToken(messaging, {
    vapidKey,
    serviceWorkerRegistration: swReg,
  });

  if (token) {
    await setDoc(
      orderRef,
      {
        fcmToken: token,
        lang,
        pushUpdatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }

  return token || null;
}
