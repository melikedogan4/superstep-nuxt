import fs from 'node:fs'
import path from 'node:path'

// 1) app/stores/favoritesStore.ts -> Firestore okuma + guvenli yazma
{
  const file = path.resolve('app/stores/favoritesStore.ts')
  const nextFavoritesStore = `import { computed, nextTick, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { firebaseAuth, firestore } from '../utils/firebase'
import type { Product } from '~/types'

export type FavoriteEntry = Product | string

const storageKey = 'superstep-favorites'

function getEntryId(entry: FavoriteEntry): string {
  return typeof entry === 'string' ? entry : entry.id
}

function readFavorites(): FavoriteEntry[] {
  if (!import.meta.client) return []
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(parsed) ? (parsed as FavoriteEntry[]) : []
  } catch {
    return []
  }
}

function sanitizeForFirestore<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref<FavoriteEntry[]>(readFavorites())
  let isHydrating = false

  const favoriteIds = computed<string[]>(() => favorites.value.map(getEntryId))
  const favoriteCount = computed<number>(() => favorites.value.length)

  function isFavorite(productId: string): boolean {
    return favorites.value.some((item) => getEntryId(item) === productId)
  }

  function toggleFavorite(productOrId: FavoriteEntry): void {
    const productId = getEntryId(productOrId)
    const index = favorites.value.findIndex((item) => getEntryId(item) === productId)
    if (index >= 0) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(productOrId)
    }
  }

  function addFavorite(product: Product): void {
    if (!isFavorite(product.id)) {
      favorites.value.push(product)
    }
  }

  function removeFavorite(productId: string): void {
    favorites.value = favorites.value.filter((item) => getEntryId(item) !== productId)
  }

  function clearFavorites(): void {
    favorites.value = []
  }

  async function syncFavoritesToFirestore(targetUid?: string): Promise<void> {
    const uid = targetUid ?? firebaseAuth?.currentUser?.uid
    if (!import.meta.client || !firestore || !uid) return
    try {
      await setDoc(
        doc(firestore, 'favorites', uid),
        {
          userId: uid,
          items: sanitizeForFirestore(favorites.value),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
    } catch {
      // Yerel localStorage yedegi calismaya devam eder
    }
  }

  async function loadFromFirestore(uid: string): Promise<void> {
    if (!import.meta.client || !firestore || !uid) return
    try {
      const snap = await getDoc(doc(firestore, 'favorites', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: unknown }
        const remoteItems = Array.isArray(data.items) ? (data.items as FavoriteEntry[]) : []
        if (remoteItems.length > 0) {
          isHydrating = true
          favorites.value = remoteItems
          localStorage.setItem(storageKey, JSON.stringify(remoteItems))
          await nextTick()
          isHydrating = false
          return
        }
      }
      if (favorites.value.length > 0) {
        await syncFavoritesToFirestore(uid)
      }
    } catch {
      isHydrating = false
    }
  }

  watch(
    favorites,
    (value) => {
      if (import.meta.client) {
        localStorage.setItem(storageKey, JSON.stringify(value))
        if (!isHydrating && firebaseAuth?.currentUser) {
          void syncFavoritesToFirestore(firebaseAuth.currentUser.uid)
        }
      }
    },
    { deep: true }
  )

  return {
    favorites,
    favoriteIds,
    favoriteCount,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    clearFavorites,
    isFavorite,
    loadFromFirestore,
  }
})
`
  fs.writeFileSync(file, nextFavoritesStore, 'utf8')
  console.log('OK: app/stores/favoritesStore.ts guncellendi.')
}

