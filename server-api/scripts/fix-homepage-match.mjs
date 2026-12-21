import fs from 'node:fs'
import path from 'node:path'

const hasBakedHighlightText = process.env.HAS_BAKED_HIGHLIGHT_TEXT === 'true'
const outDir = path.resolve('public/images/catalog')
fs.mkdirSync(outDir, { recursive: true })

// UGG CMS gorsellerinden eksik olan varsa indir (dogrulanmis URL'ler)
const EXTRA_UGG = {
  'ugg-cms-tazz-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1404bdb6-65fa-48de-976f-939a10a06978_size384x384_cropCenter.jpg',
  'ugg-cms-tazz-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1eeb2ef2-6df3-46b6-9bd3-73042c80b95a_size384x384_cropCenter.jpg',
  'ugg-cms-micro.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/01b0a64d-91fc-448d-acb0-e474dfaa1c1a_size384x384_cropCenter.jpg',
  'ugg-cms-ultramini.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/eb591c7a-0404-481b-a626-a849eef5c06c_size384x384_cropCenter.jpg',
}
for (const [name, url] of Object.entries(EXTRA_UGG)) {
  const target = path.join(outDir, name)
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) continue
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://www.superstep.com.tr/',
      },
    })
    if (res.ok) fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()))
  } catch {}
}

// 1) HeroSlider.vue -> 3 kirmizi kart uzerine gercek sitedeki beyaz yazilar + "Alisverise Basla" butonu
const heroVue = `<script setup lang="ts">
interface PromoCard {
  subtitle: string
  brand: string
  cta: string
  to: string
  image: string
  ratioClass: string
}

const promoCards: PromoCard[] = [
  {
    subtitle: "Seçili ürünlerde Sepette %50'ye varan indirim",
    brand: 'adidas',
    cta: 'Alışverişe Başla',
    to: '/marka/adidas',
    image: '/images/catalog/home-promo-adidas.jpg',
    ratioClass: 'aspect-[392/654]',
  },
  {
    subtitle: 'İndirimlere Ek Sepette %15 İndirim',
    brand: 'Puma',
    cta: 'Alışverişe Başla',
    to: '/marka/puma',
    image: '/images/catalog/home-promo-puma.jpg',
    ratioClass: 'aspect-[784/654]',
  },
  {
    subtitle: 'İndirimlere Ek Sepette %15 İndirim',
    brand: 'Vans',
    cta: 'Alışverişe Başla',
    to: '/marka/vans',
    image: '/images/catalog/home-promo-vans.jpg',
    ratioClass: 'aspect-[392/654]',
  },
]
</script>

<template>
  <section class="mx-auto max-w-[1440px] space-y-4 px-5 pt-4 sm:px-8 sm:pt-6">
    <RouterLink
      to="/kampanyalar"
      class="block overflow-hidden rounded-2xl bg-[#d6001c]"
      aria-label="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
    >
      <img
        src="/images/catalog/home-hero-yilsonu.gif"
        alt="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
        class="block h-auto w-full"
      />
    </RouterLink>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr_1fr]">
      <RouterLink
        v-for="card in promoCards"
        :key="card.brand"
        :to="card.to"
        class="group relative block overflow-hidden rounded-2xl bg-[#d6001c]"
        :class="card.ratioClass"
      >
        <img
          :src="card.image"
          :alt="\`\${card.brand} \${card.subtitle}\`"
          class="block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div class="pointer-events-none absolute inset-x-3 bottom-[8%] flex flex-col items-center text-center sm:bottom-[9%]">
          <p class="text-[11px] font-semibold leading-tight text-white drop-shadow-sm lg:text-xs">
            {{ card.subtitle }}
          </p>
          <h3 class="mt-1 text-2xl font-bold leading-none text-white drop-shadow-sm lg:text-[28px]">
            {{ card.brand }}
          </h3>
          <span class="mt-3 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-neutral-900 shadow-sm transition-transform duration-300 group-hover:scale-105 lg:px-7 lg:py-2.5 lg:text-sm">
            {{ card.cta }}
          </span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/HeroSlider.vue'), heroVue, 'utf8')

// 2) TrendCollectionsSection.vue -> Gercek sitedeki "Sezonun Trend Koleksiyonlari" (UGG | Salomon sekmeli)
const trendVue = `<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '~/types'

const props = withDefaults(defineProps<{
  products?: Product[]
}>(), {
  products: () => [],
})

type TrendTab = 'ugg' | 'salomon'
const activeTab = ref<TrendTab>('ugg')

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
  leftImage: string
  rightImage: string
  darkEditorial: boolean
  fallbackItems: TrendItem[]
}

