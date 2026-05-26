// src/lib/firebase.ts
// Firebase helpers (modular SDK). Ensure you install firebase: npm i firebase

import { initializeApp, getApps } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { getStorage, ref as storageRef, uploadBytesResumable, getDownloadURL } from 'firebase/storage'

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_AUTH_DOMAIN',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_STORAGE_BUCKET',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID',
}

let app = null as any
let auth: any = null
let db: any = null
let storage: any = null

export function initFirebase(){
  if(getApps().length) {
    app = getApps()[0]
  } else {
    try{
      app = initializeApp(firebaseConfig)
    }catch(e){
      console.warn('Firebase init failed', e)
      app = null
    }
  }

  if(app){
    try{
      auth = getAuth(app)
      db = getFirestore(app)
      storage = getStorage(app)
    }catch(e){
      console.warn('Firebase services init failed', e)
    }
  }
  return { app, auth, db, storage }
}

// Initialize on import attempt (harmless if placeholders)
initFirebase()

export function getAuthInstance(){
  return auth
}
export function getFirestoreInstance(){
  return db
}
export function getStorageInstance(){
  return storage
}

// Authentication helpers
export async function signInWithGoogle(){
  if(!auth) throw new Error('Firebase auth not initialized')
  const provider = new GoogleAuthProvider()
  return signInWithPopup(auth, provider)
}

// Phone sign-in: request verification and confirm. You must render a div#recaptcha-container in your UI.
export function createRecaptcha(containerId = 'recaptcha-container'){
  if(!auth || typeof window === 'undefined') return null
  try{
    // @ts-ignore
    if(window.recaptchaVerifier) return window.recaptchaVerifier
    const verifier = new RecaptchaVerifier(containerId, { size: 'invisible' }, auth)
    // @ts-ignore
    window.recaptchaVerifier = verifier
    return verifier
  }catch(e){
    console.warn('recaptcha init failed', e)
    return null
  }
}

export async function requestPhoneVerification(phoneNumber: string){
  if(!auth) throw new Error('Firebase auth not initialized')
  const verifier = createRecaptcha()
  if(!verifier) throw new Error('reCAPTCHA unavailable')
  // Type: ConfirmationResult
  return signInWithPhoneNumber(auth, phoneNumber, verifier)
}

export async function signOut(){
  if(!auth) throw new Error('Firebase auth not initialized')
  return firebaseSignOut(auth)
}

// Storage upload helper. onProgress receives percent 0-100
export async function uploadFile(file: File, path = 'uploads'){
  if(!storage) throw new Error('Firebase storage not initialized')
  const filename = `${Date.now()}_${file.name}`
  const fileRef = storageRef(storage, `${path}/${filename}`)
  return new Promise<string>((resolve, reject) => {
    const task = uploadBytesResumable(fileRef, file)
    task.on('state_changed',
      () => {},
      (error) => reject(error),
      async () => {
        try{
          const url = await getDownloadURL(task.snapshot.ref)
          resolve(url)
        }catch(e){ reject(e) }
      }
    )
  })
}

// Firestore helpers (simple)
export async function sendMessage(chatId: string, payload: any){
  if(!db) throw new Error('Firestore not initialized')
  const col = collection(db, 'chats', chatId, 'messages')
  const doc = await addDoc(col, { ...payload, ts: serverTimestamp() })
  return doc.id
}

export async function addStory(userId: string, storyData: any){
  if(!db) throw new Error('Firestore not initialized')
  const col = collection(db, 'stories')
  const doc = await addDoc(col, { userId, ...storyData, createdAt: serverTimestamp() })
  return doc.id
}
