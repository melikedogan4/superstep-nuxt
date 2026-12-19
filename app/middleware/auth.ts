import { useAuthStore } from '../stores/authStore'

export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.client && !useAuthStore().isAuthenticated) {
    return navigateTo({
      path: '/giris',
      query: { redirect: to.fullPath },
    })
  }
})