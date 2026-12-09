import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import type { FirebaseApp, FirebaseOptions } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";
import type { Messaging } from "firebase/messaging";
import type { FirebaseStorage } from "firebase/storage";

/**
 * Configuration Firebase Web App lue depuis les variables d'environnement publiques Next.js.
 */
export const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const REQUIRED_FIREBASE_KEYS: (keyof Pick<
  FirebaseOptions,
  "apiKey" | "authDomain" | "projectId" | "appId"
>)[] = ["apiKey", "authDomain", "projectId", "appId"];

/**
 * Vérifie que les variables Firebase essentielles sont présentes.
 */
export function isFirebaseConfigured(): boolean {
  return REQUIRED_FIREBASE_KEYS.every((key) => {
    const value = firebaseConfig[key];
    return typeof value === "string" && value.trim().length > 0;
  });
}

function assertFirebaseConfigured(): void {
  const missingKeys = REQUIRED_FIREBASE_KEYS.filter((key) => {
    const value = firebaseConfig[key];
    return typeof value !== "string" || value.trim().length === 0;
  });

  if (missingKeys.length > 0) {
    throw new Error(
      `[Firebase] Configuration incomplète. Champs manquants : ${missingKeys.join(", ")}. Vérifiez votre fichier .env.`
    );
  }
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedStorage: FirebaseStorage | null = null;
let messagingPromise: Promise<Messaging | null> | null = null;

/**
 * Retourne l'instance singleton FirebaseApp (idempotente face au Fast Refresh Next.js).
 */
export function getFirebaseApp(): FirebaseApp {
  if (cachedApp) return cachedApp;

  assertFirebaseConfigured();
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

/**
 * Retourne l'instance singleton Firebase Auth.
 */
export function getFirebaseAuth(): Auth {
  if (!cachedAuth) {
    cachedAuth = getAuth(getFirebaseApp());
  }
  return cachedAuth;
}

/**
 * Retourne l'instance singleton Cloud Firestore.
 */
export function getFirebaseDb(): Firestore {
  if (!cachedDb) {
    cachedDb = getFirestore(getFirebaseApp());
  }
  return cachedDb;
}

/**
 * Retourne l'instance singleton Firebase Storage.
 */
export function getFirebaseStorage(): FirebaseStorage {
  if (!cachedStorage) {
    cachedStorage = getStorage(getFirebaseApp());
  }
  return cachedStorage;
}

/**
 * Initialise Firebase Messaging uniquement côté navigateur si l'API est supportée.
 */
export async function getClientMessaging(): Promise<Messaging | null> {
  if (typeof window === "undefined") return null;
  if (!isFirebaseConfigured()) {
    console.warn("[FCM] Configuration Firebase manquante ; Messaging désactivé.");
    return null;
  }

  if (!messagingPromise) {
    messagingPromise = (async () => {
      try {
        const { getMessaging, isSupported } = await import("firebase/messaging");
        const supported = await isSupported();
        if (!supported) {
          console.warn("[FCM] Firebase Messaging n'est pas supporté sur ce navigateur.");
          return null;
        }
        return getMessaging(getFirebaseApp());
      } catch (err: unknown) {
        console.error("[FCM] Erreur lors de l'initialisation de Firebase Messaging :", err);
        return null;
      }
    })();
  }

  return messagingPromise;
}

// Exports directs conservés pour compatibilité, protégés contre l'absence d'env au build/SSR.
export const app: FirebaseApp | null = isFirebaseConfigured() ? getFirebaseApp() : null;
export const auth: Auth | null = app ? getAuth(app) : null;
export const db: Firestore | null = app ? getFirestore(app) : null;
export const storage: FirebaseStorage | null = app ? getStorage(app) : null;
