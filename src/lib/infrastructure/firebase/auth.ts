import {
  GoogleAuthProvider,
  browserLocalPersistence,
  getAuth,
  onAuthStateChanged as fbOnAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut as fbSignOut,
  type Auth,
  type User,
} from 'firebase/auth';

import { ALLOWED_DOMAIN, isAllowedDomainEmail } from '@lib/domain/access';
import { getFirebaseApp } from './client';

export { ALLOWED_DOMAIN };

let authInstance: Auth | undefined;

export function getAuthInstance(): Auth {
  if (authInstance) return authInstance;
  authInstance = getAuth(getFirebaseApp());
  return authInstance;
}

export function isUserAllowed(user: User | null): boolean {
  if (!user) return false;
  if (!user.emailVerified) return false;
  return isAllowedDomainEmail(user.email);
}

export async function signInWithGoogle(): Promise<User> {
  const auth = getAuthInstance();
  // browserLocalPersistence: persiste indefinidamente en IndexedDB del navegador.
  // El refresh token de Google dura ~6 meses, autorefrescable. Sesion >> 14 dias.
  await setPersistence(auth, browserLocalPersistence);

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({
    hd: ALLOWED_DOMAIN,
    prompt: 'select_account',
  });

  const result = await signInWithPopup(auth, provider);

  if (!isUserAllowed(result.user)) {
    await fbSignOut(auth);
    throw new Error(
      `Acceso restringido a cuentas verificadas @${ALLOWED_DOMAIN}.`,
    );
  }

  return result.user;
}

export function signOut(): Promise<void> {
  return fbSignOut(getAuthInstance());
}

export function onAuthStateChanged(
  callback: (user: User | null) => void,
): () => void {
  return fbOnAuthStateChanged(getAuthInstance(), callback);
}
