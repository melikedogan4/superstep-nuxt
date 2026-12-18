<script setup>
import EmptyState from '../atoms/EmptyState.vue'
import ProductCard from '../molecules/ProductCard.vue'

defineProps({
  title: { type: String, default: '' },
  products: { type: Array, default: () => [] },
  viewAllTo: { type: String, default: '' },
  favoriteIds: { type: Array, default: () => [] },
})
const emit = defineEmits(['add-to-cart', 'toggle-favorite'])
</script>

<template>
  <section>
    <header v-if="title || viewAllTo" class="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-4">
      <h2 v-if="title" class="text-2xl font-black uppercase sm:text-3xl">{{ title }}</h2>
      <RouterLink v-if="viewAllTo" :to="viewAllTo" class="text-xs font-bold uppercase underline underline-offset-4">Tümünü Gör</RouterLink>
    </header>
    <EmptyState v-if="!products.length" title="Aradığın ürün bulunamadı" description="Filtrelerini değiştirebilir veya tüm ürünleri inceleyebilirsin." />
    <div v-else class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10">
      <ProductCard v-for="product in products" :key="product.id" :product="product" :favorite="favoriteIds.includes(product.id)" @toggle-favorite="emit('toggle-favorite', $event)" @add-to-cart="emit('add-to-cart', $event)" />
    </div>
  </section>
</template>