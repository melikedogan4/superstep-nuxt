<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '~/types'

withDefaults(defineProps<{
  products?: Product[]
}>(), {
  products: () => [],
})

type TrendTab = 'ugg' | 'salomon'
const activeTab = ref<TrendTab>('ugg')
const startIndex = ref<number>(0)

interface TrendItem {
  id: string
  brand: string
  name: string
  image: string
  to: string
}

interface TabConfig {
  label: string
  eyebrow: string
  title: string
  subtitle: string
  ctaTo: string
  heroVideo: string
  items: TrendItem[]
}

const tabConfigs: Record<TrendTab, TabConfig> = {
  ugg: {
    label: 'UGG',
    eyebrow: 'UGG',
    title: 'Sıcaklık ve Tarz',
    subtitle: 'Stilini Adımlarına Yansıt',
    ctaTo: '/marka/ugg',
    heroVideo: '/images/catalog/trend-ugg-video.mp4',
    items: [
      { id: 'ugg-1', brand: 'UGG', name: 'Tazz II', image: '/images/catalog/trend-ugg-1.jpg', to: '/marka/ugg' },
      { id: 'ugg-2', brand: 'UGG', name: 'Tazz II', image: '/images/catalog/trend-ugg-2.jpg', to: '/marka/ugg' },
      { id: 'ugg-3', brand: 'UGG', name: 'Classic Micro', image: '/images/catalog/trend-ugg-3.jpg', to: '/marka/ugg' },
      { id: 'ugg-4', brand: 'UGG', name: 'Classic Ultra Mini', image: '/images/catalog/trend-ugg-4.jpg', to: '/marka/ugg' },
      { id: 'ugg-5', brand: 'UGG', name: 'Classic Ultra Mini', image: '/images/catalog/trend-ugg-5.jpg', to: '/marka/ugg' },
      { id: 'ugg-6', brand: 'UGG', name: 'Classic Ultra Mini Platform', image: '/images/catalog/trend-ugg-6.jpg', to: '/marka/ugg' },
    ],
  },
  salomon: {
    label: 'Salomon',
    eyebrow: 'SALOMON',
    title: 'Her Koşulda Yanında',
    subtitle: 'Stilini Tamamla',
    ctaTo: '/marka/salomon',
    heroVideo: '/images/catalog/trend-salomon-video.mp4',
    items: [
      { id: 'sal-1', brand: 'Salomon', name: 'XT-Whisper Nocturne Vision', image: '/images/catalog/trend-salomon-1.jpg', to: '/marka/salomon' },
      { id: 'sal-2', brand: 'Salomon', name: 'XT-Whisper', image: '/images/catalog/trend-salomon-2.jpg', to: '/marka/salomon' },
      { id: 'sal-3', brand: 'Salomon', name: 'XT-6 Gore Tex', image: '/images/catalog/trend-salomon-3.jpg', to: '/marka/salomon' },
      { id: 'sal-4', brand: 'Salomon', name: 'Supercross 4 Gore-Tex', image: '/images/catalog/trend-salomon-4.jpg', to: '/marka/salomon' },
      { id: 'sal-5', brand: 'Salomon', name: 'XA Pro 3D V9', image: '/images/catalog/trend-salomon-5.jpg', to: '/marka/salomon' },
      { id: 'sal-6', brand: 'Salomon', name: 'Xt-6 Protective', image: '/images/catalog/trend-salomon-6.jpg', to: '/marka/salomon' },
    ],
  },
}

const currentConfig = computed<TabConfig>((): TabConfig => tabConfigs[activeTab.value])

const visibleItems = computed<TrendItem[]>((): TrendItem[] =>
  currentConfig.value.items.slice(startIndex.value, startIndex.value + 4)
)

function selectTab(tab: TrendTab): void {
  activeTab.value = tab
  startIndex.value = 0
}

function nextItems(): void {
  const maxStart = Math.max(0, currentConfig.value.items.length - 4)
  startIndex.value = startIndex.value >= maxStart ? 0 : startIndex.value + 1
}
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-14">
    <div class="mb-6 flex items-center justify-between gap-4">
      <h2 class="text-2xl font-black sm:text-3xl">Sezonun Trend Koleksiyonları</h2>
      <div class="flex items-center gap-6 text-sm font-bold">
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="activeTab === 'ugg' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="selectTab('ugg')"
        >
          UGG
        </button>
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="activeTab === 'salomon' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="selectTab('salomon')"
        >
          Salomon
        </button>
      </div>
    </div>

    <!-- Tam genislikte tek canli video (kendi dogal oraninda, sifir kirpma) -->
    <RouterLink
      :to="currentConfig.ctaTo"
      class="block overflow-hidden rounded-2xl bg-neutral-100"
    >
      <video
        :key="currentConfig.heroVideo"
        :src="currentConfig.heroVideo"
        autoplay
        loop
        muted
        playsinline
        class="block h-auto w-full"
      />
    </RouterLink>

    <!-- Alt satir: Solda baslik/CTA, sagda kaydirmali 4'lu (toplam 6) gercek urun kartlari -->
    <div class="mt-6 grid grid-cols-1 items-center gap-6 sm:mt-8 sm:grid-cols-[195px_minmax(0,1fr)] md:grid-cols-[225px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)]">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">{{ currentConfig.eyebrow }}</p>
        <h3 class="mt-2 text-2xl font-black text-neutral-950 sm:text-[28px]">{{ currentConfig.title }}</h3>
        <p class="mt-2 text-sm text-neutral-600">{{ currentConfig.subtitle }}</p>
        <RouterLink
          :to="currentConfig.ctaTo"
          class="mt-6 inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
        >
          Koleksiyonu Keşfet
        </RouterLink>
      </div>

      <div class="relative">
        <div class="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth pb-1 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0">
          <RouterLink
            v-for="item in visibleItems"
            :key="item.id"
            :to="item.to"
            class="group block w-[56vw] shrink-0 sm:w-[calc((100%-14px)/2)] lg:w-auto"
          >
            <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-3">
              <img
                :src="item.image"
                :alt="`${item.brand} ${item.name}`"
                class="size-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p class="mt-3 text-sm font-bold text-neutral-950">{{ item.brand }}</p>
            <p class="mt-0.5 line-clamp-1 text-xs text-neutral-600">{{ item.name }}</p>
          </RouterLink>
        </div>

        <button
          type="button"
          aria-label="Sonraki modeller"
          class="absolute right-2 top-[38%] flex size-9 cursor-pointer items-center justify-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md transition-transform hover:scale-105 lg:rounded-full"
          @click="nextItems"
        >
          →
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
