<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Plus } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Product } from '~/types'

type ExtendedProduct = Product & {
  isBestseller?: boolean
  cartDiscountRate?: number
  cartDiscountNoEk?: boolean
  advantageousPrice?: boolean
}

const props = withDefaults(defineProps<{
  product: Product
  favorite?: boolean
}>(), {
  favorite: false,
})

const emit = defineEmits<{
  'toggle-favorite': [product: Product]
  'add-to-cart': [product: Product]
}>()

const ext = computed<ExtendedProduct>(() => props.product as ExtendedProduct)
const numFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 })
const formatPrice = (value: number): string => `${numFormat.format(value)} TL`

const cartDiscountRate = computed<number>(() => {
  if (typeof ext.value.cartDiscountRate === 'number') return ext.value.cartDiscountRate
  return 0
})

const cartDiscountPrice = computed<number>(() =>
  Math.floor(props.product.price * (1 - cartDiscountRate.value / 100))
)

const filledStars = computed<number>(() => Math.round(props.product.rating || 0))
</script>

<template>
  <article class="group min-w-0 text-left">
    <div class="relative aspect-square overflow-hidden bg-[#f5f5f5]">
      <RouterLink :to="`/urun/${product.slug}`" class="block size-full">
        <img
          :src="product.images[0]?.url"
          :alt="`${product.brand} ${product.name}`"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </RouterLink>

      <span
        v-if="ext.isBestseller"
        class="absolute left-2.5 top-2.5 bg-[#d71920] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
      >
        BESTSELLER
      </span>

      <button
        type="button"
        class="absolute right-2.5 top-2.5 grid size-8 cursor-pointer place-items-center text-neutral-900 transition-transform hover:scale-110"
        :aria-label="favorite ? 'Favoriden çıkar' : 'Favoriye ekle'"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', product)"
      >
        <Heart :size="19" :stroke-width="1.6" :fill="favorite ? 'currentColor' : 'none'" />
      </button>

      <span
        v-if="product.colors.length > 1"
        class="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 shadow-xs"
      >
        <span class="size-3 rounded-full bg-gradient-to-tr from-rose-500 via-amber-400 to-sky-500" />
        {{ product.colors.length }}
      </span>

      <button
        type="button"
        class="absolute bottom-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-700"
        :aria-label="`${product.name} sepete ekle`"
        @click="emit('add-to-cart', product)"
      >
        <Plus :size="17" />
      </button>
    </div>

    <div class="pt-3">
      <p class="text-xs font-bold text-neutral-950">{{ product.brand }}</p>
      <RouterLink
        :to="`/urun/${product.slug}`"
        class="mt-0.5 line-clamp-2 text-xs leading-4 text-neutral-600 hover:text-black"
      >
        {{ product.name }}
      </RouterLink>

      <div v-if="product.rating > 0 && product.reviewCount > 0" class="mt-1 flex items-center gap-1 text-[11px]">
        <span class="font-medium text-neutral-700">{{ product.rating.toFixed(1) }}</span>
        <span class="flex items-center text-[11px] leading-none tracking-tighter" aria-hidden="true">
          <span
            v-for="star in 5"
            :key="star"
            :class="star <= filledStars ? 'text-[#d71920]' : 'text-neutral-300'"
          >★</span>
        </span>
        <span class="text-neutral-500">({{ product.reviewCount }})</span>
      </div>

      <div class="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span v-if="product.discountRate" class="text-[11px] font-bold text-rose-600">
          ▾ %{{ product.discountRate }}
        </span>
        <span v-if="product.originalPrice > product.price" class="text-xs text-neutral-400 line-through">
          {{ formatPrice(product.originalPrice) }}
        </span>
        <span
          class="text-sm font-bold"
          :class="product.discountRate && !cartDiscountRate ? 'text-rose-600' : 'text-neutral-950'"
        >
          {{ formatPrice(product.price) }}
        </span>
      </div>

      <p
        v-if="product.lowestPrice10Days"
        class="mt-1 flex items-center gap-1 text-[10px] font-medium leading-4 text-rose-600"
      >
        <svg
          class="size-3 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M2 5l4 4 3-3 5 5" />
          <path d="M10.5 11H14V7.5" />
        </svg>
        <span>Son 10 Günün En Düşük Fiyatı</span>
      </p>

      <p
        v-else-if="ext.advantageousPrice"
        class="mt-1 flex items-center gap-1 text-[10px] font-medium leading-4 text-rose-600"
      >
        <svg
          class="size-3 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M2 5l4 4 3-3 5 5" />
          <path d="M10.5 11H14V7.5" />
        </svg>
        <span>Avantajlı Fiyat</span>
      </p>

      <p v-if="cartDiscountRate > 0" class="mt-1 text-[11px] font-semibold leading-4 text-neutral-900">
        {{ product.discountRate && !ext.cartDiscountNoEk ? `SEPETTE EK %${cartDiscountRate} İNDİRİM :` : `SEPETTE %${cartDiscountRate} İNDİRİM :` }}
        <span class="font-bold text-rose-600">{{ formatPrice(cartDiscountPrice) }}</span>
      </p>
    </div>
  </article>
</template>