// 2) app/stores/cartStore.ts -> Firestore okuma + guvenli yazma
{
  const file = path.resolve('app/stores/cartStore.ts')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  if (!src.includes('nextTick')) {
    src = src.replace(
      "import { computed, ref, watch } from 'vue'",
      "import { computed, nextTick, ref, watch } from 'vue'"
    )
  }
  if (!src.includes('getDoc')) {
    src = src.replace(
      "import { doc, serverTimestamp, setDoc } from 'firebase/firestore'",
      "import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'"
    )
  }

  const readCartRe = /function readCart\(\): StoreCartItem\[\] \{[\s\S]*?\n\}/
  if (!readCartRe.test(src)) {
    throw new Error('cartStore.ts icinde readCart fonksiyonu bulunamadi.')
  }
  src = src.replace(
    readCartRe,
    `function normalizeCartItems(parsed: unknown): StoreCartItem[] {
  if (!Array.isArray(parsed)) return []
  return parsed
    .filter((entry): entry is Partial<StoreCartItem> => typeof entry === 'object' && entry !== null)
    .map((entry) => {
      const productId = String(entry.productId ?? '')
      const size = entry.size ?? ''
      return {
        key: entry.key || \`\${productId}__\${String(size)}\`,
        productId,
        slug: String(entry.slug ?? ''),
        brand: String(entry.brand ?? ''),
        name: String(entry.name ?? ''),
        price: Number(entry.price ?? 0),
        originalPrice: Number(entry.originalPrice ?? entry.price ?? 0),
        image: entry.image,
        color: entry.color,
        app15Eligible: Boolean(entry.app15Eligible),
        size,
        quantity: Math.max(1, Number(entry.quantity ?? 1)),
        maxStock: Math.max(1, Number(entry.maxStock ?? 10)),
      }
    })
    .filter((entry) => Boolean(entry.productId))
}

function readCart(): StoreCartItem[] {
  if (!import.meta.client) return []
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return normalizeCartItems(parsed)
  } catch {
    return []
  }
}`
  )

  const syncRe = /  async function syncCartToFirestore\(\): Promise<void> \{[\s\S]*?  function persist\(\): void \{[\s\S]*?  \}/
  if (!syncRe.test(src)) {
    throw new Error('cartStore.ts icinde syncCartToFirestore / persist blogu bulunamadi.')
  }
  src = src.replace(
    syncRe,
    `  let isHydrating = false

  async function syncCartToFirestore(targetUid?: string): Promise<void> {
    const uid = targetUid ?? firebaseAuth?.currentUser?.uid
    if (!import.meta.client || !firestore || !uid) return
    try {
      const safeItems = JSON.parse(JSON.stringify(items.value)) as StoreCartItem[]
      await setDoc(
        doc(firestore, 'carts', uid),
        {
          userId: uid,
          items: safeItems,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
    } catch {
      // Yerel localStorage yedegi calismaya devam eder
    }
  }

  async function loadFromFirestore(uid: string): Promise<void> {
    if (!import.meta.client || !firestore || !uid) return
    try {
      const snap = await getDoc(doc(firestore, 'carts', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: unknown }
        const remoteItems = normalizeCartItems(data.items)
        if (remoteItems.length > 0) {
          isHydrating = true
          items.value = remoteItems
          localStorage.setItem(storageKey, JSON.stringify(remoteItems))
          await nextTick()
          isHydrating = false
          return
        }
      }
      if (items.value.length > 0) {
        await syncCartToFirestore(uid)
      }
    } catch {
      isHydrating = false
    }
  }

  function persist(): void {
    if (import.meta.client) {
      localStorage.setItem(storageKey, JSON.stringify(items.value))
      if (!isHydrating && firebaseAuth?.currentUser) {
        void syncCartToFirestore(firebaseAuth.currentUser.uid)
      }
    }
  }`
  )

  if (!src.includes('loadFromFirestore,')) {
    src = src.replace(
      '    clearCart,\n  }',
      '    clearCart,\n    loadFromFirestore,\n  }'
    )
  }

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: app/stores/cartStore.ts guncellendi.')
}

// 3) app/stores/authStore.ts -> Oturum acilinca sepet + favorileri Firestore'dan yukle
{
  const file = path.resolve('app/stores/authStore.ts')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  if (!src.includes("from './cartStore'")) {
    src = src.replace(
      "import { defineStore } from 'pinia'",
      "import { defineStore } from 'pinia'\nimport { useCartStore } from './cartStore'\nimport { useFavoritesStore } from './favoritesStore'"
    )
  }

  const target = `      if (fbUser) {
        await syncUserDataFromFirestore(fbUser)
      }`
  if (!src.includes('useCartStore().loadFromFirestore')) {
    if (!src.includes(target)) {
      throw new Error('authStore.ts icinde onAuthStateChanged fbUser blogu bulunamadi.')
    }
    src = src.replace(
      target,
      `      if (fbUser) {
        await Promise.all([
          syncUserDataFromFirestore(fbUser),
          useCartStore().loadFromFirestore(fbUser.uid),
          useFavoritesStore().loadFromFirestore(fbUser.uid),
        ])
      }`
    )
  }

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: app/stores/authStore.ts guncellendi.')
}

// 4) firestore.rules -> Ilk bos okuma (getDoc) icin isOwner izni
{
  const file = path.resolve('firestore.rules')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = src.replace(
    `    match /favorites/{favoriteId} {
      allow read: if ownsExistingDocument();`,
    `    match /favorites/{favoriteId} {
      allow read: if isOwner(favoriteId) || ownsExistingDocument();`
  )
  src = src.replace(
    `    match /carts/{cartId} {
      allow read: if ownsExistingDocument();`,
    `    match /carts/{cartId} {
      allow read: if isOwner(cartId) || ownsExistingDocument();`
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: firestore.rules guncellendi.')
}
