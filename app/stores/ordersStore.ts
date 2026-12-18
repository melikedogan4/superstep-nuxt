import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { firestore } from '../utils/firebase'
import type { StoreOrder } from './authStore'

export type OrderCreateInput = Partial<StoreOrder> & {
  total: number
  items: StoreOrder['items']
}

function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `SS-${year}-${rand}`
}

function generateTrackingCode(): string {
  const rand = Math.floor(100000 + Math.random() * 900000)
  return `TRK-${rand}`
}

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<StoreOrder[]>([])
  const saving = ref(false)
  const loading = ref(false)
  const error = ref('')

  async function createOrder(order: OrderCreateInput): Promise<string> {
    saving.value = true
    error.value = ''

    const orderNumber = order.orderNumber || order.id || generateOrderNumber()
    const trackingCode = order.trackingCode || generateTrackingCode()
    const payload = {
      ...order,
      orderNumber,
      trackingCode,
      date: order.date || new Date().toLocaleDateString('tr-TR'),
      status: order.status || 'Hazırlanıyor',
      stage: typeof order.stage === 'number' ? order.stage : 1,
    }

    try {
      if (!firestore) {
        return orderNumber
      }

      const created = await addDoc(collection(firestore, 'orders'), {
        ...payload,
        createdAt: serverTimestamp(),
      })
      return created.id
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Sipariş Firestore üzerine kaydedilemedi.'
      console.warn('[ordersStore] Firestore kayıt hatası, yerel sipariş numarası dönülüyor:', cause)
      return orderNumber
    } finally {
      saving.value = false
    }
  }

  async function loadUserOrders(userId: string): Promise<StoreOrder[]> {
    if (!firestore || !userId) return orders.value
    loading.value = true
    error.value = ''
    try {
      const q = query(collection(firestore, 'orders'), where('userId', '==', userId))
      const snapshot = await getDocs(q)
      orders.value = snapshot.docs.map((entry) => {
        const data = entry.data() as Partial<StoreOrder>
        return {
          id: entry.id,
          orderNumber: data.orderNumber || entry.id,
          date: data.date || new Date().toLocaleDateString('tr-TR'),
          status: data.status || 'Hazırlanıyor',
          stage: typeof data.stage === 'number' ? data.stage : 1,
          subtotal: data.subtotal,
          discount: data.discount,
          shipping: data.shipping,
          total: Number(data.total ?? 0),
          email: data.email,
          userId: data.userId,
          paymentMethod: data.paymentMethod,
          couponCode: data.couponCode,
          trackingCode: data.trackingCode,
          address: data.address,
          items: Array.isArray(data.items) ? data.items : [],
        }
      })
      return orders.value
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Sipariş geçmişi yüklenemedi.'
      console.error('[ordersStore] loadUserOrders error:', cause)
      return []
    } finally {
      loading.value = false
    }
  }

  async function findOrderByCode(code: string): Promise<StoreOrder | null> {
    const clean = code.trim()
    if (!firestore || !clean) return null
    try {
      const q = query(collection(firestore, 'orders'), where('orderNumber', '==', clean))
      const snapshot = await getDocs(q)
      const firstDoc = snapshot.docs[0]
      if (!firstDoc) return null
      const data = firstDoc.data() as Partial<StoreOrder>
      return {
        id: firstDoc.id,
        orderNumber: data.orderNumber || firstDoc.id,
        date: data.date || '',
        status: data.status || 'Hazırlanıyor',
        stage: typeof data.stage === 'number' ? data.stage : 1,
        total: Number(data.total ?? 0),
        email: data.email,
        userId: data.userId,
        trackingCode: data.trackingCode,
        address: data.address,
        items: Array.isArray(data.items) ? data.items : [],
      }
    } catch (cause) {
      console.warn('[ordersStore] findOrderByCode error:', cause)
      return null
    }
  }

  return {
    orders,
    saving,
    loading,
    error,
    createOrder,
    loadUserOrders,
    findOrderByCode,
  }
})