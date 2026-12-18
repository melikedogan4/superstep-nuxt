import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export let firebaseApp: FirebaseApp | null = null
export let firestore: Firestore | null = null
export let firebaseAuth: Auth | null = null

export function initFirebase(config: FirebaseOptions): FirebaseApp | null {
  if (!config.apiKey || !config.projectId) {
    return null
  }

  firebaseApp = getApps().length ? getApp() : initializeApp(config)
  firestore = getFirestore(firebaseApp)
  firebaseAuth = getAuth(firebaseApp)

  return firebaseApp
}

export async function initializeAnalytics() {
  if (!import.meta.client || !firebaseApp) return null
  const { getAnalytics, isSupported } = await import('firebase/analytics')
  return (await isSupported()) ? getAnalytics(firebaseApp) : null
}