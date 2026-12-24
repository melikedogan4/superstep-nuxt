<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Plus, Sparkles } from 'lucide-vue-next'
import type { Product } from '~/types'
import { CART_LOOK_CARDS } from '../../data/cartShowcase'

withDefaults(defineProps<{
  favoriteIds?: string[]
  products?: Product[]
}>(), {
  favoriteIds: () => [],
  products: () => [],
})

defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [product: Product]
}>()

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

function updateArrows(): void {
  const el = trackRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollByDir(dir: 1 | -1): void {
  const el = trackRef.value
  if (!el) return
  el.scrollBy({ left: Math.round(el.clientWidth * 0.78) * dir, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
})
</script>

<template>
  <section class="bg-white py-4 sm:py-6">
    <div class="mx-auto max-w-[1440px] px-6 sm:px-9 lg:px-8">
      <h2 class="text-[24px] font-semibold tracking-tight text-neutral-950 sm:text-[28px]">
        Kombinlerle Tarzını Yarat
      </h2>

      <div class="relative mt-5">
        <div
          ref="trackRef"
          class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
          @scroll="updateArrows"
        >
          <RouterLink
            v-for="look in CART_LOOK_CARDS"
            :key="look.id"
            :to="look.to"
            class="group relative block aspect-[3840/4660] w-[72vw] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[calc((100%-24px)/2.25)] lg:w-[calc((100%-32px)/2.45)]"
          >
            <img
              :src="look.image"
              :alt="look.alt"
              loading="lazy"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <span
              class="absolute right-3.5 top-3.5 grid size-7 place-items-center text-neutral-600/80"
              aria-hidden="true"
            >
              <Sparkles :size="15" :stroke-width="1.6" />
            </span>

            <span
              v-for="(dot, dIdx) in look.hotspots"
              :key="dIdx"
              class="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-black/55 text-white shadow-md backdrop-blur-[1px] transition-transform group-hover:scale-110"
              :style="{ left: dot.x + '%', top: dot.y + '%' }"
              aria-hidden="true"
            >
              <Plus :size="12" :stroke-width="2.2" />
            </span>
          </RouterLink>
        </div>

        <button
          v-if="canScrollLeft"
          type="button"
          aria-label="Önceki kombinler"
          class="absolute left-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black sm:grid"
          @click="scrollByDir(-1)"
        >
          <ArrowLeft :size="16" :stroke-width="1.8" />
        </button>

        <button
          v-if="canScrollRight"
          type="button"
          aria-label="Sonraki kombinler"
          class="absolute right-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black sm:grid"
          @click="scrollByDir(1)"
        >
          <ArrowRight :size="16" :stroke-width="1.8" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
