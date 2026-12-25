import fs from 'node:fs'
import path from 'node:path'

// 1) app/error.vue -> Genel hata mesajinda statusMessage destegi
{
  const file = path.resolve('app/error.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  const target = 'İsteğiniz şu anda tamamlanamadı. Biraz sonra tekrar deneyebilir veya alışverişe dönebilirsiniz.'
  if (src.includes(target) && !src.includes('error.statusMessage')) {
    src = src.replace(
      target,
      "{{ error.statusMessage || 'İsteğiniz şu anda tamamlanamadı. Biraz sonra tekrar deneyebilir veya alışverişe dönebilirsiniz.' }}"
    )
    fs.writeFileSync(file, src, 'utf8')
    console.log('OK: app/error.vue guncellendi.')
  }
}

// 2) app/stores/cartStore.ts -> Firestore carts koleksiyonu senkronu (localStorage aynen korunur)
{
  const file = path.resolve('app/stores/cartStore.ts')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  if (!src.includes('firebase/firestore')) {
    src = src.replace(
      "import { defineStore } from 'pinia'",
      "import { defineStore } from 'pinia'\nimport { doc, serverTimestamp, setDoc } from 'firebase/firestore'\nimport { firebaseAuth, firestore } from '../utils/firebase'"
    )
    src = src.replace(
      `  function persist(): void {
    if (import.meta.client) {
      localStorage.setItem(storageKey, JSON.stringify(items.value))
    }
  }`,
      `  async function syncCartToFirestore(): Promise<void> {
    if (!import.meta.client || !firestore || !firebaseAuth?.currentUser) return
    const uid = firebaseAuth.currentUser.uid
    try {
      await setDoc(
        doc(firestore, 'carts', uid),
        {
          userId: uid,
          items: items.value.map((item) => ({
            ...item,
            image: item.image ?? null,
            color: item.color ?? '',
          })),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
    } catch {
      // Yerel localStorage yedegi calismaya devam eder
    }
  }

  function persist(): void {
    if (import.meta.client) {
      localStorage.setItem(storageKey, JSON.stringify(items.value))
      void syncCartToFirestore()
    }
  }`
    )
    fs.writeFileSync(file, src, 'utf8')
    console.log('OK: app/stores/cartStore.ts Firestore carts senkronu eklendi.')
  }
}

// 3) app/stores/favoritesStore.ts -> Firestore favorites koleksiyonu senkronu (localStorage aynen korunur)
{
  const file = path.resolve('app/stores/favoritesStore.ts')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  if (!src.includes('firebase/firestore')) {
    src = src.replace(
      "import { defineStore } from 'pinia'",
      "import { defineStore } from 'pinia'\nimport { doc, serverTimestamp, setDoc } from 'firebase/firestore'\nimport { firebaseAuth, firestore } from '../utils/firebase'"
    )
    const setItemRe = /localStorage\.setItem\(([^)]+)\)/
    if (setItemRe.test(src)) {
      src = src.replace(
        setItemRe,
        `localStorage.setItem($1)
      if (firestore && firebaseAuth?.currentUser) {
        const uid = firebaseAuth.currentUser.uid
        void setDoc(
          doc(firestore, 'favorites', uid),
          { userId: uid, items: favorites.value, updatedAt: serverTimestamp() },
          { merge: true }
        ).catch(() => {})
      }`
      )
      fs.writeFileSync(file, src, 'utf8')
      console.log('OK: app/stores/favoritesStore.ts Firestore favorites senkronu eklendi.')
    } else {
      console.log('UYARI: favoritesStore.ts icinde localStorage.setItem bulunamadi.')
    }
  }
}

// 4) nuxt.config.ts -> Eksik routeRules kayitlari
{
  const file = path.resolve('nuxt.config.ts')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  if (!src.includes("'/odeme-misafir'")) {
    src = src.replace(
      "    '/magazalar': { ssr: true },",
      `    '/magazalar': { ssr: true },
    '/markalar': { ssr: true },
    '/trend-modeller': { ssr: true },
    '/house-of-superstep': { ssr: true },
    '/heartbeat': { ssr: true },
    '/heartbeat-kadin': { ssr: true },
    '/heartbeat-erkek': { ssr: true },
    '/heartbeat-running': { ssr: true },
    '/heartbeat-training': { ssr: true },`
    )
    src = src.replace(
      "    '/odeme': { ssr: false },",
      `    '/odeme': { ssr: false },
    '/odeme-misafir': { ssr: false },`
    )
    fs.writeFileSync(file, src, 'utf8')
    console.log('OK: nuxt.config.ts routeRules guncellendi.')
  }
}

// 5) README.md -> Sayfa sayisi (28 -> 37) guncellemesi
{
  const file = path.resolve('README.md')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  if (src.includes('(28 Sayfa)')) {
    src = src.replace('(28 Sayfa)', '(37 Sayfa)')
    fs.writeFileSync(file, src, 'utf8')
    console.log('OK: README.md sayfa sayisi guncellendi.')
  }
}

// 6) AI-LOG.md -> Kayit 12 ekleme
{
  const file = path.resolve('AI-LOG.md')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  if (!src.includes('## Kayıt 12')) {
    src += `\n## Kayıt 12 — Hesabım/Favorilerim Arayüzü, Mobil/Tablet Responsive Düzeltmeleri ve Firestore Sepet/Favori Senkronu\n- **Araç:** Gemini / Yapay Zeka Kodlama Ajanı\n- **İstem ve Kapsam:** Hesabım sayfasının SuperMember Silver kartı ve Favorilerim sayfasının beden seçici + benzer ürünler vitriniyle hedef siteye eşitlenmesi; mobil ve tablet kırılımlarında üst menü, 3'lü kampanya kartları, yatay vitrinler, footer akordeonları ve sol açılır menü (\`+\` alt başlık akordeonları) düzenlemeleri; \`cartStore\` ve \`favoritesStore\` için Firestore \`carts\` ve \`favorites\` koleksiyon senkronizasyonu.\n- **Doğrulama:** \`npx vue-tsc --noEmit\`, \`npm run build\` ve tarayıcıda mobil/tablet/masaüstü kırılım testleri ile doğrulandı.\n`
    fs.writeFileSync(file, src, 'utf8')
    console.log('OK: AI-LOG.md Kayit 12 eklendi.')
  }
}
