import { computed, nextTick, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { firebaseAuth, firestore } from '../utils/firebase'
import { useCatalogApi } from '../composables/useCatalogApi'
import type { Coupon, Product, ProductImage } from '~/types'

export interface StoreCartItem {
  key: string
  productId: string
  slug: string
  brand: string
  name: string
  price: number
  originalPrice: number
  image?: ProductImage | string
  color?: string
  app15Eligible: boolean
  size: string | number
  quantity: number
  maxStock: number
}

interface FetchErrorLike {
  data?: {
    error?: string
  }
  message?: string
}

const storageKey = 'superstep-cart'
const shippingThreshold = 2500
const shippingEstimate = '2-5 i? g?n? i?erisinde kargoya verilir'

function extractApiError(cause: unknown, fallback: string): string {
  if (typeof cause === 'object' && cause !== null) {
    const err = cause as FetchErrorLike
    if (err.data?.error) return err.data.error
    if (err.message) return err.message
  }
  return fallback
}

function normalizeCartItems(parsed: unknown): StoreCartItem[] {
  if (!Array.isArray(parsed)) return []
  return parsed
    .filter((entry): entry is Partial<StoreCartItem> => typeof entry === 'object' && entry !== null)
    .map((entry) => {
      const productId = String(entry.productId ?? '')
      const size = entry.size ?? ''
      return {
        key: entry.key || `${productId}__${String(size)}`,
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
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<StoreCartItem[]>(readCart())
  const couponCode = ref('')
  const appliedCoupon = ref<Coupon | null>(null)
  const couponLoading = ref(false)
  const couponError = ref('')
  const couponSuccess = ref('')
  let isHydrating = false

  const subtotal = computed<number>(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const originalSubtotal = computed<number>(() =>
    items.value.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0)
  )

  const discountableSubtotal = computed<number>(() =>
    couponCode.value === 'APP15'
      ? items.value
          .filter((item) => item.app15Eligible)
          .reduce((sum, item) => sum + item.price * item.quantity, 0)
      : subtotal.value
  )

  const discount = computed<number>(() => {
    if (!couponCode.value || subtotal.value <= 0) return 0

    if (couponCode.value === 'APP15') {
      return Math.round(discountableSubtotal.value * 0.15)
    }

    if (appliedCoupon.value) {
      if (subtotal.value < appliedCoupon.value.minOrderAmount) return 0
      if (appliedCoupon.value.discountType === 'percent') {
        return Math.round((subtotal.value * appliedCoupon.value.value) / 100)
      }
      return Math.min(subtotal.value, appliedCoupon.value.value)
    }

    if (couponCode.value === 'SUPER10') {
      return Math.round(subtotal.value * 0.1)
    }

    return 0
  })

  const shipping = computed<number>(() =>
    subtotal.value === 0 || subtotal.value - discount.value >= shippingThreshold ? 0 : 79.9
  )

  const total = computed<number>(() => Math.max(0, subtotal.value - discount.value) + shipping.value)

  const itemCount = computed<number>(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const amountToFreeShipping = computed<number>(() =>
    Math.max(0, shippingThreshold - (subtotal.value - discount.value))
  )

  const shippingProgress = computed<number>(() =>
    Math.min(100, (Math.max(0, subtotal.value - discount.value) / shippingThreshold) * 100)
  )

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
  }

  function addItem(
    product: Product,
    size: string | number,
    quantity = 1,
    selectedColor?: string
  ): void {
    const matchedSize = product.sizes.find((entry) => String(entry.size) === String(size))
    const maxStock = matchedSize ? Math.max(1, matchedSize.stock) : 10
    const color = selectedColor || product.colors?.[0]?.name || ''
    const existing = items.value.find(
      (item) => item.productId === product.id && String(item.size) === String(size)
    )

    if (existing) {
      existing.quantity = Math.min(maxStock, existing.quantity + quantity)
      existing.app15Eligible = Boolean(product.isNew)
      existing.maxStock = maxStock
    } else {
      items.value.push({
        key: `${product.id}__${String(size)}`,
        productId: product.id,
        slug: product.slug,
        brand: product.brand,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice ?? product.price,
        image: product.images?.[0],
        color,
        app15Eligible: Boolean(product.isNew),
        size,
        quantity: Math.min(maxStock, Math.max(1, quantity)),
        maxStock,
      })
    }
    persist()
  }

  function removeItem(productId: string, size: string | number): void {
    items.value = items.value.filter(
      (item) => !(item.productId === productId && String(item.size) === String(size))
    )
    if (items.value.length === 0) clearCoupon()
    persist()
  }

  function updateQuantity(productId: string, size: string | number, quantity: number): void {
    if (quantity <= 0) {
      removeItem(productId, size)
      return
    }
    const item = items.value.find(
      (entry) => entry.productId === productId && String(entry.size) === String(size)
    )
    if (item) {
      item.quantity = Math.min(item.maxStock || 10, quantity)
    }
    persist()
  }

  async function applyCoupon(code: string): Promise<boolean> {
    const normalizedCode = code.trim().toUpperCase()
    couponError.value = ''
    couponSuccess.value = ''

    if (!normalizedCode) {
      couponError.value = 'L?tfen bir kupon kodu girin.'
      return false
    }

    if (normalizedCode === 'APP15') {
      if (!items.value.some((item) => item.app15Eligible)) {
        couponError.value = 'APP15 yaln?zca se?ili yeni sezon ?r?nlerinde ge?erlidir.'
        return false
      }
      couponCode.value = 'APP15'
      appliedCoupon.value = {
        code: 'APP15',
        description: 'Se?ili yeni sezon ?r?nlerinde %15 indirim',
        discountType: 'percent',
        value: 15,
        minOrderAmount: 0,
      }
      couponSuccess.value = 'APP15 kuponu uyguland?.'
      return true
    }

    couponLoading.value = true
    try {
      const api = useCatalogApi()
      const result = await api.validateCoupon(normalizedCode, subtotal.value)
      couponCode.value = result.coupon.code
      appliedCoupon.value = result.coupon
      couponSuccess.value = `${result.coupon.code} kuponu uyguland? (${result.discountAmount.toLocaleString('tr-TR')} TL indirim).`
      return true
    } catch (cause) {
      couponCode.value = ''
      appliedCoupon.value = null
      couponError.value = extractApiError(
        cause,
        'Kupon kodu ge?ersiz. SUPER10, HOSGELDIN250, KIS15 veya APP15 kodlar?n? deneyebilirsin.'
      )
      return false
    } finally {
      couponLoading.value = false
    }
  }

  function clearCoupon(): void {
    couponCode.value = ''
    appliedCoupon.value = null
    couponError.value = ''
    couponSuccess.value = ''
  }

  function clearCart(): void {
    items.value = []
    clearCoupon()
    persist()
  }

  watch(items, persist, { deep: true })

  return {
    items,
    couponCode,
    appliedCoupon,
    couponLoading,
    couponError,
    couponSuccess,
    subtotal,
    originalSubtotal,
    discount,
    shipping,
    total,
    itemCount,
    amountToFreeShipping,
    shippingThreshold,
    shippingEstimate,
    shippingProgress,
    addItem,
    removeItem,
    updateQuantity,
    applyCoupon,
    clearCoupon,
    clearCart,
    loadFromFirestore,
  }
})
