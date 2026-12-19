import { useAuthStore } from '../stores/authStore'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && useAuthStore().isAuthenticated) {
    return navigateTo('/hesabim')
  }
})