import fs from 'node:fs'
import path from 'node:path'

// 1) app/pages/superkids.vue -> Eski birebir SuperKids tasarimi + calisan rotalar + SEO
const superkidsVue = `<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { ArrowRight, Check, RotateCcw, ShieldCheck } from 'lucide-vue-next'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'
import type { Product } from '~/types'
import SuperKidsProductCard from '../components/molecules/SuperKidsProductCard.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()

await useAsyncData('superkids-products', async (): Promise<Product[]> => {
  await productStore.loadProducts()
  return productStore.products
})

applyPageSeo({
  title: 'SuperKids | Çocuk Ayakkabı ve Giyim | SuperStep',
  description: 'Çocuk sneaker, ayakkabı, bot ve giyim koleksiyonlarını SuperKids dünyasında keşfet.',
  ogTitle: 'SuperKids | SuperStep',
  ogDescription: 'Çocuklara özel sneaker, bot ve giyim seçkisi.',
})

const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')
const collectionTab = ref<'UGG' | 'Igor'>('UGG')
const brandTab = ref<'Converse' | 'Puma' | 'Vans'>('Converse')
const categoryRail = ref<HTMLElement | null>(null)

const childProducts = computed<Product[]>((): Product[] =>
  productStore.products.filter((product: Product): boolean => product.gender === 'Çocuk')
)

const uggProducts = computed<Product[]>((): Product[] => {
  const kids = childProducts.value.filter((product: Product): boolean => product.brand === 'UGG')
  return kids.length ? kids : productStore.products.filter((product: Product): boolean => product.brand === 'UGG').slice(0, 6)
})

const igorProducts = computed<Product[]>((): Product[] => {
  const kids = childProducts.value.filter((product: Product): boolean => product.brand === 'Igor')
  return kids.length ? kids : productStore.products.filter((product: Product): boolean => product.brand === 'Igor').slice(0, 6)
})

const featuredProducts = computed<Product[]>((): Product[] =>
  collectionTab.value === 'UGG' ? uggProducts.value : igorProducts.value
)

const brandProducts = computed<Product[]>((): Product[] => {
  const kids = childProducts.value.filter((product: Product): boolean => product.brand === brandTab.value)
  return kids.length ? kids : productStore.products.filter((product: Product): boolean => product.brand === brandTab.value).slice(0, 6)
})

const popularProducts = computed<Product[]>((): Product[] => {
  const kids = childProducts.value.filter((product: Product): boolean =>
    ['New Balance', 'adidas', 'Skechers'].includes(product.brand)
  )
  return kids.length ? kids : childProducts.value.slice(0, 8)
})

const brandBanners = [
  { title: 'New Balance', image: '/images/superkids/brand-new-balance.jpg', to: '/marka/new-balance' },
  { title: 'adidas', image: '/images/superkids/brand-adidas.jpg', to: '/marka/adidas' },
  { title: 'Skechers', image: '/images/superkids/brand-skechers.jpg', to: '/arama?q=Skechers' },
]

const categories = [
  { title: 'Bot', image: '/images/superkids/category-bot.jpg', to: '/kategori/bot' },
  { title: 'Sweatshirt', image: '/images/superkids/category-sweatshirt.jpg', to: '/kategori/sweatshirt' },
  { title: 'Mont', image: '/images/superkids/category-mont.jpg', to: '/kategori/mont' },
  { title: 'Eşofman Altı', image: '/images/superkids/category-jogger.jpg', to: '/kategori/esofman-alti' },
  { title: 'Çanta', image: '/images/superkids/category-canta.jpg', to: '/kategori/canta' },
]

const trusted = [
  { title: 'Kolay İade', detail: '30 gün içinde kolay iade', icon: RotateCcw },
  { title: 'Teslimat', detail: 'Hızlı ve güvenli teslimat', icon: Check },
  { title: 'Güvenli Ödeme', detail: 'Güvenli ödeme altyapısı', icon: ShieldCheck },
]

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}

function toggleFavorite(product: Product): void {
  favorites.toggleFavorite(product)
}
</script>

<template>
  <div class="bg-white pb-10">
    <div class="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:space-y-7 sm:px-7 sm:py-7 lg:px-10">
      <RouterLink to="/kampanyalar" class="group block overflow-hidden rounded-2xl bg-neutral-100">
        <img src="/images/superkids/banner-avantajli.jpg" alt="Avantajlı Fiyatlar" class="block h-auto w-full" />
      </RouterLink>

      <RouterLink to="/kategori/mont" class="group block overflow-hidden rounded-2xl bg-neutral-100">
        <picture>
          <source media="(max-width: 640px)" srcset="/images/superkids/banner-jacket-coat-mobile.jpg" />
          <img src="/images/superkids/banner-jacket-coat.jpg" alt="Ceket & Mont Koleksiyonu" class="block h-auto w-full" />
        </picture>
      </RouterLink>

      <RouterLink to="/kampanyalar" class="group relative block overflow-hidden rounded-2xl bg-neutral-100">
        <img src="/images/superkids/banner-year-end.jpg" alt="Yılbaşı Hediye Rehberi" class="block h-auto w-full" />
        <span class="absolute bottom-[9%] right-[8%] rounded-full bg-white px-5 py-2 text-xs font-bold uppercase shadow-sm">Keşfet</span>
      </RouterLink>

      <section class="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4" aria-label="Öne çıkan markalar">
        <RouterLink
          v-for="brand in brandBanners"
          :key="brand.title"
          :to="brand.to"
          class="overflow-hidden rounded-2xl bg-neutral-100"
        >
          <img :src="brand.image" :alt="brand.title" class="aspect-[1.5/1] w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
        </RouterLink>
      </section>

      <section class="overflow-hidden rounded-2xl bg-white pt-2">
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3">
          <h2 class="text-xl font-black sm:text-2xl">Öne Çıkan Koleksiyonlar</h2>
          <div class="flex gap-5" role="tablist" aria-label="Koleksiyon seçimi">
            <button
              v-for="tab in (['UGG', 'Igor'] as const)"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="collectionTab === tab"
              class="cursor-pointer border-b-2 pb-2 text-sm font-bold"
              :class="collectionTab === tab ? 'border-black text-black' : 'border-transparent text-neutral-500'"
              @click="collectionTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </header>

        <div class="grid overflow-hidden rounded-2xl bg-[#f7f7f7] lg:grid-cols-[0.8fr_1.2fr]">
          <div class="flex min-h-[260px] flex-col justify-center bg-white p-7 sm:p-10">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">SUPERKIDS</p>
            <h3 class="mt-2 text-3xl font-black uppercase">{{ collectionTab }}</h3>
            <p class="mt-2 text-sm text-neutral-600">
              {{ collectionTab === 'UGG' ? 'Hep Sıcak Kal' : 'Minik adımlara renkli konfor' }}
            </p>
            <RouterLink
              :to="collectionTab === 'UGG' ? '/marka/ugg' : '/arama?q=Igor'"
              class="mt-6 inline-flex min-h-10 w-fit items-center rounded-full bg-black px-5 text-xs font-bold uppercase text-white transition-colors hover:bg-neutral-700"
            >
              Koleksiyonu Keşfet
            </RouterLink>
          </div>

          <img
            v-if="collectionTab === 'UGG'"
            src="/images/superkids/ugg-hero.jpg"
            alt="UGG koleksiyonu"
            class="min-h-[240px] w-full object-cover lg:h-full"
          />
          <div v-else class="flex min-h-[240px] items-center justify-center bg-[#f7f7f7] p-6 lg:h-full">
            <img
              src="/images/superkids/igor-verona-bebek-pembe.jpg"
              alt="Igor koleksiyonu"
              class="max-h-[280px] w-auto object-contain"
            />
          </div>
        </div>

        <div class="mt-5 flex snap-x gap-4 overflow-x-auto pb-2" aria-label="Koleksiyon ürünleri">
          <SuperKidsProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
            :favorite="favorites.isFavorite(product.id)"
            @toggle-favorite="toggleFavorite"
            @add-to-cart="addToCart"
          />
        </div>
      </section>

      <section>
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3">
          <h2 class="text-xl font-black sm:text-2xl">New Balance · adidas · Skechers</h2>
          <RouterLink to="/marka/new-balance" class="text-xs font-bold uppercase underline">Markaları Gör</RouterLink>
        </header>
        <div class="flex snap-x gap-4 overflow-x-auto pb-2">
          <SuperKidsProductCard
            v-for="product in popularProducts"
            :key="product.id"
            :product="product"
            :favorite="favorites.isFavorite(product.id)"
            @toggle-favorite="toggleFavorite"
            @add-to-cart="addToCart"
          />
        </div>
      </section>

      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl bg-neutral-100">
        <picture>
          <source media="(max-width: 640px)" srcset="/images/superkids/banner-new-arrivals-mobile.jpg" />
          <img src="/images/superkids/banner-new-arrivals.jpg" alt="Yeni Gelenler" class="block h-auto w-full" />
        </picture>
      </RouterLink>

      <section>
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-xl font-black sm:text-2xl">Popüler Kategoriler</h2>
          <button
            type="button"
            class="grid size-9 cursor-pointer place-items-center rounded-full border border-neutral-300"
            aria-label="Kategorileri kaydır"
            @click="categoryRail?.scrollBy({ left: 260, behavior: 'smooth' })"
          >
            <ArrowRight :size="18" />
          </button>
        </div>
        <div ref="categoryRail" class="flex snap-x gap-3 overflow-x-auto pb-2">
          <RouterLink
            v-for="category in categories"
            :key="category.title"
            :to="category.to"
            class="w-[42vw] max-w-[220px] shrink-0 snap-start overflow-hidden rounded-xl bg-[#f7f7f7]"
          >
            <img :src="category.image" :alt="category.title" class="aspect-square w-full object-contain p-2" />
            <span class="block px-4 py-3 text-sm font-bold">{{ category.title }}</span>
          </RouterLink>
        </div>
      </section>

      <section>
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3">
          <h2 class="text-xl font-black sm:text-2xl">Sezonun Favori Markaları</h2>
          <div class="flex gap-5" role="tablist" aria-label="Marka seçimi">
            <button
              v-for="tab in (['Converse', 'Puma', 'Vans'] as const)"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="brandTab === tab"
              class="cursor-pointer border-b-2 pb-2 text-sm font-bold"
              :class="brandTab === tab ? 'border-black text-black' : 'border-transparent text-neutral-500'"
              @click="brandTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </header>

        <div class="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
          <img
            v-if="brandTab === 'Converse'"
            src="/images/superkids/brand-converse-card.jpg"
            alt="Converse"
            class="hidden aspect-[0.7/1] w-full rounded-xl object-cover lg:block"
          />
          <div v-else class="hidden aspect-[0.7/1] items-center justify-center rounded-xl bg-[#f7f7f7] text-2xl font-black uppercase lg:flex">
            {{ brandTab }}
          </div>
          <div class="flex snap-x gap-4 overflow-x-auto pb-2">
            <SuperKidsProductCard
              v-for="product in brandProducts"
              :key="product.id"
              :product="product"
              :favorite="favorites.isFavorite(product.id)"
              @toggle-favorite="toggleFavorite"
              @add-to-cart="addToCart"
            />
          </div>
        </div>
      </section>

      <section class="grid gap-3 rounded-2xl bg-[#f7f7f7] px-5 py-6 sm:grid-cols-3 sm:gap-6 sm:px-8" aria-label="Alışveriş güvenceleri">
        <div v-for="item in trusted" :key="item.title" class="flex items-center gap-3">
          <component :is="item.icon" :size="22" :stroke-width="1.7" />
          <div>
            <h3 class="text-xs font-bold uppercase">{{ item.title }}</h3>
            <p class="mt-1 text-xs text-neutral-500">{{ item.detail }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/superkids.vue'), superkidsVue, 'utf8')

// 2) app/pages/house-of-superstep.vue -> Sokak kulturu & giyim kanal sayfasi
const hosVue = `<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { Product } from '~/types'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'
import ProductCard from '../components/molecules/ProductCard.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

