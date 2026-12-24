import fs from 'node:fs'
import path from 'node:path'

const hbImgDir = path.resolve('public/images/heartbeat')
fs.mkdirSync(hbImgDir, { recursive: true })

async function downloadFile(url, targetPath) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/heartbeat/',
    },
  })
  if (!res.ok) throw new Error(`${path.basename(targetPath)}: HTTP ${res.status}`)
  fs.writeFileSync(targetPath, Buffer.from(await res.arrayBuffer()))
}

async function runPool(items, concurrency, fn) {
  let idx = 0
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (idx < items.length) {
        const cur = items[idx++]
        await fn(cur)
      }
    })
  )
}

const IMAGES = [
  // 7 Tam Genislik Banner (3840x1270)
  { file: 'banner-1-indirim.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/6344f98a-6cb5-439d-9f16-28017f61c614_size3840x1270_cropCenter.jpg' },
  { file: 'banner-2-ceket-mont.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/a253664e-fede-425c-9199-de16e2ae49a8_size3840x1270_cropCenter.jpg' },
  { file: 'banner-3-waterproof.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/11/ab965baa-6dd0-4d12-bc0b-750956f60eab_size3840x1270_cropCenter.jpg' },
  { file: 'banner-4-christmas-gift.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/d285a63c-b88c-4dba-b1a8-d591aa910ba1_size3840x1270_cropCenter.jpg' },
  { file: 'banner-5-kotu-hava.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/986eb6e4-f303-41c8-8ca6-44a453991dfc_size3840x1270_cropCenter.jpg' },
  { file: 'banner-6-yeni-gelenler.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/13dd3f97-a425-4bfb-99be-f7fb5ee8368f_size3840x1270_cropCenter.jpg' },
  { file: 'banner-7-on-running.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/24/8ec9762b-95b4-4fa6-8c61-a19403441844_size3840x1270_cropCenter.jpg' },

  // Sezonun One Cikan Modelleri - Running
  { file: 'feat-running-hero.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/eaa5cc9b-5d4d-4e9c-bbd2-7af84fa56848_size3840_cropCenter.jpg' },
  { file: 'feat-running-1.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/4d127e35-9104-4259-8563-cdc1b6426b94_size3840_cropCenter.jpg' },
  { file: 'feat-running-2.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/4e4b94e3-eddf-4b64-accf-eed66e82125f_size3840_cropCenter.jpg' },
  { file: 'feat-running-3.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/08c3a35d-6788-4b30-9fd3-2d8cf0606848_size3840_cropCenter.jpg' },
  { file: 'feat-running-4.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/8dcd740e-51ce-4fec-b055-8c77a600a1c5_size3840_cropCenter.jpg' },
  { file: 'feat-running-5.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/6ea67f87-2b34-4d32-ace1-81bf0ffcf0e4_size3840_cropCenter.jpg' },
  { file: 'feat-running-6.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/df8b0c75-079a-4171-bf1a-ca6e285107ac_size3840_cropCenter.jpg' },

  // Sezonun One Cikan Modelleri - Training
  { file: 'feat-training-hero.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/7e010c2a-ff69-43a9-b928-6664ac06f365_size3840_cropCenter.jpg' },
  { file: 'feat-training-1.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/89774007-e810-43fc-aeaa-37a491c7cf43_size3840_cropCenter.jpg' },
  { file: 'feat-training-2.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/c7d4811f-96fc-447c-ad69-74a5be7f366c_size3840_cropCenter.jpg' },
  { file: 'feat-training-3.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/8eb95d3b-ef23-4cf7-871c-30f693211f52_size3840_cropCenter.jpg' },
  { file: 'feat-training-4.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/61cd48aa-88e9-432a-ba48-6725b4095b19_size3840_cropCenter.jpg' },
  { file: 'feat-training-5.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/bf0da223-d250-4470-bc0d-6de662e83ffe_size3840_cropCenter.jpg' },
  { file: 'feat-training-6.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/05fcfc8e-7d52-4b95-aecf-cd3740c2d7b0_size3840_cropCenter.jpg' },

  // Favori Koleksiyonlar - Kadin
  { file: 'col-kadin-kosu.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/479370f0-6d6b-4e4c-a2fb-850ae9f60e85_size3840x3840_cropCenter.jpg' },
  { file: 'col-kadin-ruzgarlik.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/6cd9318c-0ea1-4654-a3ea-5cdd27ef0f58_size3840x3840_cropCenter.jpg' },
  { file: 'col-kadin-trail.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/858e3e76-af99-43be-8a30-44ad1c63c2fc_size3840x3840_cropCenter.jpg' },
  { file: 'col-kadin-tayt.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/6487e604-0aa1-48a0-b85b-0271005e26d7_size3840x3840_cropCenter.jpg' },
  { file: 'col-kadin-ekipman.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/b4ef78b4-1568-48a4-bbd3-812b19a64469_size3840x3840_cropCenter.jpg' },

  // Favori Koleksiyonlar - Erkek
  { file: 'col-erkek-kosu.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/17ca3016-0f0b-4967-8b0e-9b4f1d8b894b_size3840x3840_cropCenter.jpg' },
  { file: 'col-erkek-ruzgarlik.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/02/1a018828-49d0-48ed-be33-8101e8eddc10_size3840x3840_cropCenter.jpg' },
  { file: 'col-erkek-esofman.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/10/1b40b020-802b-491a-819a-c591f149e96f_size3840x3840_cropCenter.jpg' },
  { file: 'col-erkek-sort.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/10/a820840e-e263-4a97-8746-ff6b74a5b07b_size3840x3840_cropCenter.jpg' },
  { file: 'col-erkek-ekipman.jpg', url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/10/dff65b71-ce61-447c-b790-57203a9e20b8_size3840x3840_cropCenter.jpg' },
]

await runPool(IMAGES, 8, (item) => downloadFile(item.url, path.join(hbImgDir, item.file)))
console.log(`${IMAGES.length} HeartBeat gorseli indirildi.`)

// 1) app/pages/heartbeat.vue -> Gercek site ile birebir duzen ve boyutlar
const heartbeatVue = `<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-vue-next'
import { applyPageSeo } from '../composables/useSeo'

interface BannerItem {
  alt: string
  image: string
  to: string
}

interface FeaturedHero {
  title: string
  subtitle: string
  cta: string
  image: string
  to: string
}

interface FeaturedCard {
  brand: string
  model: string
  image: string
  to: string
}

interface FeaturedTabData {
  hero: FeaturedHero
  items: FeaturedCard[]
}

interface CollectionSlide {
  label: string
  image: string
  to: string
}

interface FaqItem {
  question: string
  answer: string
}

applyPageSeo({
  title: "HeartBeat | Performansın Kalbi Burada Atıyor | SuperStep",
  description: "Koşu, antrenman, trail ve outdoor performans ürünleri; Hoka, Nike, Salomon, On ve adidas koleksiyonları HeartBeat dünyasında seni bekliyor.",
  ogTitle: "HeartBeat | SuperStep",
  ogDescription: "Performansın kalbi burada atıyor!",
})

const topBanners: BannerItem[] = [
  {
    alt: "Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim",
    image: '/images/heartbeat/banner-1-indirim.jpg',
    to: '/kampanyalar',
  },
  {
    alt: "Ceket ve Mont Koleksiyonu",
    image: '/images/heartbeat/banner-2-ceket-mont.jpg',
    to: '/kategori/mont',
  },
  {
    alt: "Bot ve Outdoor Waterproof",
    image: '/images/heartbeat/banner-3-waterproof.jpg',
    to: '/kategori/bot',
  },
  {
    alt: "Christmas Gift Guide",
    image: '/images/heartbeat/banner-4-christmas-gift.jpg',
    to: '/kampanyalar',
  },
]

const bottomBanners: BannerItem[] = [
  {
    alt: "Kötü Hava Koşullarına Meydan Oku",
    image: '/images/heartbeat/banner-5-kotu-hava.jpg',
    to: '/kategori/giyim',
  },
  {
    alt: "Yeni Gelenler",
    image: '/images/heartbeat/banner-6-yeni-gelenler.jpg',
    to: '/trend-modeller',
  },
  {
    alt: "On Running Koleksiyonu",
    image: '/images/heartbeat/banner-7-on-running.jpg',
    to: '/kategori/kosu-ayakkabisi',
  },
]

const featuredTabs: Record<'running' | 'training', FeaturedTabData> = {
  running: {
    hero: {
      title: 'Running',
      subtitle: 'Her Adımda Performans',
      cta: 'Trendi İncele',
      image: '/images/heartbeat/feat-running-hero.jpg',
      to: '/kategori/kosu-ayakkabisi',
    },
    items: [
      { brand: 'Hoka', model: 'Clifton 10', image: '/images/heartbeat/feat-running-1.jpg', to: '/arama?q=hoka' },
      { brand: 'Hoka', model: 'Clifton 10', image: '/images/heartbeat/feat-running-2.jpg', to: '/arama?q=hoka' },
      { brand: 'Hoka', model: 'Clifton 11', image: '/images/heartbeat/feat-running-3.jpg', to: '/arama?q=hoka' },
      { brand: 'Hoka', model: 'Clifton 11 Gtx', image: '/images/heartbeat/feat-running-4.jpg', to: '/arama?q=hoka' },
      { brand: 'Hoka', model: 'Clifton 11', image: '/images/heartbeat/feat-running-5.jpg', to: '/arama?q=hoka' },
      { brand: 'Hoka', model: 'Clifton 10', image: '/images/heartbeat/feat-running-6.jpg', to: '/arama?q=hoka' },
    ],
  },
  training: {
    hero: {
      title: 'Training',
      subtitle: 'Yeni Rotana Hazırlan',
      cta: 'Trendi İncele',
      image: '/images/heartbeat/feat-training-hero.jpg',
      to: '/arama?q=antrenman',
    },
    items: [
      { brand: 'Nike', model: 'Mind 002', image: '/images/heartbeat/feat-training-1.jpg', to: '/marka/nike' },
      { brand: 'Nike', model: 'Universa', image: '/images/heartbeat/feat-training-2.jpg', to: '/marka/nike' },
      { brand: 'Nike', model: 'Dri-Fit Primary Statement', image: '/images/heartbeat/feat-training-3.jpg', to: '/marka/nike' },
      { brand: 'Nike', model: 'Mind 002', image: '/images/heartbeat/feat-training-4.jpg', to: '/marka/nike' },
      { brand: 'Nike', model: '24.7 Dri-FIT Soft', image: '/images/heartbeat/feat-training-5.jpg', to: '/marka/nike' },
      { brand: 'Nike', model: '24.7 ImpossiblySoft Dri-FIT', image: '/images/heartbeat/feat-training-6.jpg', to: '/marka/nike' },
    ],
  },
}

const activeFeaturedTab = ref<'running' | 'training'>('running')
const activeFeatured = computed<FeaturedTabData>(() => featuredTabs[activeFeaturedTab.value])

const collectionTabs: Record<'kadin' | 'erkek', CollectionSlide[]> = {
  kadin: [
    { label: 'Koşu Ayakkabısı', image: '/images/heartbeat/col-kadin-kosu.jpg', to: '/kategori/kosu-ayakkabisi' },
    { label: 'Rüzgarlık', image: '/images/heartbeat/col-kadin-ruzgarlik.jpg', to: '/kategori/mont' },
    { label: 'Trail Ayakkabı', image: '/images/heartbeat/col-kadin-trail.jpg', to: '/kategori/kosu-ayakkabisi' },
    { label: 'Tayt', image: '/images/heartbeat/col-kadin-tayt.jpg', to: '/kategori/giyim' },
    { label: 'Spor Ekipmanları', image: '/images/heartbeat/col-kadin-ekipman.jpg', to: '/arama?q=spor' },
  ],
  erkek: [
    { label: 'Koşu Ayakkabısı', image: '/images/heartbeat/col-erkek-kosu.jpg', to: '/kategori/kosu-ayakkabisi' },
    { label: 'Rüzgarlık', image: '/images/heartbeat/col-erkek-ruzgarlik.jpg', to: '/kategori/mont' },
    { label: 'Eşofman Altı', image: '/images/heartbeat/col-erkek-esofman.jpg', to: '/kategori/giyim' },
    { label: 'Şort', image: '/images/heartbeat/col-erkek-sort.jpg', to: '/kategori/giyim' },
    { label: 'Spor Ekipmanları', image: '/images/heartbeat/col-erkek-ekipman.jpg', to: '/arama?q=spor' },
  ],
}

const activeCollectionTab = ref<'kadin' | 'erkek'>('kadin')
const activeCollections = computed<CollectionSlide[]>(() => collectionTabs[activeCollectionTab.value])
const carouselRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

function updateScrollState(): void {
  const el = carouselRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollCarousel(direction: -1 | 1): void {
  const el = carouselRef.value
  if (!el) return
  el.scrollBy({ left: direction * Math.max(280, Math.round(el.clientWidth * 0.6)), behavior: 'smooth' })
  setTimeout(updateScrollState, 320)
}

async function selectCollectionTab(tab: 'kadin' | 'erkek'): Promise<void> {
  activeCollectionTab.value = tab
  await nextTick()
  if (carouselRef.value) {
    carouselRef.value.scrollTo({ left: 0, behavior: 'auto' })
    updateScrollState()
  }
}

const faqs: FaqItem[] = [
  {
    question: "Neden Heartbeat'i tercih etmelisiniz?",
    answer: "HeartBeat, koşu, antrenman ve outdoor sporlarında yüksek performans sunan dünya markalarının teknik ayakkabı, giyim ve ekipmanlarını tek çatı altında bir araya getirir.",
  },
  {
    question: "Heartbeat'te hangi ürünleri bulabilirim?",
    answer: "Hoka, Nike, adidas, Salomon, On Running, Brooks, Asics ve Under Armour gibi performans odaklı markaların yol ve trail koşu ayakkabılarını, antrenman kıyafetlerini, su geçirmez outdoor botlarını ve spor ekipmanlarını bulabilirsin.",
  },
  {
    question: "Heartbeat siparişlerimde kargo ve iade süreci nasıl işler?",
    answer: "Siparişlerin 2-5 iş günü içerisinde kargoya teslim edilir. Kullanılmamış ve orijinal ambalajı bozulmamış ürünlerde 30 gün içerisinde kolay iade ve değişim imkânı sunulur.",
  },
  {
    question: "Heartbeat ürünleri %100 orijinal midir?",
    answer: "Evet, HeartBeat ve SuperStep bünyesinde satılan tüm ürünler ilgili markaların yetkili Türkiye distribütörlerinden temin edilen %100 orijinal ve garantili ürünlerdir.",
  },
]

const openFaqIndex = ref<number | null>(null)

function toggleFaq(index: number): void {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] space-y-6 px-4 pb-16 pt-4 sm:px-8">
      <!-- 1-4. Ust Tam Genislik Bannerlar (3840x1270) -->
      <RouterLink
        v-for="banner in topBanners"
        :key="banner.image"
        :to="banner.to"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          :src="banner.image"
          :alt="banner.alt"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 5. Sezonun One Cikan Modelleri (Running / Training) -->
      <section class="pt-4">
        <h2 class="text-[20px] font-bold tracking-tight text-neutral-950 sm:text-[22px]">
          Sezonun Öne Çıkan Modelleri
        </h2>

        <div class="mt-4 flex items-center gap-6 text-[13px]">
          <button
            type="button"
            class="cursor-pointer pb-1 transition-colors"
            :class="
              activeFeaturedTab === 'running'
                ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                : 'font-medium text-neutral-400 hover:text-neutral-800'
            "
            @click="activeFeaturedTab = 'running'"
          >
            Running
          </button>
          <button
            type="button"
            class="cursor-pointer pb-1 transition-colors"
            :class="
              activeFeaturedTab === 'training'
                ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                : 'font-medium text-neutral-400 hover:text-neutral-800'
            "
            @click="activeFeaturedTab = 'training'"
          >
            Training
          </button>
        </div>

        <div class="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[319fr_640fr]">
          <!-- Sol Buyuk Dikey Kart (319x550) -->
          <RouterLink
            :to="activeFeatured.hero.to"
            class="group relative block aspect-[319/550] overflow-hidden rounded-xl bg-neutral-100 lg:aspect-auto lg:h-full"
          >
            <img
              :src="activeFeatured.hero.image"
              :alt="activeFeatured.hero.title"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 text-white">
              <h3 class="text-xl font-bold tracking-tight sm:text-2xl">
                {{ activeFeatured.hero.title }}
              </h3>
              <p class="mt-1 text-xs text-white/90 sm:text-[13px]">
                {{ activeFeatured.hero.subtitle }}
              </p>
              <span class="mt-3 inline-block text-xs font-semibold underline underline-offset-4">
                {{ activeFeatured.hero.cta }}
              </span>
            </div>
          </RouterLink>

          <!-- Sag 3x2 Urun Kartlari -->
          <div class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            <RouterLink
              v-for="(card, idx) in activeFeatured.items"
              :key="\`\${activeFeaturedTab}-\${idx}\`"
              :to="card.to"
              class="group block"
            >
              <div class="aspect-square w-full overflow-hidden rounded-lg bg-[#f5f5f5]">
                <img
                  :src="card.image"
                  :alt="\`\${card.brand} \${card.model}\`"
                  class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p class="mt-2.5 text-[13px] font-bold leading-tight text-neutral-950">
                {{ card.brand }}
              </p>
              <p class="mt-0.5 text-[12px] leading-snug text-neutral-600">
                {{ card.model }}
              </p>
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- 6-8. Alt Tam Genislik Bannerlar (3840x1270) -->
      <RouterLink
        v-for="banner in bottomBanners"
        :key="banner.image"
        :to="banner.to"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          :src="banner.image"
          :alt="banner.alt"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 9. Favori Koleksiyonlar (Kadin / Erkek Sekmeli Kaydirmali Serit) -->
      <section class="pt-4">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-[20px] font-bold tracking-tight text-neutral-950 sm:text-[22px]">
            Favori Koleksiyonlar
          </h2>

          <div class="flex items-center gap-5 text-sm">
            <button
              type="button"
              class="cursor-pointer pb-1 transition-colors"
              :class="
                activeCollectionTab === 'kadin'
                  ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                  : 'font-medium text-neutral-400 hover:text-neutral-800'
              "
              @click="selectCollectionTab('kadin')"
            >
              Kadın
            </button>
            <button
              type="button"
              class="cursor-pointer pb-1 transition-colors"
              :class="
                activeCollectionTab === 'erkek'
                  ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                  : 'font-medium text-neutral-400 hover:text-neutral-800'
              "
              @click="selectCollectionTab('erkek')"
            >
              Erkek
            </button>
          </div>
        </div>

        <div class="relative mt-6">
          <div
            ref="carouselRef"
            class="flex gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            @scroll="updateScrollState"
          >
            <RouterLink
              v-for="item in activeCollections"
              :key="\`\${activeCollectionTab}-\${item.label}\`"
              :to="item.to"
              class="group w-[44%] min-w-[180px] shrink-0 sm:w-[30%] lg:w-[22.2%]"
            >
              <div class="aspect-square w-full overflow-hidden rounded-xl bg-white">
                <img
                  :src="item.image"
                  :alt="item.label"
                  class="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p class="mt-3 text-center text-[13px] font-bold text-neutral-950">
                {{ item.label }}
              </p>
            </RouterLink>
          </div>

          <button
            v-if="canScrollLeft"
            type="button"
            aria-label="Önceki koleksiyonlar"
            class="absolute left-1 top-[42%] z-10 hidden size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md bg-neutral-900 text-white shadow-md transition-colors hover:bg-black sm:grid"
            @click="scrollCarousel(-1)"
          >
            <ChevronLeft :size="16" />
          </button>

          <button
            v-if="canScrollRight"
            type="button"
            aria-label="Sonraki koleksiyonlar"
            class="absolute right-1 top-[42%] z-10 hidden size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md bg-neutral-900 text-white shadow-md transition-colors hover:bg-black sm:grid"
            @click="scrollCarousel(1)"
          >
            <ChevronRight :size="16" />
          </button>
        </div>
      </section>

      <!-- 10. Sikca Sorulan Sorular -->
      <section class="mx-auto max-w-[1120px] pt-8">
        <h2 class="text-[18px] font-bold tracking-tight text-neutral-950 sm:text-[20px]">
          Sıkça Sorulan Sorular
        </h2>

        <div class="mt-4 divide-y divide-neutral-200 border-b border-neutral-200">
          <div v-for="(faq, idx) in faqs" :key="faq.question">
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[13px] font-semibold text-neutral-900 transition-colors hover:text-black sm:text-[14px]"
              :aria-expanded="openFaqIndex === idx"
              @click="toggleFaq(idx)"
            >
              <span>{{ faq.question }}</span>
              <Minus v-if="openFaqIndex === idx" :size="16" class="shrink-0 text-neutral-600" />
              <Plus v-else :size="16" class="shrink-0 text-neutral-600" />
            </button>

            <div
              v-if="openFaqIndex === idx"
              class="pb-4 pr-8 text-[13px] leading-6 text-neutral-600"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Alt Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink to="/" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          <p class="mt-3 max-w-[300px] text-[13px] leading-[1.5] text-neutral-800">Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!</p>
        </RouterLink>
        <RouterLink to="/superkids" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-9 w-auto object-contain" /></span>
          <p class="mt-3 max-w-[285px] text-[13px] leading-[1.5] text-neutral-800">Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!</p>
        </RouterLink>
        <RouterLink to="/house-of-superstep" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-baseline gap-1.5"><span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span><span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span></span>
          <p class="mt-3 max-w-[295px] text-[13px] leading-[1.5] text-neutral-800">Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!</p>
        </RouterLink>
        <RouterLink to="/heartbeat" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z" fill="#b8c3e8" />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-3 max-w-[260px] text-[13px] leading-[1.5] text-neutral-800">Performansın kalbi burada atıyor!</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
`

fs.writeFileSync(path.resolve('app/pages/heartbeat.vue'), heartbeatVue, 'utf8')
console.log('OK: app/pages/heartbeat.vue birebir olusturuldu.')

// 2) AppHeader.vue -> Yalnizca HeartBeat kanali menu butonlarini guncelle (diger kanallara dokunma)
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

function findArrayAfter(text, fromIndex) {
  const start = text.indexOf('[', fromIndex)
  if (start === -1) return null
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === '[') depth++
    else if (text[i] === ']') {
      depth--
      if (depth === 0) return { start, end: i + 1, content: text.slice(start, i + 1) }
    }
  }
  return null
}

