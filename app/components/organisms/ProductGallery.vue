<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ChevronDown, ChevronUp } from 'lucide-vue-next'
import type { ProductImage } from '~/types'

interface GallerySlide {
  id: string
  url: string
  fallback?: string
  alt: string
  imgStyle?: Record<string, string>
}

const props = withDefaults(defineProps<{
  images?: ProductImage[]
  productName?: string
  cartDiscountRate?: number
}>(), {
  images: () => [],
  productName: 'Ürün',
  cartDiscountRate: 0,
})

const activeIndex = ref<number>(0)
const thumbsRef = ref<HTMLElement | null>(null)

const fallbackSvg =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 800%22%3E%3Crect width=%22800%22 height=%22800%22 fill=%22%23f6f6f6%22/%3E%3Cpath d=%22M190 480h420l-55 80H245z%22 fill=%22%23111%22/%3E%3C/svg%3E'

const slides = computed<GallerySlide[]>(() => {
  if (!props.images.length) {
    return [{ id: 'fallback-0', url: fallbackSvg, alt: props.productName }]
  }

  if (props.images.length >= 2) {
    return props.images.map((img, i) => ({
      id: 'real-' + i + '-' + img.url,
      url: img.url,
      fallback: img.fallback,
      alt: img.alt || props.productName,
    }))
  }

  const base = props.images[0]
  const views: { label: string; style?: Record<string, string> }[] = [
    { label: 'Yan profil' },
    { label: 'Karşı profil', style: { transform: 'scaleX(-1)' } },
    { label: 'Ön detay', style: { transform: 'scale(1.28)', transformOrigin: '24% 62%' } },
    { label: 'Topuk detay', style: { transform: 'scale(1.28)', transformOrigin: '78% 60%' } },
    { label: 'Üst görünüm', style: { transform: 'scale(1.22)', transformOrigin: '50% 34%' } },
    { label: 'Taban detay', style: { transform: 'scale(1.25) scaleX(-1)', transformOrigin: '50% 74%' } },
  ]

  return views.map((v, i) => ({
    id: 'view-' + i + '-' + base.url,
    url: base.url,
    fallback: base.fallback,
    alt: (base.alt || props.productName) + ' - ' + v.label,
    imgStyle: v.style,
  }))
})

const activeSlide = computed<GallerySlide>(() => slides.value[activeIndex.value] ?? slides.value[0])

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
  }
)

function stepSlide(delta: number): void {
  const total = slides.value.length
  if (total <= 1) return
  activeIndex.value = (activeIndex.value + delta + total) % total
  if (thumbsRef.value) {
    thumbsRef.value.scrollBy({ top: delta * 82, behavior: 'smooth' })
  }
}

function handleImageError(event: Event, imageFallback?: string): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) {
    target.src = imageFallback || fallbackSvg
  }
}
</script>

<template>
  <div class="grid grid-cols-1 items-start gap-3 sm:grid-cols-[74px_minmax(0,1fr)] sm:gap-4">
    <!-- Sol Dikey Kucuk Gorseller + Yukari/Asagi Ok -->
    <div class="order-2 flex flex-row items-center gap-2 sm:order-1 sm:flex-col">
      <button
        type="button"
        aria-label="Önceki görsel"
        class="hidden size-6 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black sm:grid"
        @click="stepSlide(-1)"
      >
        <ChevronUp :size="16" :stroke-width="1.8" />
      </button>

      <div
        ref="thumbsRef"
        class="no-scrollbar flex max-w-full flex-row gap-2 overflow-x-auto sm:max-h-[490px] sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden"
      >
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="size-[64px] shrink-0 cursor-pointer overflow-hidden border bg-[#f6f6f6] p-1 transition-colors sm:size-[74px]"
          :class="activeIndex === index ? 'border-neutral-950' : 'border-transparent hover:border-neutral-300'"
          :aria-label="(index + 1) + '. ürün görseli'"
          :aria-pressed="activeIndex === index"
          @click="activeIndex = index"
        >
          <img
            :src="slide.url"
            :alt="''"
            class="size-full object-contain transition-transform duration-300"
            :style="slide.imgStyle"
            @error="handleImageError($event, slide.fallback)"
          />
        </button>
      </div>

      <button
        type="button"
        aria-label="Sonraki görsel"
        class="hidden size-6 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black sm:grid"
        @click="stepSlide(1)"
      >
        <ChevronDown :size="16" :stroke-width="1.8" />
      </button>
    </div>

    <!-- Ana Buyuk Gorsel Kutusu + Alt Noktalar -->
    <div class="order-1 flex flex-col bg-[#f6f6f6] sm:order-2">
      <div class="relative flex h-[380px] w-full items-center justify-center overflow-hidden p-5 sm:h-[520px] sm:p-10 lg:h-[555px]">
        <span
          v-if="cartDiscountRate > 0"
          class="absolute left-4 top-3.5 z-10 text-[11px] font-bold uppercase tracking-wide text-[#c8102e]"
        >
          SEPETTE EK %{{ cartDiscountRate }} İNDİRİM
        </span>

        <img
          :src="activeSlide.url"
          :alt="activeSlide.alt"
          class="max-h-full max-w-full object-contain transition-transform duration-300"
          :style="activeSlide.imgStyle"
          @error="handleImageError($event, activeSlide.fallback)"
        />
      </div>

      <div
        v-if="slides.length > 1"
        class="flex items-center justify-center gap-3 pb-4 pt-1"
      >
        <button
          v-for="(slide, idx) in slides"
          :key="'dot-' + slide.id"
          type="button"
          :aria-label="(idx + 1) + '. görsele geç'"
          class="cursor-pointer rounded-full transition-all"
          :class="activeIndex === idx ? 'size-[6px] bg-neutral-950' : 'size-[5px] bg-neutral-300 hover:bg-neutral-500'"
          @click="activeIndex = idx"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
