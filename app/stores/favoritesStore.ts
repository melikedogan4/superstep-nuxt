import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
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

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref<FavoriteEntry[]>(readFavorites())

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

  watch(
    favorites,
    (value) => {
      if (import.meta.client) {
        localStorage.setItem(storageKey, JSON.stringify(value))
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
  }
})