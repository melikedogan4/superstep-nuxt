import { useCartStore } from '../stores/cartStore'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && useCartStore().items.length === 0) {
    return navigateTo('/sepet')
  }
})