await useAsyncData('house-of-superstep-products', async (): Promise<Product[]> => {
  await productStore.loadProducts()
  return productStore.products
})

applyPageSeo({
  title: 'House of SuperStep | Sokak Kültürü, Giyim ve İkonik Sneaker',
  description: 'Sokak stiline benzersiz dokunuşlar yapan sneaker, giyim ve aksesuar koleksiyonlarını House of SuperStep dünyasında keşfet.',
  ogTitle: 'House of SuperStep | Sokak Stili',
  ogDescription: 'Şehir kültürü, tasarım sneaker ve sokak giyimi bir arada.',
})

type HosTab = 'all' | 'giyim' | 'sneaker' | 'aksesuar'
const activeTab = ref<HosTab>('all')

const tabOptions: { key: HosTab; label: string }[] = [
  { key: 'all', label: 'Öne Çıkanlar' },
  { key: 'giyim', label: 'Sokak Giyimi' },
  { key: 'sneaker', label: 'İkonik Sneaker' },
  { key: 'aksesuar', label: 'Aksesuar' },
]

const editorialCards = [
  { title: 'Ceket & Mont', subtitle: 'Kış sokak stili', image: '/images/catalog/mont-adidas-krem.jpg', to: '/kategori/mont' },
  { title: 'Sweatshirt', subtitle: 'Oversize & fleece', image: '/images/catalog/sweat-nike-tech.jpg', to: '/kategori/sweatshirt' },
  { title: 'İkonik Sneaker', subtitle: 'Samba, Dunk, 9060', image: '/images/catalog/adidas-samba-siyah.jpg', to: '/kategori/sneaker' },
  { title: 'Bere & Çanta', subtitle: 'Tamamlayıcı parçalar', image: '/images/catalog/cat-canta.jpg', to: '/kategori/canta' },
]

