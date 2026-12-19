<script setup lang="ts">
import { Heart, Plus } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Product } from '~/types'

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

const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
</script>

<template>
  <article class="w-[min(68vw,220px)] shrink-0 snap-start text-left sm:w-[220px]">
    <div class="relative aspect-square overflow-hidden rounded-xl bg-[#f7f7f7]">
      <RouterLink :to="`/urun/${product.slug}`" class="block size-full">
        <img :src="product.images[0]?.url" :alt="`${product.brand} ${product.name}`" class="size-full object-contain p-3" />
      </RouterLink>
      <span v-if="product.discountRate" class="absolute left-2 top-2 bg-rose-600 px-2 py-1 text-[10px] font-bold text-white">%{{ product.discountRate }}</span>
      <button type="button" class="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white" :aria-label="favorite ? 'Favoriden çıkar' : 'Favoriye ekle'" :aria-pressed="favorite" @click="emit('toggle-favorite', product)"><Heart :size="17" :fill="favorite ? 'currentColor' : 'none'" /></button>
      <span class="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold">{{ product.colors.length }} renk</span>
      <button type="button" class="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-black text-white hover:bg-neutral-700" :aria-label="`${product.name} sepete ekle`" @click="emit('add-to-cart', product)"><Plus :size="19" /></button>
    </div>
    <div class="pt-3">
      <p class="text-[10px] font-bold uppercase tracking-wide text-neutral-500">{{ product.brand }}</p>
      <RouterLink :to="`/urun/${product.slug}`" class="mt-1 block min-h-10 text-xs leading-5 text-neutral-800">{{ product.name }}</RouterLink>
      <div class="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span class="text-sm font-bold" :class="product.discountRate ? 'text-rose-600' : 'text-black'">{{ currency.format(product.price) }}</span>
        <span v-if="product.originalPrice > product.price" class="text-xs text-neutral-400 line-through">{{ currency.format(product.originalPrice) }}</span>
      </div>
      <p v-if="product.lowestPrice10Days" class="mt-1 text-[10px] font-semibold leading-4 text-rose-600">Son 10 Günün En Düşük Fiyatı</p>
    </div>
  </article>
</template>
