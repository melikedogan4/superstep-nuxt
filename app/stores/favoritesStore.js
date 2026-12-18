import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const storageKey = 'superstep-favorites'
const readFavorites = () => {
  if (!import.meta.client) return []
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '[]')
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref(readFavorites())

  function toggleFavorite(productOrId) {
    const productId = typeof productOrId === 'object' ? productOrId.id : productOrId
    const index = favorites.value.findIndex((item) => (typeof item === 'object' ? item.id : item) === productId)
    if (index >= 0) favorites.value.splice(index, 1)
    else favorites.value.push(productOrId)
  }

  function addFavorite(product) {
    if (!isFavorite(product.id)) favorites.value.push(product)
  }

  function removeFavorite(productId) {
    favorites.value = favorites.value.filter((item) => (typeof item === 'object' ? item.id : item) !== productId)
  }

  function isFavorite(productId) {
    return favorites.value.some((item) => (typeof item === 'object' ? item.id : item) === productId)
  }

  watch(favorites, (value) => {
    if (import.meta.client) localStorage.setItem(storageKey, JSON.stringify(value))
  }, { deep: true })

  return { favorites, toggleFavorite, addFavorite, removeFavorite, isFavorite }
})
