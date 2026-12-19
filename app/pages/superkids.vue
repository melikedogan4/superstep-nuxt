<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '~/types'
import { useCatalogApi } from '../composables/useCatalogApi'
import { applyPageSeo } from '../composables/useSeo'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import EmptyState from '../components/atoms/EmptyState.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'
import SuperKidsProductCard from '../components/molecules/SuperKidsProductCard.vue'

const api = useCatalogApi()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const { data, pending, error } = await useAsyncData<Product[]>('superkids-products', async (): Promise<Product[]> => {
  const response = await api.getProducts({ gender: 'Çocuk', limit: 100 })
  return response.data
})

const products = computed<Product[]>((): Product[] => data.value ?? [])
const featuredProducts = computed<Product[]>((): Product[] => products.value.filter((product: Product): boolean => product.isFeatured).slice(0, 6))

applyPageSeo({
  title: 'SuperKids | Çocuk Ayakkabı ve Giyim | SuperStep',
  description: 'Çocuk sneaker, ayakkabı ve giyim koleksiyonlarını SuperKids dünyasında keşfet.',
  ogTitle: 'SuperKids | SuperStep',
  ogDescription: 'Çocuklara özel sneaker ve giyim seçkisi.',
})

function openQuickView(product: Product): void {
  uiStore.openQuickView(product)
}
</script>

<template>
  <div class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep küçük adımlar</p><h1 class="mt-2 text-3xl font-black uppercase">SuperKids</h1><p class="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">Çocukların enerjisine eşlik eden sneaker, ayakkabı ve giyim seçkisi.</p></header>
    <div v-if="pending" class="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"><ProductSkeletonCard v-for="index in 10" :key="index" /></div>
    <BaseAlert v-else-if="error" class="mt-7" type="error" title="Ürünler yüklenemedi">{{ error.message || 'SuperKids ürünleri alınamadı.' }}</BaseAlert>
    <EmptyState v-else-if="!products.length" class="mt-7" title="Şu an ürün bulunamadı" description="Yeni çocuk koleksiyonları yakında burada olacak." />
    <template v-else>
      <section v-if="featuredProducts.length" class="mt-7">
        <h2 class="mb-4 text-xl font-black uppercase">Öne Çıkanlar</h2>
        <div class="flex snap-x gap-4 overflow-x-auto pb-3">
          <SuperKidsProductCard v-for="product in featuredProducts" :key="product.id" :product="product" :favorite="favoritesStore.isFavorite(product.id)" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
        </div>
      </section>
      <section class="mt-10 border-t border-neutral-200 pt-7">
        <h2 class="mb-5 text-xl font-black uppercase">Çocuk Koleksiyonu</h2>
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <SuperKidsProductCard v-for="product in products" :key="product.id" :product="product" :favorite="favoritesStore.isFavorite(product.id)" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
        </div>
      </section>
    </template>
  </div>
</template>