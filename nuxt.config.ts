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
    '/arama': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/superkids': { ssr: true },
    '/magazalar': { ssr: true },
    '/markalar': { ssr: true },
    '/trend-modeller': { ssr: true },
    '/house-of-superstep': { ssr: true },
    '/heartbeat': { ssr: true },
    '/heartbeat-kadin': { ssr: true },
    '/heartbeat-erkek': { ssr: true },
    '/heartbeat-running': { ssr: true },
    '/heartbeat-training': { ssr: true },
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/odeme-misafir': { ssr: false },
    '/siparis-onayi': { ssr: false },
    '/siparis-takip': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false }
  },
  nitro: {
    prerender: {
      concurrency: 1
    }
  },
  devtools: { enabled: true }
})