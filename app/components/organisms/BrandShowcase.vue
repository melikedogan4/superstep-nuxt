<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

interface DiscountBrandCard {
  brand: string
  caption: string
  to: string
  image: string
}

const brands: DiscountBrandCard[] = [
  {
    "brand": "Puma",
    "caption": "%50'ye Varan İndirim",
    "to": "/marka/puma",
    "image": "/images/home/brands/puma.jpg"
  },
  {
    "brand": "Vans",
    "caption": "%50'ye Varan İndirim",
    "to": "/marka/vans",
    "image": "/images/home/brands/vans.jpg"
  },
  {
    "brand": "Skechers",
    "caption": "%30'a Varan İndirim",
    "to": "/marka/skechers",
    "image": "/images/home/brands/skechers.jpg"
  },
  {
    "brand": "Lacoste",
    "caption": "Avantajlı Fiyatlar",
    "to": "/marka/lacoste",
    "image": "/images/home/brands/lacoste.jpg"
  },
  {
    "brand": "United4",
    "caption": "%50'ye Varan İndirim",
    "to": "/marka/united4",
    "image": "/images/home/brands/united4.jpg"
  },
  {
    "brand": "Nike",
    "caption": "%50'ye Varan İndirim",
    "to": "/marka/nike",
    "image": "/images/home/brands/nike.jpg"
  },
  {
    "brand": "Converse",
    "caption": "%40'a Varan İndirim",
    "to": "/marka/converse",
    "image": "/images/home/brands/converse.jpg"
  }
]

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
  el.scrollBy({ left: Math.round(el.clientWidth * 0.72) * dir, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
})
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-12">
    <h2 class="text-[24px] font-semibold tracking-tight text-neutral-950 sm:text-[28px]">
      İndirimli Markalar
    </h2>

    <div class="relative mt-5">
      <div
        ref="trackRef"
        class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
        @scroll="updateArrows"
      >
        <RouterLink
          v-for="item in brands"
          :key="item.brand"
          :to="item.to"
          class="group block w-[45vw] shrink-0 sm:w-[calc((100%-36px)/3.35)] lg:w-[calc((100%-64px)/4.45)]"
        >
          <div class="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
            <img
              :src="item.image"
              :alt="item.brand + ' ' + item.caption"
              loading="lazy"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <p class="mt-2.5 text-center text-[13px] font-bold tracking-tight text-neutral-950 sm:mt-3 sm:text-[15px] lg:text-[18px]">
            {{ item.caption }}
          </p>
        </RouterLink>
      </div>

      <button
        v-if="canScrollLeft"
        type="button"
        aria-label="Önceki markalar"
        class="absolute left-3 top-[calc(50%-20px)] z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black sm:grid"
        @click="scrollByDir(-1)"
      >
        <ArrowLeft :size="16" :stroke-width="1.8" />
      </button>

      <button
        v-if="canScrollRight"
        type="button"
        aria-label="Sonraki markalar"
        class="absolute right-3 top-[calc(50%-20px)] z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black sm:grid"
        @click="scrollByDir(1)"
      >
        <ArrowRight :size="16" :stroke-width="1.8" />
      </button>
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
