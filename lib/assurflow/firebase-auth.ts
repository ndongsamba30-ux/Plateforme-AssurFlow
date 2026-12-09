'use client';

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import type { User, UserCredential } from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '@/config/firbase';

export interface RegisterPayload {
  email: string;
  password: string;
  displayName?: string;
}

function getFirebaseErrorCode(error: unknown): string | null {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === 'string' ? code : null;
  }
  return null;
}

export function isPopupClosedError(error: unknown): boolean {
  const code = getFirebaseErrorCode(error);
  return code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request';
}

export function getFirebaseAuthErrorMessage(error: unknown): string {
  const code = getFirebaseErrorCode(error);
  const currentHost =
    typeof window !== 'undefined' && window.location.hostname
      ? window.location.hostname
      : 'votre domaine';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Adresse e-mail ou mot de passe incorrect.';
    case 'auth/invalid-email':
      return 'Adresse e-mail invalide.';
    case 'auth/email-already-in-use':
      return 'Un compte existe déjà avec cette adresse e-mail.';
    case 'auth/weak-password':
      return 'Le mot de passe doit contenir au moins 6 caractères.';
    case 'auth/user-disabled':
      return 'Ce compte a été désactivé. Contactez un administrateur.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives. Patientez quelques instants avant de réessayer.';
    case 'auth/network-request-failed':
      return 'Erreur réseau. Vérifiez votre connexion Internet.';
    case 'auth/popup-blocked':
      return 'La fenêtre Google a été bloquée par votre navigateur. Autorisez les popups puis réessayez.';
    case 'auth/unauthorized-domain':
      return `Ce domaine (${currentHost}) n'est pas autorisé dans Firebase Console > Authentication > Domaines autorisés.`;
    case 'auth/operation-not-allowed':
      return 'Ce mode de connexion n’est pas activé dans la console Firebase.';
    case 'auth/account-exists-with-different-credential':
      return 'Un compte existe déjà avec cette adresse e-mail via une autre méthode de connexion.';
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return "Une erreur d'authentification est survenue. Veuillez réessayer.";
  }
}

export async function loginWithEmailPassword(
  email: string,
  password: string
): Promise<UserCredential> {
  const auth = getFirebaseAuth();
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export async function registerWithEmailPassword({
  email,
  password,
  displayName,
}: RegisterPayload): Promise<UserCredential> {
  const auth = getFirebaseAuth();
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const cleanName = displayName?.trim();
  if (cleanName) {
    await updateProfile(credential.user, { displayName: cleanName });
  }
  return credential;
}

export async function loginWithGooglePopup(): Promise<UserCredential> {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export async function sendPasswordReset(email: string): Promise<void> {
  const auth = getFirebaseAuth();
  await sendPasswordResetEmail(auth, email.trim());
}

export async function logoutFromFirebase(): Promise<void> {
  if (!isFirebaseConfigured()) return;
  try {
    await signOut(getFirebaseAuth());
  } catch (error: unknown) {
    console.error('[Firebase Auth] Erreur lors de la déconnexion :', error);
  }
}

export async function persistBrowserAuthSession(user: User): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const token = await user.getIdToken();
    localStorage.setItem('token', token);
    localStorage.setItem(
      'user',
      JSON.stringify({
        uid: user.uid,
        email: user.email,
        name: user.displayName || user.email?.split('@')[0] || 'Utilisateur',
        photoURL: user.photoURL,
        role: 'USER',
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearBrowserAuthSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  } catch {
    // Ignore storage errors
  }
}