const hbNavArray = `[
      { label: 'KADIN', to: '/kategori/kadin' },
      { label: 'ERKEK', to: '/kategori/erkek' },
      { label: 'RUNNING', to: '/kategori/kosu-ayakkabisi' },
      { label: 'TRAINING & GYM', to: '/arama?q=antrenman' },
      { label: 'MARKALAR', to: '/markalar' },
      { label: 'KOLEKSİYONLAR', to: '/trend-modeller' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]`

const scriptEnd = hSrc.indexOf('</script>')
const scriptPart = hSrc.slice(0, scriptEnd)
const restPart = hSrc.slice(scriptEnd)

const linksSectionStart = scriptPart.search(/const\s+links\s*=\s*computed/)
if (linksSectionStart === -1) {
  throw new Error('AppHeader.vue icinde const links = computed bulunamadi')
}

const hbInLinksMatch = /heartbeat['"][\s\S]{0,60}?return\s*\[|heartbeat\s*:\s*\[/i.exec(
  scriptPart.slice(linksSectionStart)
)

if (!hbInLinksMatch) {
  throw new Error('AppHeader.vue icinde heartbeat menu dizisi bulunamadi')
}

const anchorPos = linksSectionStart + hbInLinksMatch.index
const arrInfo = findArrayAfter(scriptPart, anchorPos)
if (!arrInfo) throw new Error('heartbeat menu dizisi ayristirilamadi')

const newScriptPart = scriptPart.slice(0, arrInfo.start) + hbNavArray + scriptPart.slice(arrInfo.end)
fs.writeFileSync(headerPath, newScriptPart + restPart, 'utf8')
console.log('OK: AppHeader.vue icinde yalnizca HeartBeat ust menusu guncellendi.')
console.log('TAMAM: HeartBeat sayfasi ve ust paneli birebir kuruldu.')
