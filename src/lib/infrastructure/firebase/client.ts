import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyBiMEBuyCkGTOxfSthrcTrlIo27EPwOVvc',
  authDomain: 'panales-cji.firebaseapp.com',
  projectId: 'panales-cji',
  storageBucket: 'panales-cji.firebasestorage.app',
  messagingSenderId: '537302445554',
  appId: '1:537302445554:web:a470fa08a6e623760e8f6b',
};

let firebaseApp: FirebaseApp | undefined;

export function getFirebaseApp(): FirebaseApp {
  if (firebaseApp) return firebaseApp;
  firebaseApp = getApps()[0] ?? initializeApp(firebaseConfig);
  return firebaseApp;
}
