import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useCatalogApi } from '../composables/useCatalogApi'
import type { StoreLocation } from '~/types'

export const useStoresStore = defineStore('stores', () => {
  const stores = ref<StoreLocation[]>([])
  const loading = ref(false)
  const loaded = ref(false)
  const error = ref('')

  const cities = computed<string[]>(() =>
    Array.from(new Set(stores.value.map((store) => store.city))).sort((a, b) =>
      a.localeCompare(b, 'tr')
    )
  )

  const concepts = computed<string[]>(() =>
    Array.from(new Set(stores.value.map((store) => store.concept)))
  )

  async function loadStores(params?: {
    city?: string
    concept?: string
    q?: string
  }): Promise<StoreLocation[]> {
    const hasFilter = Boolean(params?.city || params?.concept || params?.q)
    if (loaded.value && !hasFilter && stores.value.length > 0) {
      return stores.value
    }

    loading.value = true
    error.value = ''
    try {
      const api = useCatalogApi()
      stores.value = await api.getStores(params)
      if (!hasFilter) loaded.value = true
    } catch (cause) {
      error.value =
        cause instanceof Error ? cause.message : 'Mağaza listesi yüklenemedi.'
      console.error('[storesStore] loadStores error:', cause)
    } finally {
      loading.value = false
    }
    return stores.value
  }

  return {
    stores,
    loading,
    loaded,
    error,
    cities,
    concepts,
    loadStores,
  }
})