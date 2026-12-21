import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/catalog')
fs.mkdirSync(outDir, { recursive: true })

const HOME_ASSETS = {
  'home-hero-yilsonu.gif': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/0ac703ab-44a6-4c4f-82a4-b66ebf8f0b6b.gif',
  'home-promo-adidas.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/f76026ad-8c3e-44ce-b46e-c1dc5a323b12_size828_cropCenter.jpg',
  'home-promo-puma.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/75c4e56a-69f6-4e5b-b786-a229185198bc_size828_cropCenter.jpg',
  'home-promo-vans.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/44db8025-cee7-46f9-bfa4-af366f9fe7fd_size828_cropCenter.jpg',
  'home-banner-app15.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/ae125690-b767-4681-a557-641326899351_size1920x317_cropCenter.jpg',
  'home-banner-superkids.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/08/d6aec214-1146-4bdc-80e0-ef6561bb7f69_size1920x317_cropCenter.jpg',
}

for (const [filename, url] of Object.entries(HOME_ASSETS)) {
  const target = path.join(outDir, filename)
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) continue
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/',
    },
  })
  if (!res.ok) throw new Error(`${filename}: HTTP ${res.status}`)
  fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()))
}
console.log('Ana sayfa banner gorselleri indirildi (6/6).')

// 1) HeroSlider.vue -> Gercek SuperStep ust alan: tek kirmizi Yil Sonu banneri + 3'lu adidas/Puma/Vans kartlari
const heroVue = `<script setup lang="ts">
interface PromoCard {
  label: string
  to: string
  image: string
}

const promoCards: PromoCard[] = [
  { label: 'adidas Yıl Sonu İndirimleri', to: '/marka/adidas', image: '/images/catalog/home-promo-adidas.jpg' },
  { label: 'Puma İndirimlere Ek Sepette %15', to: '/marka/puma', image: '/images/catalog/home-promo-puma.jpg' },
  { label: 'Vans İndirimlere Ek Sepette %15', to: '/marka/vans', image: '/images/catalog/home-promo-vans.jpg' },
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
        :key="card.label"
        :to="card.to"
        class="group block overflow-hidden rounded-2xl bg-[#d6001c]"
      >
        <img
          :src="card.image"
          :alt="card.label"
          class="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </RouterLink>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/HeroSlider.vue'), heroVue, 'utf8')

// 2) CategoryStrip.vue -> Kadin / Erkek ayri gorseller, kare kart + object-contain (kafa kesilmez), baslik kartin altinda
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
    { id: 'k-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/cat-esofman.jpg' },
    { id: 'k-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/sweat-nike-kadin.jpg' },
    { id: 'k-mont', name: 'Mont', slug: 'mont', image: '/images/catalog/mont-adidas-krem.jpg' },
  ],
  Erkek: [
    { id: 'e-bere', name: 'Bere', slug: 'bere', image: '/images/catalog/live-bere-1.jpg' },
    { id: 'e-sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/adidas-gazelle.jpg' },
    { id: 'e-bot', name: 'Bot', slug: 'bot', image: '/images/catalog/ugg-tasman-erkek.jpg' },
    { id: 'e-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/esofman-siyah-erkek.jpg' },
    { id: 'e-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/sweat-nike-tech.jpg' },
    { id: 'e-mont', name: 'Mont', slug: 'mont', image: '/images/catalog/mont-nike-ceket.jpg' },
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
        <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5]">
          <img
            :src="category.image"
            :alt="\`\${gender} \${category.name}\`"
            class="size-full object-contain object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p class="mt-3 text-center text-sm font-bold text-neutral-900">{{ category.name }}</p>
      </RouterLink>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/CategoryStrip.vue'), categoryStripVue, 'utf8')

// 3) ShopTheLookSection.vue -> Dikey 1080x1310 oran + object-top ile manken kafasi tam gorunur
const shopTheLookVue = `<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '~/types'
import ProductCard from '../molecules/ProductCard.vue'

const props = withDefaults(defineProps<{
  favoriteIds?: string[]
  products?: Product[]
}>(), {
  favoriteIds: () => [],
  products: () => [],
})

const lookProducts = computed<Product[]>((): Product[] =>
  props.products.filter((product: Product): boolean =>
    ['nike-air-force-1-07', 'nike-club-fleece-hoodie', 'new-balance-logo-cap'].includes(product.slug)
  )
)

