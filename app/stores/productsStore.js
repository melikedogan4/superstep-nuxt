import { ref } from 'vue'
import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'
import { firestore } from '../utils/firebase'
import { products as fallbackProducts } from '../data/products.js'

export const useProductStore = defineStore('products', () => {
  const products = ref(fallbackProducts)
  const loading = ref(false)

  async function loadProducts() {
    loading.value = true
    try {
      const snapshot = await getDocs(collection(firestore, 'products'))
      if (!snapshot.empty) products.value = snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }))
    } catch (error) {
      console.warn('Using bundled product data.', error)
    } finally {
      loading.value = false
    }
    return products.value
  }

  return { products, loading, loadProducts }
})