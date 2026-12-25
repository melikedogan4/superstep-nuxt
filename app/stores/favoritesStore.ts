import { computed, nextTick, ref, watch } from 'vue'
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