const tabConfigs: Record<TrendTab, TabConfig> = {
  ugg: {
    label: 'UGG',
    eyebrow: 'UGG',
    title: 'Sıcaklık ve Tarz',
    subtitle: 'Stilini Adımlarına Yansıt',
    ctaTo: '/marka/ugg',
    watermark: 'UGG',
    leftImage: '/images/superkids/ugg-lifestyle.jpg',
    rightImage: '/images/superkids/ugg-hero.jpg',
    darkEditorial: false,
    fallbackItems: [
      { id: 'ugg-1', brand: 'UGG', name: 'Tazz II', image: '/images/catalog/ugg-cms-tazz-kahve.jpg', to: '/marka/ugg' },
      { id: 'ugg-2', brand: 'UGG', name: 'Tazz II Siyah', image: '/images/catalog/ugg-cms-tazz-siyah.jpg', to: '/marka/ugg' },
      { id: 'ugg-3', brand: 'UGG', name: 'Classic Micro', image: '/images/catalog/ugg-cms-micro.jpg', to: '/marka/ugg' },
      { id: 'ugg-4', brand: 'UGG', name: 'Classic Ultra Mini', image: '/images/catalog/ugg-cms-ultramini.jpg', to: '/marka/ugg' },
    ],
  },
  salomon: {
    label: 'Salomon',
    eyebrow: 'SALOMON',
    title: 'Her Koşulda Yanında',
    subtitle: 'Stilini Tamamla',
    ctaTo: '/marka/salomon',
    watermark: 'SALOMON',
    leftImage: '/images/catalog/salomon-genesis.jpg',
    rightImage: '/images/catalog/salomon-pulsar.jpg',
    darkEditorial: true,
    fallbackItems: [
      { id: 'sal-1', brand: 'Salomon', name: 'S/Lab Genesis', image: '/images/catalog/salomon-genesis.jpg', to: '/marka/salomon' },
      { id: 'sal-2', brand: 'Salomon', name: 'S/Lab Spectur', image: '/images/catalog/salomon-spectur.jpg', to: '/marka/salomon' },
      { id: 'sal-3', brand: 'Salomon', name: 'S/Lab Pulsar 4', image: '/images/catalog/salomon-pulsar.jpg', to: '/marka/salomon' },
      { id: 'sal-4', brand: 'Salomon', name: 'Aero Glide 3', image: '/images/catalog/salomon-aeroglide.jpg', to: '/marka/salomon' },
    ],
  },
}

const currentConfig = computed<TabConfig>((): TabConfig => tabConfigs[activeTab.value])

