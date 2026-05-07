import { getFirestore, type Firestore } from 'firebase/firestore';

import { getFirebaseApp } from './client';

let firestoreInstance: Firestore | undefined;

export function getFirestoreInstance(): Firestore {
  if (firestoreInstance) return firestoreInstance;
  firestoreInstance = getFirestore(getFirebaseApp());
  return firestoreInstance;
}
