<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useProductStore } from '../../stores/productsStore'
import type { Banner } from '~/types'
import BaseButton from '../atoms/BaseButton.vue'

const productStore = useProductStore()
const banners = computed<Banner[]>(() => productStore.banners)
const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const fallbackBannerSvg =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1600 800%22%3E%3Crect width=%221600%22 height=%22800%22 fill=%22%23171717%22/%3E%3C/svg%3E'

function showSlide(index: number): void {
  const count = banners.value.length
  if (!count) return
  activeIndex.value = (index + count) % count
}

function startTimer(): void {
  if (timer) clearInterval(timer)
  timer = setInterval(() => showSlide(activeIndex.value + 1), 6000)
}

function onImageError(event: Event): void {
  if (event.target instanceof HTMLImageElement) {
    event.target.src = fallbackBannerSvg
  }
}

onMounted(startTimer)
onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section class="relative isolate min-h-[480px] overflow-hidden bg-neutral-900 text-white sm:min-h-[560px] lg:min-h-[650px]" aria-label="Kampanyalar">
    <article v-for="(banner, index) in banners" :key="banner.id" v-show="activeIndex === index" class="absolute inset-0">
      <img :src="banner.image" :alt="banner.alt" class="absolute inset-0 size-full object-cover" @error="onImageError" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent"></div>
      <div class="relative mx-auto flex h-full min-h-[480px] max-w-[1440px] items-center px-6 py-16 sm:min-h-[560px] sm:px-10 lg:min-h-[650px] lg:px-16">
        <div class="max-w-xl">
          <p class="text-xs font-black uppercase tracking-[0.2em] text-white/75">{{ banner.eyebrow }}</p>
          <h1 class="mt-4 text-4xl font-black uppercase leading-[1.05] sm:text-6xl">{{ banner.title }}</h1>
          <p class="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">{{ banner.subtitle }}</p>
          <RouterLink :to="banner.href" class="mt-8 inline-flex">
            <BaseButton variant="secondary" class="!border-white !bg-white !text-black hover:!bg-neutral-100">{{ banner.ctaLabel || 'Keşfet' }}</BaseButton>
          </RouterLink>
        </div>
      </div>
    </article>
    <div v-if="banners.length" class="absolute bottom-5 right-5 flex items-center gap-3 sm:bottom-8 sm:right-10 lg:right-16">
      <span class="min-w-[58px] text-right text-xs font-bold tabular-nums">{{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(banners.length).padStart(2, '0') }}</span>
      <button type="button" class="grid size-10 place-items-center border border-white/60 hover:bg-white hover:text-black" aria-label="Önceki kampanya" @click="showSlide(activeIndex - 1); startTimer()"><ChevronLeft :size="19" /></button>
      <button type="button" class="grid size-10 place-items-center border border-white/60 hover:bg-white hover:text-black" aria-label="Sonraki kampanya" @click="showSlide(activeIndex + 1); startTimer()"><ChevronRight :size="19" /></button>
    </div>
  </section>
</template>