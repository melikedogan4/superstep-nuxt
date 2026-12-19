<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Product } from '~/types'
import BaseBadge from '../atoms/BaseBadge.vue'
import ColorSwatch from '../atoms/ColorSwatch.vue'
import PriceTag from '../atoms/PriceTag.vue'

withDefaults(defineProps<{
  product: Product
  favorite?: boolean
}>(), {
  favorite: false,
})

const emit = defineEmits<{
  'toggle-favorite': [product: Product]
  'add-to-cart': [product: Product]
}>()

function handleImageError(event: Event, fallback?: string): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement && fallback) target.src = fallback
}
</script>

<template>
  <article class="group min-w-0">
    <div class="relative overflow-hidden bg-neutral-100">
      <RouterLink :to="`/urun/${product.slug}`" class="block aspect-[4/5]" :aria-label="`${product.brand} ${product.name} ürün detayını görüntüle`">
        <img :src="product.images[0]?.url" :alt="`${product.brand} ${product.name}`" class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" @error="handleImageError($event, product.images[0]?.fallback)" />
      </RouterLink>
      <div class="absolute left-2 top-2 flex flex-col items-start gap-1">
        <BaseBadge v-if="product.isNew" variant="new" />
        <BaseBadge v-else-if="product.discountRate" variant="discount" :label="`%${product.discountRate} indirim`" />
      </div>
      <button type="button" class="absolute right-2 top-2 grid size-9 place-items-center bg-white/95 text-black hover:bg-white" :aria-label="favorite ? 'Favorilerimden çıkar' : 'Favorilerime ekle'" :aria-pressed="favorite" @click="emit('toggle-favorite', product)">
        <Heart :size="19" :fill="favorite ? 'currentColor' : 'none'" :stroke-width="1.8" />
      </button>
    </div>
    <div class="space-y-2 py-3">
      <RouterLink :to="`/urun/${product.slug}`" class="block">
        <span class="block text-xs font-bold uppercase tracking-wider">{{ product.brand }}</span>
        <span class="mt-1 block truncate text-sm text-neutral-700">{{ product.name }}</span>
      </RouterLink>
      <div class="flex min-h-8 items-center gap-1">
        <ColorSwatch v-for="color in product.colors.slice(0, 4)" :key="color.hex" :color="color.hex" :label="color.name" class="!size-7" />
        <span v-if="product.colors.length > 4" class="ml-1 text-xs text-neutral-500">+{{ product.colors.length - 4 }}</span>
      </div>
      <PriceTag :price="product.price" :original-price="product.originalPrice" :discount-rate="product.discountRate" />
      <button type="button" class="w-full border border-black py-2 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-black hover:text-white" @click="emit('add-to-cart', product)">Sepete ekle</button>
    </div>
  </article>
</template>