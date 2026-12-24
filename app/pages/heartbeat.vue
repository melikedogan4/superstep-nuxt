<script setup lang="ts">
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
    <div class="mx-auto max-w-[1440px] space-y-6 px-4 pb-16 pt-1 sm:px-8">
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
              :key="`${activeFeaturedTab}-${idx}`"
              :to="card.to"
              class="group block"
            >
              <div class="aspect-square w-full overflow-hidden rounded-lg bg-[#f5f5f5]">
                <img
                  :src="card.image"
                  :alt="`${card.brand} ${card.model}`"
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
              :key="`${activeCollectionTab}-${item.label}`"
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
