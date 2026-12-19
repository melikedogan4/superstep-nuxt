<script setup lang="ts">
import { provide } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import AppHeader from '../components/organisms/AppHeader.vue'
import AppFooter from '../components/organisms/AppFooter.vue'
import CartDrawer from '../components/organisms/CartDrawer.vue'
import ToastContainer from '../components/organisms/ToastContainer.vue'
import LoginModal from '../components/organisms/LoginModal.vue'
import QuickViewModal from '../components/organisms/QuickViewModal.vue'
import AddressModal from '../components/organisms/AddressModal.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const uiStore = useUiStore()

provide<() => void>('openCartDrawer', (): void => uiStore.openCartDrawer())
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black">
    <AppHeader :cart-count="cart.itemCount" :favorite-count="favorites.favorites.length" @open-cart="uiStore.openCartDrawer()" />
    <main class="flex-1"><slot /></main>
    <AppFooter />
    <CartDrawer v-model="uiStore.cartDrawerOpen" :cart="cart" :favorites="favorites" />
    <ToastContainer />
    <LoginModal />
    <QuickViewModal />
    <AddressModal />
  </div>
</template>