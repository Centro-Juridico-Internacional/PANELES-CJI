import { doc, getDoc } from 'firebase/firestore';

import { getFirestoreInstance } from '@lib/infrastructure/firebase/firestore';

export async function isUserInPanelAllowlist(
  panelSlug: string,
  email: string,
): Promise<boolean> {
  const normalizedEmail = email.toLowerCase();
  const db = getFirestoreInstance();
  const ref = doc(db, 'accessControl', panelSlug, 'emails', normalizedEmail);
  const snap = await getDoc(ref);
  return snap.exists();
}
