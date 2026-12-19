import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '~/types'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastItem {
  id: string
  message: string
  type: ToastType
}

export const useUiStore = defineStore('ui', () => {
  const cartDrawerOpen = ref(false)
  const mobileMenuOpen = ref(false)
  const loginModalOpen = ref(false)
  const addressModalOpen = ref(false)
  const checkoutStep = ref<1 | 2 | 3>(1)
  const quickViewProduct = ref<Product | null>(null)
  const toasts = ref<ToastItem[]>([])
  const toastTimers = new Map<string, ReturnType<typeof setTimeout>>()
  let toastSequence = 0

  function openCartDrawer(): void {
    cartDrawerOpen.value = true
  }

  function closeCartDrawer(): void {
    cartDrawerOpen.value = false
  }

  function toggleCartDrawer(): void {
    cartDrawerOpen.value = !cartDrawerOpen.value
  }

  function openMobileMenu(): void {
    mobileMenuOpen.value = true
  }

  function closeMobileMenu(): void {
    mobileMenuOpen.value = false
  }

  function toggleMobileMenu(): void {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  function openLoginModal(): void {
    loginModalOpen.value = true
  }

  function closeLoginModal(): void {
    loginModalOpen.value = false
  }

  function toggleLoginModal(): void {
    loginModalOpen.value = !loginModalOpen.value
  }

  function openAddressModal(): void {
    addressModalOpen.value = true
  }

  function closeAddressModal(): void {
    addressModalOpen.value = false
  }

  function toggleAddressModal(): void {
    addressModalOpen.value = !addressModalOpen.value
  }

  function setCheckoutStep(step: 1 | 2 | 3): void {
    checkoutStep.value = step
  }

  function openQuickView(product: Product): void {
    quickViewProduct.value = product
  }

  function closeQuickView(): void {
    quickViewProduct.value = null
  }

  function dismissToast(id: string): void {
    const timer = toastTimers.get(id)
    if (timer) clearTimeout(timer)
    toastTimers.delete(id)
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  function showToast(message: string, type: ToastType = 'info'): string {
    toastSequence += 1
    const id = `${Date.now()}-${toastSequence}`
    toasts.value.push({ id, message, type })
    toastTimers.set(id, setTimeout(() => dismissToast(id), 3500))
    return id
  }

  return {
    cartDrawerOpen,
    mobileMenuOpen,
    loginModalOpen,
    addressModalOpen,
    checkoutStep,
    quickViewProduct,
    toasts,
    openCartDrawer,
    closeCartDrawer,
    toggleCartDrawer,
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
    openLoginModal,
    closeLoginModal,
    toggleLoginModal,
    openAddressModal,
    closeAddressModal,
    toggleAddressModal,
    setCheckoutStep,
    openQuickView,
    closeQuickView,
    showToast,
    dismissToast,
  }
})