const emit = defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [product: Product]
}>()

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 1000%22%3E%3Crect width=%22800%22 height=%221000%22 fill=%22%23dddddd%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="bg-neutral-50 py-10 sm:py-14">
    <div class="mx-auto max-w-[1440px] px-5 sm:px-8">
      <header class="mb-6 flex items-end justify-between gap-4">
        <div>
          <p class="text-xs font-bold uppercase text-rose-600">Superlife stil seçkisi</p>
          <h2 class="mt-1 text-2xl font-black sm:text-3xl">Kombinlerle Tarzını Yarat</h2>
        </div>
        <RouterLink to="/arama?q=trend" class="hidden text-xs font-bold uppercase underline underline-offset-4 sm:block">
          Stili Keşfet
        </RouterLink>
      </header>

      <div class="grid items-start gap-5 lg:grid-cols-[340px_minmax(0,1fr)]">
        <RouterLink
          to="/arama?q=trend"
          class="group relative block aspect-[1080/1310] w-full overflow-hidden rounded-2xl bg-neutral-200"
        >
          <img
            src="/images/catalog/look-kombin.jpg"
            alt="Şehir stilinde günlük kombin"
            class="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            @error="handleImageError"
          />
          <span class="absolute bottom-4 left-4 rounded-md bg-white px-3.5 py-2 text-xs font-black uppercase shadow-sm">
            Günlük sokak stili
          </span>
        </RouterLink>

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
          <ProductCard
            v-for="product in lookProducts"
            :key="product.id"
            :product="product"
            :favorite="favoriteIds.includes(product.id)"
            @toggle-favorite="emit('toggle-favorite', $event)"
            @add-to-cart="emit('add-to-cart', $event)"
          />
        </div>
      </div>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/ShopTheLookSection.vue'), shopTheLookVue, 'utf8')

// 4) BrandShowcase.vue -> Kare kart + object-contain, ayakkabilar kesilmeden tam gorunur
const brandShowcaseVue = `<script setup lang="ts">
interface FeaturedBrand {
  label: string
  subtitle: string
  slug: string
  image: string
}

const brands: FeaturedBrand[] = [
  { label: 'Nike', subtitle: "Seçili Modeller", slug: 'nike', image: '/images/catalog/nike-af1-beyaz.jpg' },
  { label: 'adidas Originals', subtitle: "%50'ye Varan İndirim", slug: 'adidas', image: '/images/catalog/adidas-samba-beyaz.jpg' },
  { label: 'New Balance', subtitle: 'Trend Koleksiyon', slug: 'new-balance', image: '/images/catalog/nb-9060-gri.jpg' },
  { label: 'Puma', subtitle: "%50'ye Varan İndirim", slug: 'puma', image: '/images/catalog/puma-speedcat-kirmizi.jpg' },
  { label: 'Vans', subtitle: "%50'ye Varan İndirim", slug: 'vans', image: '/images/catalog/vans-krem.jpg' },
  { label: 'Converse', subtitle: "%40'a Varan İndirim", slug: 'converse', image: '/images/catalog/converse-siyah.jpg' },
  { label: 'Lacoste', subtitle: 'Avantajlı Fiyatlar', slug: 'lacoste', image: '/images/catalog/lacoste-backcourt.jpg' },
  { label: 'UGG', subtitle: 'Kış Koleksiyonu', slug: 'ugg', image: '/images/catalog/ugg-ultra-mini.jpg' },
]

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22%3E%3Crect width=%22400%22 height=%22400%22 fill=%22%23f5f5f5%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14">
    <h2 class="mb-6 text-2xl font-black sm:text-3xl">İndirimli Markalar</h2>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
      <RouterLink
        v-for="brand in brands"
        :key="brand.label"
        :to="\`/marka/\${brand.slug}\`"
        class="group block"
      >
        <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-3">
          <img
            :src="brand.image"
            :alt="brand.label"
            class="size-full object-contain transition-transform duration-500 group-hover:scale-105"
            @error="handleImageError"
          />
        </div>
        <p class="mt-2.5 text-center text-xs font-black uppercase text-neutral-900">{{ brand.label }}</p>
        <p class="mt-0.5 text-center text-[11px] font-medium text-neutral-500">{{ brand.subtitle }}</p>
      </RouterLink>
    </div>
  </section>
</template>
`
fs.writeFileSync(path.resolve('app/components/organisms/BrandShowcase.vue'), brandShowcaseVue, 'utf8')

