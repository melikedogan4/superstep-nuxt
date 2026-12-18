import { ref } from 'vue'
import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'
import { firestore } from '../utils/firebase'
import { stores as fallbackStores } from '../data/stores.js'

export const useStoresStore = defineStore('stores', () => {
  const stores = ref(fallbackStores)
  const loading = ref(false)

  async function loadStores() {
    loading.value = true
    try {
      const snapshot = await getDocs(collection(firestore, 'stores'))
      if (!snapshot.empty) stores.value = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }))
    } catch (error) {
      console.warn('Using bundled store data.', error)
    } finally {
      loading.value = false
    }
    return stores.value
  }

  return { stores, loading, loadStores }
})