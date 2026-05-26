// src/lib/firebase.ts
// Placeholder Firebase initialization in TypeScript. Install firebase package and replace placeholders.

// npm i firebase

import { initializeApp, getApps } from 'firebase/app'

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_AUTH_DOMAIN',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_STORAGE_BUCKET',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID',
}

export function initFirebase(){
  if(getApps().length) return getApps()[0]
  try{
    const app = initializeApp(firebaseConfig)
    return app
  }catch(e){
    console.warn('Firebase init failed', e)
    return null
  }
}
