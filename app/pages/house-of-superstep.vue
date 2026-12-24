<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { applyPageSeo } from '../composables/useSeo'

interface BrandShowcaseCard {
  title: string
  subtitle: string
  image: string
  to: string
  wide?: boolean
}

interface DiscountPromoCard {
  alt: string
  image: string
  to: string
}

interface CategorySlide {
  label: string
  image: string
  to: string
}

applyPageSeo({
  title: 'House of SuperStep | Sokak Stili & Sneaker',
  description: 'Sokak stiline benzersiz dokunuşlar yapacak Jordan, Nike, Vans, UGG, UNITED4, adidas, Puma, New Balance ve Lacoste koleksiyonlarını House of SuperStep dünyasında keşfet.',
  ogTitle: 'House of SuperStep',
  ogDescription: 'Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!',
})

const yilSonuMedia = "/images/catalog/home-hero-yilsonu.gif"
const yilSonuIsVideo = false

const brandShowcaseCards: BrandShowcaseCard[] = [
  {
    title: 'Jordan',
    subtitle: 'İkonik Görünüm, Özgün Stil',
    image: '/images/house-of-superstep/card-jordan.jpg',
    to: '/arama?q=jordan',
  },
  {
    title: 'Nike',
    subtitle: 'Sokakların Vazgeçilmezi',
    image: '/images/house-of-superstep/card-nike.jpg',
    to: '/marka/nike',
    wide: true,
  },
  {
    title: 'Vans',
    subtitle: 'Özgür Ruhunu Yansıt',
    image: '/images/house-of-superstep/card-vans.jpg',
    to: '/marka/vans',
  },
]

const brandDiscountCards: DiscountPromoCard[] = [
  {
    alt: 'adidas seçili ürünlerde %50 indirim',
    image: '/images/house-of-superstep/promo-adidas.jpg',
    to: '/marka/adidas',
  },
  {
    alt: 'Puma seçili ürünlerde %40 indirim',
    image: '/images/house-of-superstep/promo-puma.jpg',
    to: '/marka/puma',
  },
  {
    alt: 'New Balance seçili ürünlerde %40 indirim',
    image: '/images/house-of-superstep/promo-new-balance.jpg',
    to: '/marka/new-balance',
  },
]

const categoryTabs: Record<'kadin' | 'erkek', CategorySlide[]> = {
  kadin: [
    { label: 'Bot', image: '/images/house-of-superstep/cat-kadin-bot.jpg', to: '/kategori/bot' },
    { label: 'Mont', image: '/images/house-of-superstep/cat-kadin-mont.jpg', to: '/kategori/mont' },
    { label: 'Sweatshirt', image: '/images/house-of-superstep/cat-kadin-sweatshirt.jpg', to: '/kategori/sweatshirt' },
    { label: 'Eşofman Altı', image: '/images/house-of-superstep/cat-kadin-esofman.jpg', to: '/kategori/giyim' },
    { label: 'Bere', image: '/images/house-of-superstep/cat-kadin-bere.jpg', to: '/arama?q=bere' },
    { label: 'Sneaker', image: '/images/house-of-superstep/cat-kadin-sneaker.jpg', to: '/kategori/kadin' },
  ],
  erkek: [
    { label: 'Bot', image: '/images/house-of-superstep/cat-erkek-bot.jpg', to: '/kategori/bot' },
    { label: 'Mont', image: '/images/house-of-superstep/cat-erkek-mont.jpg', to: '/kategori/mont' },
    { label: 'Sweatshirt', image: '/images/house-of-superstep/cat-erkek-sweatshirt.jpg', to: '/kategori/sweatshirt' },
    { label: 'Eşofman Altı', image: '/images/house-of-superstep/cat-erkek-esofman.jpg', to: '/kategori/giyim' },
    { label: 'Bere', image: '/images/house-of-superstep/cat-erkek-bere.jpg', to: '/arama?q=bere' },
    { label: 'Sneaker', image: '/images/house-of-superstep/cat-erkek-sneaker.jpg', to: '/kategori/erkek' },
  ],
}

const activeTab = ref<'kadin' | 'erkek'>('kadin')
const activeCategories = computed<CategorySlide[]>(() => categoryTabs[activeTab.value])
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

