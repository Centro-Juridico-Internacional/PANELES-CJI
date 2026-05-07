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

const CARTERA_COLLECTION_PATH = ['accessControl', 'cartera', 'emails'] as const;

function carteraCollection() {
  const db = getFirestoreInstance();
  return collection(db, ...CARTERA_COLLECTION_PATH);
}

function carteraDoc(email: string) {
  const db = getFirestoreInstance();
  return doc(db, ...CARTERA_COLLECTION_PATH, email.toLowerCase());
}

export async function listCarteraAllowlist(): Promise<AllowlistEntry[]> {
  const snap = await getDocs(carteraCollection());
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

export async function addToCarteraAllowlist(
  email: string,
  addedBy: string,
): Promise<void> {
  if (!isAllowedDomainEmail(email)) {
    throw new Error('El email debe pertenecer al dominio autorizado.');
  }
  await setDoc(carteraDoc(email), {
    addedAt: serverTimestamp(),
    addedBy,
  });
}

export async function removeFromCarteraAllowlist(email: string): Promise<void> {
  await deleteDoc(carteraDoc(email));
}
