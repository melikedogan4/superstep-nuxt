<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import type { Product, ProductSize } from '~/types'
import { useCartStore } from '../../stores/cartStore'
import { useUiStore } from '../../stores/uiStore'
import { useToast } from '../../composables/useToast'
import BaseButton from '../atoms/BaseButton.vue'
import PriceTag from '../atoms/PriceTag.vue'
import RatingStars from '../atoms/RatingStars.vue'
import SizeSelector from '../molecules/SizeSelector.vue'

const uiStore = useUiStore()
const cartStore = useCartStore()
const toast = useToast()
const dialogRef = ref<HTMLElement | null>(null)
const product = computed<Product | null>((): Product | null => uiStore.quickViewProduct)
const selectedSize = ref<ProductSize['size'] | null>(null)

watch((): Product | null => uiStore.quickViewProduct, (nextProduct: Product | null): void => {
  selectedSize.value = nextProduct?.sizes.find((size: ProductSize): boolean => size.stock > 0)?.size ?? null
  if (nextProduct) void nextTick(() => dialogRef.value?.focus())
})

function closeModal(): void {
  uiStore.closeQuickView()
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && uiStore.quickViewProduct) closeModal()
}

function handleImageError(event: Event): void {
  const target = event.currentTarget
  const fallback = product.value?.images[0]?.fallback
  if (target instanceof HTMLImageElement && fallback) target.src = fallback
}

function addSelectedSizeToCart(): void {
  const selectedProduct = product.value
  const size = selectedSize.value
  if (!selectedProduct) return
  if (size === null) {
    toast.error('Lütfen bir beden seçin.')
    return
  }

  cartStore.addItem(selectedProduct, size)
  closeModal()
  uiStore.openCartDrawer()
  toast.success('Ürün sepete eklendi.')
}

onMounted((): void => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted((): void => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="product" class="fixed inset-0 z-[85] grid place-items-center overflow-y-auto bg-black/55 p-4" @click.self="closeModal">
      <section ref="dialogRef" class="relative my-auto grid w-full max-w-3xl gap-6 bg-white p-5 text-black shadow-2xl sm:grid-cols-2 sm:p-7" role="dialog" aria-modal="true" :aria-labelledby="`quick-view-title-${product.id}`" tabindex="-1">
        <button type="button" class="absolute right-3 top-3 z-10 grid size-9 place-items-center bg-white" aria-label="Hızlı görünümü kapat" @click="closeModal"><X :size="20" /></button>
        <div class="aspect-[4/5] overflow-hidden bg-neutral-100">
          <img :src="product.images[0]?.url" :alt="`${product.brand} ${product.name}`" class="size-full object-cover" @error="handleImageError" />
        </div>
        <div class="flex flex-col justify-center py-2 sm:pr-5">
          <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">{{ product.brand }}</p>
          <h2 :id="`quick-view-title-${product.id}`" class="mt-2 text-xl font-black uppercase">{{ product.name }}</h2>
          <div class="mt-3"><RatingStars :rating="product.rating" :count="product.reviewCount" /></div>
          <div class="mt-4"><PriceTag :price="product.price" :original-price="product.originalPrice" :discount-rate="product.discountRate" /></div>
          <div class="mt-6">
            <p class="mb-3 text-xs font-bold uppercase">Beden / Numara</p>
            <SizeSelector v-model="selectedSize" :sizes="product.sizes" />
          </div>
          <BaseButton class="mt-6 w-full" @click="addSelectedSizeToCart">Sepete Ekle</BaseButton>
          <RouterLink :to="`/urun/${product.slug}`" class="mt-4 text-center text-xs font-bold uppercase underline underline-offset-4" @click="closeModal">Ürün Detayına Git</RouterLink>
        </div>
      </section>
    </div>
  </Teleport>
</template>