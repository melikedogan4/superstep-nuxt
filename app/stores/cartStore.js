import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const storageKey = 'superstep-cart'
const shippingThreshold = 2500
const shippingEstimate = '2-5 iş günü içerisinde kargoya verilir'
const readCart = () => {
  if (!import.meta.client) return []
  try {
    return JSON.parse(localStorage.getItem(storageKey) || '[]')
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref(readCart())
  const couponCode = ref('')
  const couponError = ref('')
  const couponSuccess = ref('')
  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const discountRate = computed(() => ({ APP15: 0.15, SUPER10: 0.1 })[couponCode.value] || 0)
  const discountableSubtotal = computed(() => couponCode.value === 'APP15'
    ? items.value.filter((item) => item.app15Eligible).reduce((sum, item) => sum + item.price * item.quantity, 0)
    : subtotal.value)
  const discount = computed(() => Math.round(discountableSubtotal.value * discountRate.value))
  const shipping = computed(() => subtotal.value === 0 || subtotal.value - discount.value >= shippingThreshold ? 0 : 79.9)
  const total = computed(() => Math.max(0, subtotal.value - discount.value) + shipping.value)
  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const amountToFreeShipping = computed(() => Math.max(0, shippingThreshold - (subtotal.value - discount.value)))
  const shippingProgress = computed(() => Math.min(100, ((subtotal.value - discount.value) / shippingThreshold) * 100))

  function persist() {
    if (import.meta.client) localStorage.setItem(storageKey, JSON.stringify(items.value))
  }

  function addItem(product, size, quantity = 1) {
    const existing = items.value.find((item) => item.productId === product.id && item.size === size)
    if (existing) {
      existing.quantity += quantity
      existing.app15Eligible = Boolean(product.isNew)
    }
    else items.value.push({ productId: product.id, slug: product.slug, brand: product.brand, name: product.name, price: product.price, image: product.images?.[0], app15Eligible: Boolean(product.isNew), size, quantity })
    persist()
  }

  function removeItem(productId, size) {
    items.value = items.value.filter((item) => !(item.productId === productId && item.size === size))
    persist()
  }

  function updateQuantity(productId, size, quantity) {
    if (quantity <= 0) return removeItem(productId, size)
    const item = items.value.find((entry) => entry.productId === productId && entry.size === size)
    if (item) item.quantity = quantity
    persist()
  }

  function applyCoupon(code) {
    const normalizedCode = code.trim().toUpperCase()
    if (!['APP15', 'SUPER10'].includes(normalizedCode)) {
      couponError.value = 'Kupon kodu geçersiz. APP15 veya SUPER10 kodunu kontrol edip tekrar dene.'
      couponSuccess.value = ''
      return false
    }
    if (normalizedCode === 'APP15' && !items.value.some((item) => item.app15Eligible)) {
      couponError.value = 'APP15 yalnızca seçili yeni sezon ürünlerinde geçerlidir.'
      couponSuccess.value = ''
      return false
    }
    couponCode.value = normalizedCode
    couponError.value = ''
    couponSuccess.value = `${normalizedCode} kuponu uygulandı.`
    return true
  }

  function clearCoupon() {
    couponCode.value = ''
    couponError.value = ''
    couponSuccess.value = ''
  }

  function clearCart() {
    items.value = []
    clearCoupon()
    persist()
  }

  watch(items, persist, { deep: true })

  return { items, couponCode, couponError, couponSuccess, subtotal, discount, shipping, total, itemCount, amountToFreeShipping, shippingThreshold, shippingEstimate, shippingProgress, addItem, removeItem, updateQuantity, applyCoupon, clearCoupon, clearCart }
})
