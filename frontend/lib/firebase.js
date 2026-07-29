import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/**
 * Firebase JS SDK（クライアント側）の設定。
 * 値は frontend/.env.local に入れる（.env.local.example をコピーして使う）。
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const requiredConfigKeys = [
  "apiKey",
  "authDomain",
  "projectId",
  "appId",
];

const missingConfigKeys = requiredConfigKeys.filter(
  (key) => !firebaseConfig[key],
);

/** 環境変数が未設定でもアプリが動くようにするためのフラグ。 */
export const isFirebaseConfigured = missingConfigKeys.length === 0;

if (!isFirebaseConfigured && process.env.NODE_ENV !== "production") {
  console.warn(
    "Firebase is not fully configured. Missing env keys:",
    missingConfigKeys.join(", "),
  );
}

/**
 * Firebase App を返す（未設定なら null）。
 * getApps() のガードで HMR 時の二重初期化を防ぐ。
 */
export function getFirebaseApp() {
  if (!isFirebaseConfigured) {
    return null;
  }
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

/** Firebase Authentication のインスタンス（未設定なら null）。 */
export function getFirebaseAuth() {
  const app = getFirebaseApp();
  return app ? getAuth(app) : null;
}

/** Cloud Firestore のインスタンス（未設定なら null）。 */
export function getFirebaseDb() {
  const app = getFirebaseApp();
  return app ? getFirestore(app) : null;
}