// 5) app/pages/index.vue -> Gercek SuperStep ana sayfa siralamasi (tum bannerlar w-full h-auto, sifir kirpma)
const indexVue = `<script setup lang="ts">
import { computed, inject } from 'vue'
import type { Product } from '~/types'
import { useProductStore } from '../stores/productsStore'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { applyPageSeo } from '../composables/useSeo'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'
import HeroSlider from '../components/organisms/HeroSlider.vue'
import CategoryStrip from '../components/organisms/CategoryStrip.vue'
import ProductGrid from '../components/organisms/ProductGrid.vue'
import ShopTheLookSection from '../components/organisms/ShopTheLookSection.vue'
import BrandShowcase from '../components/organisms/BrandShowcase.vue'

const cartStore = useCartStore()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const { data, pending, error } = await useAsyncData<Product[]>(
  'home-products',
  async (): Promise<Product[]> => {
    await productStore.loadCatalog()
    return productStore.products
  }
)

const products = computed<Product[]>((): Product[] => data.value ?? productStore.products)
const favoriteIds = computed<string[]>((): string[] => favoritesStore.favoriteIds)
const catalogError = computed<string>(() => error.value?.message || productStore.error)
const trendProducts = computed<Product[]>((): Product[] => products.value
  .filter((product: Product): boolean => product.isNew || ['nike-air-force-1-07', 'new-balance-530'].includes(product.slug))
  .slice(0, 8))
const saleProducts = computed<Product[]>((): Product[] => products.value
  .filter((product: Product): boolean => product.discountRate > 0)
  .slice(0, 8))

const bottomHighlights = [
  { title: 'Markalar', to: '/marka/nike', image: '/images/catalog/banner-markalar.jpg' },
  { title: 'Kampanyalar', to: '/kampanyalar', image: '/images/catalog/banner-kampanyalar.jpg' },
  { title: 'SuperKids', to: '/superkids', image: '/images/catalog/world-superkids.jpg' },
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
    <section class="mx-auto max-w-[1440px] px-5 pb-6 sm:px-8">
      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-newdrop.jpg" alt="New Drop Yeni Gelen Modelleri Keşfet" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 7. Trend Modeller & Yeni Gelenler -->
    <section class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8">
      <BaseAlert v-if="catalogError" type="error" title="Ürünler yüklenemedi">{{ catalogError }}</BaseAlert>
      <div v-else-if="pending" class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>
      <ProductGrid
        v-else
        title="Trend Modeller & Yeni Gelenler"
        :products="trendProducts"
        :favorite-ids="favoriteIds"
        view-all-to="/arama?q=yeni"
        @toggle-favorite="toggleFavorite"
        @add-to-cart="addToCart"
      />
    </section>

    <!-- 8. Kategorilere Goz At (Kadin / Erkek farkli gorseller) -->
    <CategoryStrip />

    <!-- 9. Indirimdeki Firsatlar -->
    <section class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8">
      <BaseAlert v-if="catalogError" type="error" title="Ürünler yüklenemedi">{{ catalogError }}</BaseAlert>
      <div v-else-if="pending" class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>
      <ProductGrid
        v-else
        title="İndirimdeki Fırsatlar"
        :products="saleProducts"
        :favorite-ids="favoriteIds"
        view-all-to="/kampanyalar"
        @toggle-favorite="toggleFavorite"
        @add-to-cart="addToCart"
      />
    </section>

    <!-- 10. Markalar / Kampanyalar / SuperKids 3'lu Kesfet Kartlari -->
    <section class="mx-auto max-w-[1440px] px-5 pt-4 sm:px-8">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <RouterLink
          v-for="item in bottomHighlights"
          :key="item.title"
          :to="item.to"
          class="group block overflow-hidden rounded-2xl"
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </RouterLink>
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/index.vue'), indexVue, 'utf8')
console.log('5 ana sayfa dosyasi gercek SuperStep dizilimine gore guncellendi.')
