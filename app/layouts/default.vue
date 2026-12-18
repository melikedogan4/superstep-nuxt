<script setup lang="ts">
import { onMounted, provide, ref } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import { useStoresStore } from '../stores/storesStore'
import AppHeader from '../components/organisms/AppHeader.vue'
import AppFooter from '../components/organisms/AppFooter.vue'
import CartDrawer from '../components/organisms/CartDrawer.vue'

const cartOpen = ref(false)
const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()
const storesStore = useStoresStore()

await useAsyncData('superstep-catalog-bootstrap', async () => {
  await Promise.all([productStore.loadCatalog(), storesStore.loadStores()])
  return true
})

onMounted(() => {
  if (!productStore.loaded) void productStore.loadCatalog()
  if (!storesStore.loaded) void storesStore.loadStores()
})

provide('openCartDrawer', () => {
  cartOpen.value = true
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black">
    <AppHeader :cart-count="cart.itemCount" :favorite-count="favorites.favorites.length" @open-cart="cartOpen = true" />
    <main class="flex-1"><slot /></main>
    <AppFooter />
    <CartDrawer v-model="cartOpen" :cart="cart" :favorites="favorites" />
  </div>
</template>