import { initFirebase, initializeAnalytics } from '../utils/firebase'
import { useAuthStore } from '../stores/authStore'

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig().public

  const app = initFirebase({
    apiKey: config.firebaseApiKey,
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId,
    storageBucket: config.firebaseStorageBucket,
    messagingSenderId: config.firebaseMessagingSenderId,
    appId: config.firebaseAppId,
    ...(config.firebaseMeasurementId ? { measurementId: config.firebaseMeasurementId } : {}),
  })

  if (app) {
    const authStore = useAuthStore()
    authStore.initAuth()
    await initializeAnalytics()
  }
})