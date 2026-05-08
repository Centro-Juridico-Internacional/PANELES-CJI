import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { isAllowedDomainEmail } from '@lib/domain/access';
import { getFirestoreInstance } from '@lib/infrastructure/firebase/firestore';

export interface AllowlistEntry {
  email: string;
  addedAt?: Date;
  addedBy?: string;
}

function panelAllowlistCollection(panelSlug: string) {
  const db = getFirestoreInstance();
  return collection(db, 'accessControl', panelSlug, 'emails');
}

function panelAllowlistDoc(panelSlug: string, email: string) {
  const db = getFirestoreInstance();
  return doc(db, 'accessControl', panelSlug, 'emails', email.toLowerCase());
}

export async function listAllowlist(
  panelSlug: string,
): Promise<AllowlistEntry[]> {
  const snap = await getDocs(panelAllowlistCollection(panelSlug));
  return snap.docs
    .map((document) => {
      const data = document.data();
      const addedAtRaw: unknown = data.addedAt;
      const addedAt =
        addedAtRaw instanceof Timestamp ? addedAtRaw.toDate() : undefined;
      const addedByRaw: unknown = data.addedBy;
      const addedBy = typeof addedByRaw === 'string' ? addedByRaw : undefined;
      return { email: document.id, addedAt, addedBy };
    })
    .sort((a, b) => a.email.localeCompare(b.email));
}

export async function addToAllowlist(
  panelSlug: string,
  email: string,
  addedBy: string,
): Promise<void> {
  if (!isAllowedDomainEmail(email)) {
    throw new Error('El email debe pertenecer al dominio autorizado.');
  }
  await setDoc(panelAllowlistDoc(panelSlug, email), {
    addedAt: serverTimestamp(),
    addedBy,
  });
}

export async function removeFromAllowlist(
  panelSlug: string,
  email: string,
): Promise<void> {
  await deleteDoc(panelAllowlistDoc(panelSlug, email));
}
