<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '~/types'
import ProductCard from '../molecules/ProductCard.vue'

const props = withDefaults(defineProps<{
  favoriteIds?: string[]
  products?: Product[]
}>(), {
  favoriteIds: () => [],
  products: () => [],
})

const lookProducts = computed<Product[]>((): Product[] => props.products.filter((product: Product): boolean => ['nike-air-force-1-07', 'nike-club-fleece-hoodie', 'new-balance-logo-cap'].includes(product.slug)))
const emit = defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [product: Product]
}>()

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 1000%22%3E%3Crect width=%22800%22 height=%221000%22 fill=%22%23dddddd%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="bg-neutral-100 py-12 sm:py-16">
    <div class="mx-auto max-w-[1440px] px-5 sm:px-8">
      <header class="mb-6 flex items-end justify-between gap-4">
        <div><p class="text-xs font-bold uppercase text-rose-600">Superlife stil seçkisi</p><h2 class="mt-2 text-2xl font-black uppercase sm:text-3xl">Kombinlerle Tarzını Yarat</h2></div>
        <RouterLink to="/trend-modeller" class="hidden text-xs font-bold uppercase underline underline-offset-4 sm:block">Stili Keşfet</RouterLink>
      </header>
      <div class="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        <RouterLink to="/trend-modeller" class="group relative min-h-[420px] overflow-hidden bg-neutral-300 sm:min-h-[560px]">
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85" alt="Şehir stilinde günlük kombin" class="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" @error="handleImageError" />
          <span class="absolute bottom-5 left-5 bg-white px-4 py-3 text-xs font-black uppercase">Günlük sokak stili</span>
        </RouterLink>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
          <ProductCard v-for="product in lookProducts" :key="product.id" :product="product" :favorite="favoriteIds.includes(product.id)" @toggle-favorite="emit('toggle-favorite', $event)" @add-to-cart="emit('add-to-cart', $event)" />
        </div>
      </div>
    </div>
  </section>
</template>