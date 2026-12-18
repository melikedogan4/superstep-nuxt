import { ref } from 'vue'
import { defineStore } from 'pinia'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { firestore } from '../utils/firebase'

export const useOrdersStore = defineStore('orders', () => {
  const saving = ref(false)
  const error = ref('')

  async function createOrder(order) {
    saving.value = true
    error.value = ''
    try {
      const created = await addDoc(collection(firestore, 'orders'), { ...order, createdAt: serverTimestamp() })
      return created.id
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Sipariş kaydedilemedi.'
      throw cause
    } finally {
      saving.value = false
    }
  }

  return { saving, error, createOrder }
})