const curatedProducts = computed<Product[]>((): Product[] => {
  const all = productStore.products
  if (activeTab.value === 'giyim') {
    return all.filter((p: Product): boolean => ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(p.categorySlug)).slice(0, 8)
  }
  if (activeTab.value === 'sneaker') {
    return all.filter((p: Product): boolean => p.categorySlug === 'sneaker' && ['Nike', 'adidas', 'New Balance', 'Vans', 'Converse'].includes(p.brand)).slice(0, 8)
  }
  if (activeTab.value === 'aksesuar') {
    return all.filter((p: Product): boolean => ['bere', 'canta', 'aksesuar'].includes(p.categorySlug)).slice(0, 8)
  }
  return all.filter((p: Product): boolean => p.isFeatured || p.isNew).slice(0, 8)
})

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}

function toggleFavorite(product: Product): void {
  favorites.toggleFavorite(product)
}
</script>

<template>
  <div class="bg-white pb-14">
    <section class="mx-auto max-w-[1440px] space-y-5 px-5 pt-5 sm:px-8 sm:pt-7">
      <div class="grid items-center gap-6 overflow-hidden rounded-2xl bg-[#111111] p-6 text-white sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.22em] text-rose-500">HOUSE OF SUPERSTEP</p>
          <h1 class="mt-3 text-3xl font-black uppercase leading-tight sm:text-5xl">
            Sokak Kültürünün Buluşma Noktası.
          </h1>
          <p class="mt-4 max-w-xl text-sm leading-6 text-neutral-300">
            Şehrin ritmini yakalayan sneaker ikonları, katmanlı sokak giyimi ve seçili koleksiyonlar tek çatı altında.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <RouterLink to="/kategori/giyim" class="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase text-black transition-colors hover:bg-neutral-200">
              Giyim Koleksiyonu
            </RouterLink>
            <RouterLink to="/kategori/sneaker" class="rounded-full border border-white/40 px-6 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-white hover:text-black">
              Sneaker Seçkisi
            </RouterLink>
          </div>
        </div>
        <div class="overflow-hidden rounded-xl bg-neutral-900">
          <img src="/images/catalog/look-kombin.jpg" alt="House of SuperStep Sokak Stili" class="aspect-[4/4.3] w-full object-cover object-top" />
        </div>
      </div>

      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl">
        <img src="/images/catalog/banner-newdrop.jpg" alt="House of SuperStep Yeni Gelenler" class="block h-auto w-full" />
      </RouterLink>

      <div class="grid grid-cols-2 gap-4 pt-2 lg:grid-cols-4">
        <RouterLink
          v-for="card in editorialCards"
          :key="card.title"
          :to="card.to"
          class="group block overflow-hidden rounded-2xl bg-[#f5f5f5]"
        >
          <div class="aspect-square overflow-hidden p-3">
            <img :src="card.image" :alt="card.title" class="size-full object-contain transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div class="bg-white px-4 py-3 text-center">
            <p class="text-sm font-black uppercase text-neutral-950">{{ card.title }}</p>
            <p class="mt-0.5 text-xs text-neutral-500">{{ card.subtitle }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
        <h2 class="text-2xl font-black sm:text-3xl">House of SuperStep Seçkisi</h2>
        <div class="flex flex-wrap items-center gap-5 text-sm font-bold">
          <button
            v-for="tab in tabOptions"
            :key="tab.key"
            type="button"
            class="cursor-pointer border-b-2 pb-1 transition-colors"
            :class="activeTab === tab.key ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
        <ProductCard
          v-for="product in curatedProducts"
          :key="product.id"
          :product="product"
          :favorite="favorites.isFavorite(product.id)"
          @toggle-favorite="toggleFavorite"
          @add-to-cart="addToCart"
        />
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/house-of-superstep.vue'), hosVue, 'utf8')

// 3) app/pages/heartbeat.vue -> Performans & kosu kanal sayfasi
const heartbeatVue = `<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import type { Product } from '~/types'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'
import ProductCard from '../components/molecules/ProductCard.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

await useAsyncData('heartbeat-products', async (): Promise<Product[]> => {
  await productStore.loadProducts()
  return productStore.products
})

applyPageSeo({
  title: 'HeartBeat | Koşu ve Performans Koleksiyonu | SuperStep',
  description: 'Performansın kalbi HeartBeat ile koşu ayakkabıları, Salomon, Nike, Skechers ve aktif spor koleksiyonlarını keşfet.',
  ogTitle: 'HeartBeat | Performansın Kalbi',
  ogDescription: 'Koşu, antrenman ve outdoor performans modelleri.',
})

type HeartbeatBrand = 'Tümü' | 'Salomon' | 'Nike' | 'Skechers' | 'New Balance'
const activeBrand = ref<HeartbeatBrand>('Tümü')
const brandTabs: HeartbeatBrand[] = ['Tümü', 'Salomon', 'Nike', 'Skechers', 'New Balance']

const focusCards = [
  { title: 'Koşu Ayakkabısı', subtitle: 'Yol & parkur performansı', image: '/images/catalog/salomon-aeroglide.jpg', to: '/kategori/kosu-ayakkabisi' },
  { title: 'Trail & Outdoor', subtitle: 'Salomon XT & Genesis', image: '/images/catalog/salomon-genesis.jpg', to: '/marka/salomon' },
  { title: 'Günlük Antrenman', subtitle: 'Hafif yastıklama', image: '/images/catalog/skechers-gorun.jpg', to: '/arama?q=koşu' },
  { title: 'Aktif Giyim', subtitle: 'Nefes alan katmanlar', image: '/images/catalog/sweat-nike-kadin.jpg', to: '/kategori/giyim' },
]

const performanceProducts = computed<Product[]>((): Product[] => {
  const all = productStore.products
  if (activeBrand.value !== 'Tümü') {
    return all.filter((p: Product): boolean => p.brand === activeBrand.value).slice(0, 8)
  }
  const running = all.filter((p: Product): boolean =>
    p.categorySlug === 'kosu-ayakkabisi' || ['Salomon', 'Skechers'].includes(p.brand)
  )
  return running.slice(0, 8)
})

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}

function toggleFavorite(product: Product): void {
  favorites.toggleFavorite(product)
}
</script>

<template>
  <div class="bg-white pb-14">
    <section class="mx-auto max-w-[1440px] space-y-6 px-5 pt-5 sm:px-8 sm:pt-7">
      <div class="overflow-hidden rounded-2xl bg-[#0e1117] p-6 text-white sm:p-10">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#b8c3e8]">HEARTBEAT PERFORMANCE</p>
            <h1 class="mt-2 text-3xl font-black uppercase sm:text-5xl">Performansın Kalbi Burada Atıyor.</h1>
            <p class="mt-3 max-w-xl text-sm leading-6 text-neutral-300">
              Koşu, trail ve günlük antrenman için yüksek tepkili taban teknolojileri ve hafif yapılar bir arada.
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <RouterLink to="/kategori/kosu-ayakkabisi" class="rounded-full bg-white px-6 py-3 text-xs font-bold uppercase text-black transition-colors hover:bg-neutral-200">
              Koşu Modelleri
            </RouterLink>
            <RouterLink to="/marka/salomon" class="rounded-full border border-white/40 px-6 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-white hover:text-black">
              Salomon Koleksiyonu
            </RouterLink>
          </div>
        </div>

        <RouterLink to="/marka/salomon" class="mt-6 block overflow-hidden rounded-xl bg-black">
          <video
            src="/images/catalog/trend-salomon-video.mp4"
            autoplay
            loop
            muted
            playsinline
            class="block h-auto w-full"
          />
        </RouterLink>
      </div>

      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <RouterLink
          v-for="card in focusCards"
          :key="card.title"
          :to="card.to"
          class="group block overflow-hidden rounded-2xl bg-[#f5f5f5]"
        >
          <div class="aspect-square overflow-hidden p-3">
            <img :src="card.image" :alt="card.title" class="size-full object-contain transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div class="bg-white px-4 py-3 text-center">
            <p class="text-sm font-black uppercase text-neutral-950">{{ card.title }}</p>
            <p class="mt-0.5 text-xs text-neutral-500">{{ card.subtitle }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mx-auto max-w-[1440px] px-5 pt-12 sm:px-8">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-3">
        <h2 class="text-2xl font-black sm:text-3xl">Performans Seçkisi</h2>
        <div class="flex flex-wrap items-center gap-5 text-sm font-bold">
          <button
            v-for="brand in brandTabs"
            :key="brand"
            type="button"
            class="cursor-pointer border-b-2 pb-1 transition-colors"
            :class="activeBrand === brand ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
            @click="activeBrand = brand"
          >
            {{ brand }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
        <ProductCard
          v-for="product in performanceProducts"
          :key="product.id"
          :product="product"
          :favorite="favorites.isFavorite(product.id)"
          @toggle-favorite="toggleFavorite"
          @add-to-cart="addToCart"
        />
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/heartbeat.vue'), heartbeatVue, 'utf8')

// 4) app/components/organisms/AppHeader.vue -> 4 kanalin tamami aktif cerceve + kendi sayfasina bagli
const headerVue = `<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-vue-next'
import SearchBar from '../molecules/SearchBar.vue'
import { useProductStore } from '../../stores/productsStore'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface HeaderLink {
  label: string
  to: string
  sale?: boolean
}

const { cartCount = 0, favoriteCount = 0 } = defineProps<{
  cartCount?: number
  favoriteCount?: number
}>()
const emit = defineEmits<{
  'open-cart': []
}>()
const route = useRoute()
const productStore = useProductStore()
const menuOpen = ref<boolean>(false)
const searchOpen = ref<boolean>(false)

const channel = computed<HeaderChannel>((): HeaderChannel => {
  if (route.path.startsWith('/superkids')) return 'kids'
  if (route.path.startsWith('/house-of-superstep')) return 'house'
  if (route.path.startsWith('/heartbeat')) return 'heartbeat'
  return 'superstep'
})

const links = computed<HeaderLink[]>((): HeaderLink[] => {
  if (channel.value === 'kids') {
    return [
      { label: 'KIZ ÇOCUK', to: '/superkids' },
      { label: 'ERKEK ÇOCUK', to: '/superkids' },
      { label: 'AKSESUAR', to: '/kategori/canta' },
      { label: 'MARKALAR', to: '/marka/nike' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  if (channel.value === 'house') {
    return [
      { label: 'SOKAK GİYİMİ', to: '/kategori/giyim' },
      { label: 'SNEAKER', to: '/kategori/sneaker' },
      { label: 'MONT & CEKET', to: '/kategori/mont' },
      { label: 'SWEATSHIRT', to: '/kategori/sweatshirt' },
      { label: 'AKSESUAR', to: '/kategori/canta' },
      { label: 'YENİ GELENLER', to: '/arama?q=yeni' },
    ]
  }
  if (channel.value === 'heartbeat') {
    return [
      { label: 'KOŞU AYAKKABISI', to: '/kategori/kosu-ayakkabisi' },
      { label: 'SALOMON', to: '/marka/salomon' },
      { label: 'NIKE', to: '/marka/nike' },
      { label: 'NEW BALANCE', to: '/marka/new-balance' },
      { label: 'SPOR GİYİM', to: '/kategori/giyim' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  return [
    { label: 'Kadın', to: '/kategori/kadin' },
    { label: 'Erkek', to: '/kategori/erkek' },
    { label: 'Çocuk', to: '/superkids' },
    { label: 'Giyim', to: '/kategori/giyim' },
    { label: 'Markalar', to: '/marka/nike' },
    { label: 'İndirim', to: '/kampanyalar' },
    { label: 'Trend Modeller', to: '/arama?q=yeni' },
  ]
})

const logoTo = computed<string>((): string => {
  if (channel.value === 'kids') return '/superkids'
  if (channel.value === 'house') return '/house-of-superstep'
  if (channel.value === 'heartbeat') return '/heartbeat'
  return '/'
})

const logoLabel = computed<string>((): string => {
  if (channel.value === 'kids') return 'Super KIDS'
  if (channel.value === 'house') return 'House of SuperStep'
  if (channel.value === 'heartbeat') return 'HeartBeat'
  return 'SuperStep'
})

onMounted((): void => {
  if (productStore.products.length === 0) void productStore.loadProducts()
})
</script>

<template>
  <header class="relative z-30 bg-white text-black">
    <template v-if="channel === 'kids'">
      <div class="flex min-h-10 items-center justify-center gap-3 bg-rose-600 px-4 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
        <span>SuperMember'a Katıl, Puanlarını Biriktir, Hediye Çeki Kazan!</span>
        <RouterLink to="/kayit" class="rounded-full bg-black px-4 py-1.5 text-[10px] font-bold uppercase text-white">Üye Ol</RouterLink>
      </div>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-semibold text-white sm:text-xs">Bonus kartlara özel vade farksız 4 taksit!</div>
    </template>
    <template v-else>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-bold text-white sm:text-xs">APP'e Özel Seçili Ürünlerde %15 İndirim! Kupon Kodu: APP15</div>
    </template>
    <div class="hidden min-h-9 items-center justify-between bg-white px-5 text-[10px] font-semibold sm:flex sm:px-7">
      <nav class="flex items-center gap-3" aria-label="Grup markaları">
        <RouterLink to="/" class="rounded-full px-3 py-1" :class="channel === 'superstep' ? 'border border-black text-rose-600' : ''"><strong>SuperStep</strong></RouterLink>
        <RouterLink to="/superkids" class="rounded-full px-3 py-1" :class="channel === 'kids' ? 'border border-black' : ''"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-6 w-[92px] object-contain" /></RouterLink>
        <RouterLink to="/house-of-superstep" class="rounded-full px-3 py-1 font-black uppercase" :class="channel === 'house' ? 'border border-black text-rose-600' : ''">House of SuperStep</RouterLink>
        <RouterLink to="/heartbeat" class="rounded-full px-3 py-1 font-black italic" :class="channel === 'heartbeat' ? 'border border-black text-black' : ''">HeartBeat</RouterLink>
      </nav>
      <nav class="flex items-center gap-5" aria-label="Yardım bağlantıları"><RouterLink to="/magazalar">Mağazalar</RouterLink><RouterLink to="/sss">Yardım & Destek</RouterLink></nav>
    </div>
    <div class="mx-auto flex min-h-[76px] max-w-[1440px] items-center gap-2 px-4 sm:px-7">
      <button type="button" class="grid size-10 shrink-0 place-items-center md:hidden" aria-label="Menüyü aç" @click="menuOpen = true"><Menu :size="22" /></button>
      <RouterLink :to="logoTo" class="shrink-0 text-[23px] font-black uppercase tracking-[0.08em]" :class="channel === 'kids' ? 'text-sky-600' : ''">
        <template v-if="channel === 'kids'"><img src="/images/superkids/logo-superkids.png" alt="Super KIDS" class="h-10 w-[155px] object-contain object-left" /></template>
        <template v-else-if="channel === 'house'"><span class="text-[15px] tracking-normal">House of </span><span class="text-[#d71920]">SuperStep</span></template>
        <template v-else-if="channel === 'heartbeat'"><span class="italic tracking-normal">HeartBeat</span></template>
        <template v-else>{{ logoLabel }}</template>
      </RouterLink>
      <nav class="hidden flex-1 items-center justify-center gap-4 xl:flex" aria-label="Ana menü"><RouterLink v-for="link in links" :key="link.label" :to="link.to" class="whitespace-nowrap text-[11px] font-bold uppercase tracking-wider hover:text-rose-600" :class="link.sale ? 'text-rose-600' : ''">{{ link.label }}</RouterLink></nav>
      <div class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-0">
        <img v-if="channel === 'kids'" src="/images/superkids/logo-supermember.svg" alt="super members" class="mr-2 hidden h-7 w-auto lg:block" />
        <div v-else class="hidden text-right sm:block"><RouterLink to="/hesabim" class="block text-[10px] font-black uppercase">SuperMember</RouterLink><span class="block text-[10px] text-neutral-600"><RouterLink to="/kayit">Üye Ol</RouterLink> / <RouterLink to="/giris">Giriş Yap</RouterLink></span></div>
        <button type="button" class="grid size-10 place-items-center" aria-label="Aramayı aç" :aria-expanded="searchOpen" @click="searchOpen = !searchOpen"><Search :size="21" /></button>
        <RouterLink to="/hesabim" class="grid size-10 place-items-center" aria-label="Hesabım"><UserRound :size="21" /></RouterLink>
        <RouterLink to="/hesabim/favorilerim" class="relative grid size-10 place-items-center" aria-label="Favorilerim"><Heart :size="21" /><span v-if="favoriteCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ favoriteCount }}</span></RouterLink>
        <button type="button" class="grid size-10 place-items-center" aria-label="Sepeti aç" @click="emit('open-cart')"><span class="relative grid size-9 place-items-center"><ShoppingBag :size="20" /><span v-if="cartCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ cartCount }}</span></span></button>
      </div>
    </div>
    <Transition name="search-panel"><div v-if="searchOpen" class="mx-auto max-w-[1440px] border-t border-neutral-100 px-5 py-3 sm:px-8"><div class="mx-auto max-w-2xl"><SearchBar :products="productStore.products" /></div></div></Transition>
    <div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 md:hidden" @click.self="menuOpen = false"><nav class="h-full w-[min(84vw,360px)] bg-white p-5" aria-label="Mobil menü"><div class="mb-7 flex items-center justify-between"><RouterLink :to="logoTo" class="text-xl font-black uppercase" @click="menuOpen = false">{{ logoLabel }}</RouterLink><button type="button" class="grid size-10 place-items-center" aria-label="Menüyü kapat" @click="menuOpen = false"><X :size="22" /></button></div><RouterLink v-for="link in links" :key="link.label" :to="link.to" class="block border-b border-neutral-200 py-4 text-sm font-bold uppercase" :class="link.sale ? 'text-rose-600' : ''" @click="menuOpen = false">{{ link.label }}</RouterLink></nav></div>
  </header>
</template>

<style scoped>
.search-panel-enter-active, .search-panel-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.search-panel-enter-from, .search-panel-leave-to { opacity: 0; transform: translateY(-5px); }
.announcement-enter-active, .announcement-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.announcement-enter-from { opacity: 0; transform: translateY(4px); }
.announcement-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
`
fs.writeFileSync(path.resolve('app/components/organisms/AppHeader.vue'), headerVue, 'utf8')
console.log('TAMAM: superkids.vue geri yuklendi, house-of-superstep.vue, heartbeat.vue ve AppHeader.vue guncellendi.')
