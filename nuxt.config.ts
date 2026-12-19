// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: true,
  typescript: {
    strict: true
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
      firebaseMeasurementId: process.env.NUXT_PUBLIC_FIREBASE_MEASUREMENT_ID || ''
    }
  },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  routeRules: {
    '/': { ssr: true },
    '/urun/**': { ssr: true },
    '/kategori/**': { ssr: true },
    '/marka/**': { ssr: true },
    '/kadin': { ssr: true },
    '/erkek': { ssr: true },
    '/cocuk': { ssr: true },
    '/arama': { ssr: true },
    '/magazalar': { prerender: true },
    '/superkids': { prerender: true },
    '/yardim': { prerender: true },
    '/iade-iptal': { prerender: true },
    '/kampanyalar': { prerender: true },
    '/hakkimizda': { prerender: true },
    '/supermember': { prerender: true },
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onayi': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/favoriler': { ssr: false }
  },
  hooks: {
    'pages:extend'(pages) {
      for (let index = pages.length - 1; index >= 0; index -= 1) {
       if (pages[index]?.file?.includes('/pages/views/')) pages.splice(index, 1)
      }
    }
  },
  devtools: { enabled: true }
})
