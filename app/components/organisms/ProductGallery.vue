<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ProductImage } from '~/types'

const props = withDefaults(defineProps<{
  images?: ProductImage[]
  productName?: string
}>(), {
  images: () => [],
  productName: 'Ürün',
})
const activeIndex = ref<number>(0)
const activeImage = computed<ProductImage | undefined>(() => props.images[activeIndex.value])
watch((): ProductImage[] => props.images, (_images: ProductImage[]): void => { activeIndex.value = 0 })
const fallback = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 900%22%3E%3Crect width=%22800%22 height=%22900%22 fill=%22%23f5f5f5%22/%3E%3Cpath d=%22M190 520h420l-55 80H245z%22 fill=%22%23111%22/%3E%3C/svg%3E'

function handleImageError(event: Event, imageFallback?: string): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = imageFallback || fallback
}
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-[76px_1fr]">
    <div class="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:flex-col">
      <button v-for="(image, index) in images" :key="image.url" type="button" class="size-[68px] shrink-0 overflow-hidden border" :class="activeIndex === index ? 'border-black' : 'border-transparent'" :aria-label="`${index + 1}. ürün görseli`" :aria-pressed="activeIndex === index" @click="activeIndex = index"><img :src="image.url" :alt="''" class="size-full object-cover" @error="handleImageError($event, image.fallback)" /></button>
    </div>
    <div class="order-1 aspect-[4/5] overflow-hidden bg-neutral-100 sm:order-2"><img v-if="activeImage" :src="activeImage.url" :alt="productName" class="size-full object-cover" @error="handleImageError($event, activeImage.fallback)" /><img v-else :src="fallback" :alt="productName" class="size-full object-cover" /></div>
  </div>
</template>