const displayItems = computed<TrendItem[]>((): TrendItem[] => {
  const matched = props.products
    .filter((product: Product): boolean => product.brandSlug === activeTab.value)
    .slice(0, 4)
    .map((product: Product): TrendItem => ({
      id: product.id,
      brand: product.brand,
      name: product.name,
      image: product.images[0]?.url || currentConfig.value.fallbackItems[0]?.image || '',
      to: \`/urun/\${product.slug}\`,
    }))

  return matched.length >= 4 ? matched : currentConfig.value.fallbackItems
})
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
          @click="activeTab = 'ugg'"
        >
          UGG
        </button>
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="activeTab === 'salomon' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="activeTab = 'salomon'"
        >
          Salomon
        </button>
      </div>
    </div>

    <!-- Ust 2 editoryal gorsel + ortada silik marka filigrani -->
    <div class="relative grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1fr_0.45fr_1.65fr] md:gap-0">
      <RouterLink
        :to="currentConfig.ctaTo"
        class="group relative block aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[4/4.2]"
        :class="currentConfig.darkEditorial ? 'bg-gradient-to-br from-neutral-950 via-neutral-900 to-slate-900 p-6' : 'bg-[#f5f5f5]'"
      >
        <img
          :src="currentConfig.leftImage"
          :alt="\`\${currentConfig.label} Koleksiyonu 1\`"
          class="size-full transition-transform duration-500 group-hover:scale-105"
          :class="currentConfig.darkEditorial ? 'object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)]' : 'object-cover object-center'"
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
        :class="currentConfig.darkEditorial ? 'bg-gradient-to-br from-slate-950 via-neutral-900 to-teal-950 p-6 sm:p-10' : 'bg-[#f5f5f5]'"
      >
        <img
          :src="currentConfig.rightImage"
          :alt="\`\${currentConfig.label} Koleksiyonu 2\`"
          class="size-full transition-transform duration-500 group-hover:scale-105"
          :class="currentConfig.darkEditorial ? 'object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.7)]' : 'object-cover object-center'"
        />
      </RouterLink>
    </div>

    <!-- Alt satir: Solda baslik/CTA, sagda 4 UGG veya 4 Salomon urun karti -->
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

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <RouterLink
          v-for="item in displayItems"
          :key="item.id"
          :to="item.to"
          class="group block"
        >
          <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-4">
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
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/TrendCollectionsSection.vue'), trendVue, 'utf8')

// 3) CategoryStrip.vue -> Kadin Esofman Alti kadin manken, tum gorseller object-contain p-2 (kafa/ayak tasmaz)
const categoryStripVue = `<script setup lang="ts">
import { computed, ref } from 'vue'

interface CategoryCard {
  id: string
  name: string
  slug: string
  image: string
}

const gender = ref<'Kadın' | 'Erkek'>('Kadın')

const categoriesByGender: Record<'Kadın' | 'Erkek', CategoryCard[]> = {
  Kadın: [
    { id: 'k-bere', name: 'Bere', slug: 'bere', image: '/images/catalog/cat-bere.jpg' },
    { id: 'k-sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/cat-sneaker.jpg' },
    { id: 'k-bot', name: 'Bot', slug: 'bot', image: '/images/catalog/cat-bot.jpg' },
    { id: 'k-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/esofman-siyah-kadin.jpg' },
    { id: 'k-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/sweat-nike-kadin.jpg' },
    { id: 'k-mont', name: 'Mont', slug: 'mont', image: '/images/catalog/mont-adidas-krem.jpg' },
  ],
  Erkek: [
    { id: 'e-sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/adidas-gazelle.jpg' },
    { id: 'e-bot', name: 'Bot', slug: 'bot', image: '/images/catalog/ugg-tasman-erkek.jpg' },
    { id: 'e-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/cat-esofman.jpg' },
    { id: 'e-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/cat-sweatshirt.jpg' },
    { id: 'e-canta', name: 'Çanta', slug: 'canta', image: '/images/catalog/cat-canta.jpg' },
    { id: 'e-bere', name: 'Bere', slug: 'bere', image: '/images/catalog/live-bere-1.jpg' },
  ],
}

const visibleCategories = computed<CategoryCard[]>((): CategoryCard[] => categoriesByGender[gender.value])
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14">
    <div class="mb-6 flex items-center justify-between gap-4">
      <h2 class="text-2xl font-black sm:text-3xl">Kategorilere Göz At</h2>
      <div class="flex items-center gap-5 text-sm font-bold">
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="gender === 'Kadın' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="gender = 'Kadın'"
        >
          Kadın
        </button>
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="gender === 'Erkek' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="gender = 'Erkek'"
        >
          Erkek
        </button>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      <RouterLink
        v-for="category in visibleCategories"
        :key="category.id"
        :to="{ path: \`/kategori/\${category.slug}\`, query: { gender } }"
        class="group block"
      >
        <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-2">
          <img
            :src="category.image"
            :alt="\`\${gender} \${category.name}\`"
            class="size-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p class="mt-3 text-center text-sm font-bold text-neutral-900">{{ category.name }}</p>
      </RouterLink>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/CategoryStrip.vue'), categoryStripVue, 'utf8')

// 4) app/pages/index.vue -> Gercek SuperStep siralamasi (New Drop -> Sezonun Trend Koleksiyonlari -> Kategorilere Goz At -> Markalar/Kampanyalar/SuperKids -> Guven Seridi)
const highlightOverlay = hasBakedHighlightText
  ? ''
  : `\n          <span class="pointer-events-none absolute inset-x-0 bottom-5 text-center text-2xl font-bold text-white drop-shadow-sm lg:bottom-7 lg:text-[26px]">{{ item.title }}</span>`

const indexVue = `<script setup lang="ts">
import { computed, inject } from 'vue'
import type { Product } from '~/types'
import { useProductStore } from '../stores/productsStore'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { applyPageSeo } from '../composables/useSeo'
import HeroSlider from '../components/organisms/HeroSlider.vue'
import ShopTheLookSection from '../components/organisms/ShopTheLookSection.vue'
import BrandShowcase from '../components/organisms/BrandShowcase.vue'
import TrendCollectionsSection from '../components/organisms/TrendCollectionsSection.vue'
import CategoryStrip from '../components/organisms/CategoryStrip.vue'

const cartStore = useCartStore()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const { data } = await useAsyncData<Product[]>(
  'home-products',
  async (): Promise<Product[]> => {
    await productStore.loadCatalog()
    return productStore.products
  }
)

const products = computed<Product[]>((): Product[] => data.value ?? productStore.products)
const favoriteIds = computed<string[]>((): string[] => favoritesStore.favoriteIds)

const bottomHighlights = [
  { title: 'Markalar', to: '/marka/nike', image: '/images/catalog/banner-markalar.jpg' },
  { title: 'Kampanyalar', to: '/kampanyalar', image: '/images/catalog/banner-kampanyalar.jpg' },
  { title: 'SuperKids', to: '/superkids', image: '/images/catalog/world-superkids.jpg' },
]

const trustItems = [
  { title: 'Kolay İade', detail: 'Yurtiçi Kargo ile ücretsiz iade imkanı.' },
  { title: 'Teslimat', detail: 'Siparişin 2-5 iş günü içerisinde kargoya verilecektir.' },
  { title: 'Güvenli Ödeme', detail: 'SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.' },
]

applyPageSeo({
  title: 'SuperStep | Sneaker, Spor Giyim ve Sokak Stili',
  description: 'Dünyanın önde gelen sneaker ve spor giyim markalarını SuperStep’te keşfet. Yeni sezon, trend modeller ve güncel fırsatlar.',
  ogTitle: 'SuperStep | Stilini Bul',
  ogDescription: 'Sneaker, spor giyim ve şehir kültürünün buluşma noktası.',
  ogType: 'website',
})

const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cartStore.addItem(product, size)
  openCartDrawer?.()
}

function toggleFavorite(product: Product): void {
  favoritesStore.toggleFavorite(product)
}
</script>

<template>
  <div class="pb-12">
    <!-- 1. Yil Sonu Indirimleri + 3'lu adidas/Puma/Vans Kartlari -->
    <HeroSlider />

    <!-- 2. Lacoste %25 + Ceket & Mont Koleksiyonu + Yilbasi Hediye Rehberi -->
    <section class="mx-auto max-w-[1440px] space-y-5 px-5 pt-6 sm:px-8">
      <RouterLink to="/marka/lacoste" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-lacoste.jpg" alt="Lacoste Seçili Ürünlerde %25 İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/kategori/mont" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-mont.jpg" alt="Ceket ve Mont Koleksiyonu %50'ye Varan İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/kampanyalar" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-yilbasi.jpg" alt="Yılbaşı Hediye Rehberi" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 3. Kombinlerle Tarzini Yarat -->
    <div class="pt-8">
      <ShopTheLookSection
        :products="products"
        :favorite-ids="favoriteIds"
        @toggle-favorite="toggleFavorite"
        @add-to-cart="addToCart"
      />
    </div>

    <!-- 4. Mobil Uygulama %15 + SuperKids Bannerlari -->
    <section class="mx-auto max-w-[1440px] space-y-5 px-5 pt-8 sm:px-8">
      <RouterLink to="/kampanyalar" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/home-banner-app15.jpg" alt="Mobil Uygulamaya Özel Seçili Ürünlerde %15 İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/superkids" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/home-banner-superkids.jpg" alt="SuperKids Tarz Dolu Minik Adımlar" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 5. Indirimli Markalar -->
    <BrandShowcase />

    <!-- 6. NEW DROP Banner -->
    <section class="mx-auto max-w-[1440px] px-5 pb-4 sm:px-8">
      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-newdrop.jpg" alt="New Drop Yeni Gelen Modelleri Keşfet" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 7. Sezonun Trend Koleksiyonlari (UGG | Salomon sekmeli) -->
    <TrendCollectionsSection :products="products" />

    <!-- 8. Kategorilere Goz At (Kadin | Erkek) -->
    <CategoryStrip />

    <!-- 9. Markalar / Kampanyalar / SuperKids 3'lu Kartlar (hemen Kategorilere Goz At altinda) -->
    <section class="mx-auto max-w-[1440px] px-5 pt-2 sm:px-8">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <RouterLink
          v-for="item in bottomHighlights"
          :key="item.title"
          :to="item.to"
          class="group relative block overflow-hidden rounded-2xl"
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />${highlightOverlay}
        </RouterLink>
      </div>
    </section>

    <!-- 10. Kolay Iade / Teslimat / Guvenli Odeme -->
    <section class="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8">
      <div class="grid grid-cols-1 gap-6 border-t border-neutral-200 pt-10 text-center sm:grid-cols-3">
        <div v-for="trust in trustItems" :key="trust.title" class="px-4">
          <h3 class="text-base font-bold text-neutral-950">{{ trust.title }}</h3>
          <p class="mt-1.5 text-xs leading-5 text-neutral-600">{{ trust.detail }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/index.vue'), indexVue, 'utf8')
console.log('Ana sayfa bileşenleri güncellendi (HeroSlider, TrendCollectionsSection, CategoryStrip, index.vue).')
