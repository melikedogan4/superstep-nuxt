<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { Product } from '~/types'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'
import ProductCard from '../components/molecules/ProductCard.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

await useAsyncData('house-of-superstep-products', async (): Promise<Product[]> => {
  await productStore.loadProducts()
  return productStore.products
})

applyPageSeo({
  title: 'House of SuperStep | Sokak Kültürü, Giyim ve İkonik Sneaker',
  description: 'Sokak stiline benzersiz dokunuşlar yapan sneaker, giyim ve aksesuar koleksiyonlarını House of SuperStep dünyasında keşfet.',
  ogTitle: 'House of SuperStep | Sokak Stili',
  ogDescription: 'Şehir kültürü, tasarım sneaker ve sokak giyimi bir arada.',
})

type HosTab = 'all' | 'giyim' | 'sneaker' | 'aksesuar'
const activeTab = ref<HosTab>('all')

const tabOptions: { key: HosTab; label: string }[] = [
  { key: 'all', label: 'Öne Çıkanlar' },
  { key: 'giyim', label: 'Sokak Giyimi' },
  { key: 'sneaker', label: 'İkonik Sneaker' },
  { key: 'aksesuar', label: 'Aksesuar' },
]

const editorialCards = [
  { title: 'Ceket & Mont', subtitle: 'Kış sokak stili', image: '/images/catalog/mont-adidas-krem.jpg', to: '/kategori/mont' },
  { title: 'Sweatshirt', subtitle: 'Oversize & fleece', image: '/images/catalog/sweat-nike-tech.jpg', to: '/kategori/sweatshirt' },
  { title: 'İkonik Sneaker', subtitle: 'Samba, Dunk, 9060', image: '/images/catalog/adidas-samba-siyah.jpg', to: '/kategori/sneaker' },
  { title: 'Bere & Çanta', subtitle: 'Tamamlayıcı parçalar', image: '/images/catalog/cat-canta.jpg', to: '/kategori/canta' },
]

const curatedProducts = computed<Product[]>((): Product[] => {
  const all = productStore.products
  if (activeTab.value === 'giyim') {
    return all.filter((p: Product): boolean => ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(p.categorySlug)).slice(0, 8)
  }
  if (activeTab.value === 'sneaker') {
    return all.filter((p: Product): boolean => p.categorySlug === 'sneaker' && ['Nike', 'adidas', 'New Balance', 'Vans', 'Converse'].includes(p.brand)).slice(0, 8)
  }
  if (activeTab.value === 'aksesuar') {
    return all.filter((p: Product): boolean => ['bere', 'canta', 'aksesuar'].includes(p.categorySlug)).slice(0, 8)
  }
  return all.filter((p: Product): boolean => p.isFeatured || p.isNew).slice(0, 8)
})

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}

function toggleFavorite(product: Product): void {
  favorites.toggleFavorite(product)
}
</script>

<template>
  <div class="bg-white pb-14">
    <section class="mx-auto max-w-[1440px] space-y-5 px-5 pt-5 sm:px-8 sm:pt-7">
      <div class="grid items-center gap-6 overflow-hidden rounded-2xl bg-[#111111] p-6 text-white sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.22em] text-rose-500">HOUSE OF SUPERSTEP</p>
          <h1 class="mt-3 text-3xl font-black uppercase leading-tight sm:text-5xl">
            Sokak Kültürünün Buluşma Noktası.
          </h1>
          <p class="mt-4 max-w-xl text-sm leading-6 text-neutral-300">
            Şehrin ritmini yakalayan sneaker ikonları, katmanlı sokak giyimi ve seçili koleksiyonlar tek çatı altında.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <RouterLink to="/kategori/giyim" class="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase text-black transition-colors hover:bg-neutral-200">
              Giyim Koleksiyonu
            </RouterLink>
            <RouterLink to="/kategori/sneaker" class="rounded-full border border-white/40 px-6 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-white hover:text-black">
              Sneaker Seçkisi
            </RouterLink>
          </div>
        </div>
        <div class="overflow-hidden rounded-xl bg-neutral-900">
          <img src="/images/catalog/look-kombin.jpg" alt="House of SuperStep Sokak Stili" class="aspect-[4/4.3] w-full object-cover object-top" />
        </div>
      </div>

      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-newdrop.jpg" alt="House of SuperStep Yeni Gelenler" class="block h-auto w-full" />
      </RouterLink>

      <div class="grid grid-cols-2 gap-4 pt-2 lg:grid-cols-4">
        <RouterLink
          v-for="card in editorialCards"
          :key="card.title"
          :to="card.to"
          class="group block overflow-hidden rounded-2xl bg-[#f5f5f5]"
        >
          <div class="aspect-square overflow-hidden p-3">
            <img :src="card.image" :alt="card.title" class="size-full object-contain transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div class="bg-white px-4 py-3 text-center">
            <p class="text-sm font-black uppercase text-neutral-950">{{ card.title }}</p>
            <p class="mt-0.5 text-xs text-neutral-500">{{ card.subtitle }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
        <h2 class="text-2xl font-black sm:text-3xl">House of SuperStep Seçkisi</h2>
        <div class="flex flex-wrap items-center gap-5 text-sm font-bold">
          <button
            v-for="tab in tabOptions"
            :key="tab.key"
            type="button"
            class="cursor-pointer border-b-2 pb-1 transition-colors"
            :class="activeTab === tab.key ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
        <ProductCard
          v-for="product in curatedProducts"
          :key="product.id"
          :product="product"
          :favorite="favorites.isFavorite(product.id)"
          @toggle-favorite="toggleFavorite"
          @add-to-cart="addToCart"
        />
      </div>
    </section>
  </div>
</template>
