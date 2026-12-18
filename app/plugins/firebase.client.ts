import { initFirebase, initializeAnalytics } from '../utils/firebase'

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
    await initializeAnalytics()
  }
})