async function selectTab(tab: 'kadin' | 'erkek'): Promise<void> {
  activeTab.value = tab
  await nextTick()
  if (carouselRef.value) {
    carouselRef.value.scrollTo({ left: 0, behavior: 'auto' })
    updateScrollState()
  }
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] space-y-6 px-4 pb-16 pt-1 sm:px-8">
      <!-- 1. Yil Sonu Indirimleri Tam Genislik Banner (3840x1270) -->
      <RouterLink
        to="/kampanyalar"
        class="group relative block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-[#d30f1e]"
      >
        <video
          v-if="yilSonuMedia && yilSonuIsVideo"
          :src="yilSonuMedia"
          autoplay
          loop
          muted
          playsinline
          class="size-full object-cover"
        />
        <img
          v-else-if="yilSonuMedia"
          :src="yilSonuMedia"
          alt="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
        <div
          v-else
          class="relative flex size-full items-center justify-between overflow-hidden bg-gradient-to-r from-[#cf0c1c] via-[#e21022] to-[#c40918] px-6 sm:px-14 lg:px-20"
        >
          <div class="z-10 max-w-xl text-left text-white">
            <p class="text-xl font-black leading-tight tracking-tight sm:text-3xl lg:text-[42px]">
              Yıl Sonu İndirimleri
            </p>
            <p class="mt-1 text-lg font-extrabold leading-tight sm:text-2xl lg:text-[36px]">
              Sepette %50'ye Varan İndirim
            </p>
          </div>
          <div class="z-10 flex items-center gap-3 border-b border-white/80 pb-1 text-xs font-semibold tracking-wider text-white sm:text-sm lg:text-base">
            <span>ALIŞVERİŞE BAŞLA</span>
            <ArrowRight :size="18" />
          </div>
        </div>
      </RouterLink>

      <!-- 2. Ceket & Mont Koleksiyonu Banner (3840x1270) -->
      <RouterLink
        to="/kategori/mont"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src="/images/house-of-superstep/banner-ceket-mont.jpg"
          alt="Ceket ve Mont Koleksiyonu"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 3. Yilbasi Hediye Rehberi Banner (3840x1270) -->
      <RouterLink
        to="/kampanyalar"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src="/images/house-of-superstep/banner-yilbasi-hediye.jpg"
          alt="Yılbaşı Hediye Rehberi"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 4. Jordan | Nike (2x Genis) | Vans 3'lu Marka Satiri (265:530:265 x 442) -->
      <section class="grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr_1fr]">
        <RouterLink
          v-for="card in brandShowcaseCards"
          :key="card.title"
          :to="card.to"
          class="group relative block overflow-hidden rounded-xl bg-neutral-100"
          :class="card.wide ? 'aspect-[530/442] md:aspect-auto md:h-full' : 'aspect-[265/442]'"
        >
          <img
            :src="card.image"
            :alt="card.title"
            class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pb-6 pt-16 text-center">
            <p class="text-[11px] font-medium text-white/95 sm:text-xs">
              {{ card.subtitle }}
            </p>
            <h2 class="mt-0.5 text-[22px] font-bold leading-tight tracking-tight text-white sm:text-[26px]">
              {{ card.title }}
            </h2>
            <span class="mt-3.5 inline-flex items-center justify-center rounded-full bg-white px-7 py-2 text-xs font-semibold text-neutral-950 transition-colors group-hover:bg-neutral-100">
              Keşfet
            </span>
          </div>
        </RouterLink>
      </section>

      <!-- 5. UGG Sicaklik ve Tarz Banner (3840x1270) -->
      <RouterLink
        to="/marka/ugg"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src="/images/house-of-superstep/banner-ugg.jpg"
          alt="UGG Sıcaklık ve Tarz"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 6. UNITED4 %40'a Varan Indirim Banner (3840x1270) -->
      <RouterLink
        to="/arama?q=united4"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src="/images/house-of-superstep/banner-united4.jpg"
          alt="UNITED4 Seçili Ürünlerde Sepette %40'a Varan İndirim"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 7. adidas | Puma | New Balance 3'lu Indirim Kartlari (3840x2360) -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <RouterLink
          v-for="promo in brandDiscountCards"
          :key="promo.alt"
          :to="promo.to"
          class="group block aspect-[3840/2360] overflow-hidden rounded-xl bg-neutral-100"
        >
          <img
            :src="promo.image"
            :alt="promo.alt"
            class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </RouterLink>
      </section>

      <!-- 8. House of SuperStep x Lacoste Banner (3840x1270) -->
      <RouterLink
        to="/marka/lacoste"
        class="group block aspect-[3840/1270] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src="/images/house-of-superstep/banner-lacoste.jpg"
          alt="House of SuperStep x Lacoste Biraz Retro Biraz Sokak"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </RouterLink>

      <!-- 9. Kategorilere Goz At (Kadin / Erkek Sekmeli Kaydirmali Serit) -->
      <section class="pt-4">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-[20px] font-bold tracking-tight text-neutral-950 sm:text-[22px]">
            Kategorilere Göz At
          </h2>

          <div class="flex items-center gap-5 text-sm">
            <button
              type="button"
              class="cursor-pointer pb-1 transition-colors"
              :class="
                activeTab === 'kadin'
                  ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                  : 'font-medium text-neutral-400 hover:text-neutral-800'
              "
              @click="selectTab('kadin')"
            >
              Kadın
            </button>
            <button
              type="button"
              class="cursor-pointer pb-1 transition-colors"
              :class="
                activeTab === 'erkek'
                  ? 'border-b-2 border-neutral-950 font-semibold text-neutral-950'
                  : 'font-medium text-neutral-400 hover:text-neutral-800'
              "
              @click="selectTab('erkek')"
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
              v-for="item in activeCategories"
              :key="`${activeTab}-${item.label}`"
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
            aria-label="Önceki kategoriler"
            class="absolute left-1 top-[42%] z-10 hidden size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md bg-neutral-900 text-white shadow-md transition-colors hover:bg-black sm:grid"
            @click="scrollCarousel(-1)"
          >
            <ChevronLeft :size="16" />
          </button>

          <button
            v-if="canScrollRight"
            type="button"
            aria-label="Sonraki kategoriler"
            class="absolute right-1 top-[42%] z-10 hidden size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md bg-neutral-900 text-white shadow-md transition-colors hover:bg-black sm:grid"
            @click="scrollCarousel(1)"
          >
            <ChevronRight :size="16" />
          </button>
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
