import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/catalog')
fs.mkdirSync(outDir, { recursive: true })

const ASSETS = {
  // Canli oynayan videolar
  'trend-ugg-video.mp4': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/a6d2a8b9-cafd-4975-9df3-0a4c5a5cf45f.mp4',
  'trend-salomon-video.mp4': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/cfd555bc-3d51-4af7-bd22-dc999a206378.mp4',

  // UGG sag editoryal fotograf
  'trend-ugg-right.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/d320841c-3919-4b08-b78d-e5cd550dc90a_size1200x699_cropCenter.jpg',

  // UGG 6 gercek urun karti
  'trend-ugg-1.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1404bdb6-65fa-48de-976f-939a10a06978_size384x384_cropCenter.jpg',
  'trend-ugg-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1eeb2ef2-6df3-46b6-9bd3-73042c80b95a_size384x384_cropCenter.jpg',
  'trend-ugg-3.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/01b0a64d-91fc-448d-acb0-e474dfaa1c1a_size384x384_cropCenter.jpg',
  'trend-ugg-4.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/eb591c7a-0404-481b-a626-a849eef5c06c_size384x384_cropCenter.jpg',
  'trend-ugg-5.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/b7b276ee-fb3e-4101-aaf8-fe1a716619c6_size384x384_cropCenter.jpg',
  'trend-ugg-6.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/fe279aae-8724-4a53-af56-1c10465ee7b1_size384x384_cropCenter.jpg',

  // Salomon 6 gercek urun karti
  'trend-salomon-1.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/99ef36d7-42ee-49e5-b118-bbd93d0ee454_size384x384_cropCenter.jpg',
  'trend-salomon-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1329557c-3f4b-410f-97ef-b15e60a9421a_size384x384_cropCenter.jpg',
  'trend-salomon-3.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/b183f65c-5b2a-4735-a147-1b7cad95e932_size384x384_cropCenter.jpg',
  'trend-salomon-4.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/ceb61b28-5daa-44fe-8487-284668059ba2_size384x384_cropCenter.jpg',
  'trend-salomon-5.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/c2354cbf-f4e4-4f59-a8d6-e6cf5b075f8f_size384x384_cropCenter.jpg',
  'trend-salomon-6.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/c1449c61-4461-4b31-8367-52be84b42bd3_size384x384_cropCenter.jpg',
}

let ok = 0
for (const [filename, url] of Object.entries(ASSETS)) {
  const target = path.join(outDir, filename)
  if (fs.existsSync(target) && fs.statSync(target).size > 2000) {
    ok++
    continue
  }
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/',
    },
  })
  if (!res.ok) throw new Error(`${filename}: HTTP ${res.status}`)
  fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()))
  ok++
}
console.log(`Indirilen trend medyasi: ${ok}/${Object.keys(ASSETS).length}`)

const trendVue = `<script setup lang="ts">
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
  watermark: string
  leftVideo: string
  rightImage: string
  darkRight: boolean
  items: TrendItem[]
}

const tabConfigs: Record<TrendTab, TabConfig> = {
  ugg: {
    label: 'UGG',
    eyebrow: 'UGG',
    title: 'Sıcaklık ve Tarz',
    subtitle: 'Stilini Adımlarına Yansıt',
    ctaTo: '/marka/ugg',
    watermark: 'UGG',
    leftVideo: '/images/catalog/trend-ugg-video.mp4',
    rightImage: '/images/catalog/trend-ugg-right.jpg',
    darkRight: false,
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
    watermark: 'SALOMON',
    leftVideo: '/images/catalog/trend-salomon-video.mp4',
    rightImage: '/images/catalog/trend-salomon-1.jpg',
    darkRight: true,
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

const visibleItems = computed<TrendItem[]>((): TrendItem[] => {
  const list = currentConfig.value.items
  return list.slice(startIndex.value, startIndex.value + 4)
})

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
  <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14">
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

    <!-- Ust satir: Solda canli oynayan video + ortada marka filigrani + sagda editoryal gorsel -->
    <div class="grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1fr_0.45fr_1.65fr] md:gap-0">
      <RouterLink
        :to="currentConfig.ctaTo"
        class="group relative block aspect-[4/4.2] overflow-hidden rounded-2xl bg-black"
      >
        <video
          :key="currentConfig.leftVideo"
          :src="currentConfig.leftVideo"
          autoplay
          loop
          muted
          playsinline
          class="size-full object-cover"
        />
      </RouterLink>

      <div
        aria-hidden="true"
        class="hidden select-none flex-col items-center justify-center overflow-hidden px-1 leading-none md:flex"
      >
        <span
          v-for="row in 7"
          :key="row"
          class="whitespace-nowrap text-2xl font-black uppercase tracking-widest text-neutral-200/75 lg:text-3xl"
        >
          {{ currentConfig.watermark }}
        </span>
      </div>

      <RouterLink
        :to="currentConfig.ctaTo"
        class="group relative block aspect-[16/10] overflow-hidden rounded-2xl md:aspect-auto"
        :class="currentConfig.darkRight ? 'bg-gradient-to-br from-slate-950 via-neutral-900 to-teal-950 p-6 sm:p-10' : 'bg-[#f5f5f5]'"
      >
        <img
          :src="currentConfig.rightImage"
          :alt="\`\${currentConfig.label} Koleksiyonu\`"
          class="size-full transition-transform duration-500 group-hover:scale-105"
          :class="currentConfig.darkRight ? 'object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)]' : 'object-cover object-center'"
        />
      </RouterLink>
    </div>

    <!-- Alt satir: Solda baslik/CTA, sagda kaydirmali 4'lu (toplam 6) gercek urun kartlari -->
    <div class="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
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
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <RouterLink
            v-for="item in visibleItems"
            :key="item.id"
            :to="item.to"
            class="group block"
          >
            <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-3">
              <img
                :src="item.image"
                :alt="\`\${item.brand} \${item.name}\`"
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
          class="absolute right-2 top-[38%] hidden size-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-transform hover:scale-105 sm:flex"
          @click="nextItems"
        >
          →
        </button>
      </div>
    </div>
  </section>
</template>
`

fs.writeFileSync(path.resolve('app/components/organisms/TrendCollectionsSection.vue'), trendVue, 'utf8')
console.log('Sadece TrendCollectionsSection.vue guncellendi.')
