<script setup lang="ts">
import { provide } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import AppHeader from '../components/organisms/AppHeader.vue'
import AppFooter from '../components/organisms/AppFooter.vue'
import CartDrawer from '../components/organisms/CartDrawer.vue'
import ToastContainer from '../components/organisms/ToastContainer.vue'
import AddressModal from '../components/organisms/AddressModal.vue'
import QuickViewModal from '../components/organisms/QuickViewModal.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const uiStore = useUiStore()

provide<() => void>('openCartDrawer', (): void => uiStore.openCartDrawer())

const accountLinks = [
  { label: 'Hesabım', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlarim' },
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black">
    <AppHeader :cart-count="cart.itemCount" :favorite-count="favorites.favorites.length" @open-cart="uiStore.openCartDrawer()" />
    <main class="mx-auto grid w-full max-w-[1440px] flex-1 gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside class="h-fit border-y border-neutral-200 lg:border">
        <h1 class="border-b border-neutral-200 px-4 py-4 text-lg font-black uppercase">Hesabım</h1>
        <nav class="grid sm:grid-cols-2 lg:grid-cols-1" aria-label="Hesap menüsü">
          <NuxtLink v-for="link in accountLinks" :key="link.to" :to="link.to" class="border-b border-neutral-100 px-4 py-3 text-xs font-bold uppercase hover:bg-neutral-100">{{ link.label }}</NuxtLink>
        </nav>
      </aside>
      <section class="min-w-0"><slot /></section>
    </main>
    <AppFooter />
    <CartDrawer v-model="uiStore.cartDrawerOpen" :cart="cart" :favorites="favorites" />
    <ToastContainer />
    <AddressModal />
    <QuickViewModal />
  </div>
</template>