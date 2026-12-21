<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, Truck } from 'lucide-vue-next'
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
const brandRail = ref<HTMLElement | null>(null)
const brandPosters: Record<'Converse' | 'Puma' | 'Vans', string> = {
  Converse: '/images/superkids/brand-converse-card.jpg',
  Puma: '/images/superkids/brand-puma-card.jpg',
  Vans: '/images/superkids/brand-vans-card.jpg',
}
function selectBrandTab(tab: 'Converse' | 'Puma' | 'Vans'): void {
  brandTab.value = tab
  brandRail.value?.scrollTo({ left: 0, behavior: 'auto' })
}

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
  { title: 'Sneaker', image: '/images/catalog/adidas-samba-siyah.jpg', to: '/kategori/sneaker' },
]

const trusted = [
  { title: 'Kolay İade', detail: 'Yurtiçi Kargo ile ücretsiz iade imkanı.', icon: RotateCcw },
  { title: 'Teslimat', detail: 'Siparişin 2-5 iş günü içerisinde kargoya verilecektir.', icon: Truck },
  { title: 'Güvenli Ödeme', detail: 'SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.', icon: ShieldCheck },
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
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:space-y-7 sm:px-7 sm:py-7 lg:px-10">
      <RouterLink to="/kampanyalar" class="group block overflow-hidden rounded-2xl bg-neutral-100">
        <img src="/images/superkids/banner-yilsonu-kids.jpg" alt="Yıl Sonu İndirimleri" class="block h-auto w-full" />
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

        <div class="grid items-center gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div class="flex flex-col justify-center bg-white py-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">SUPERKIDS</p>
            <h3 class="mt-2 text-2xl font-black text-neutral-950">{{ collectionTab }}</h3>
            <p class="mt-1.5 text-sm text-neutral-600">
              {{ collectionTab === 'UGG' ? 'Hep Sıcak Kal' : 'Koş, Oyna, Keşfet' }}
            </p>
            <RouterLink
              :to="collectionTab === 'UGG' ? '/marka/ugg' : '/arama?q=Igor'"
              class="mt-5 inline-flex min-h-10 w-fit items-center rounded-full bg-neutral-900 px-6 text-xs font-semibold text-white transition-colors hover:bg-neutral-700"
            >
              Koleksiyonu Keşfet
            </RouterLink>
          </div>

          <div v-if="collectionTab === 'UGG'" class="aspect-[3.3/1] overflow-hidden rounded-2xl bg-[#f7f7f7]">
            <img
              src="/images/superkids/ugg-hero-wide.jpg"
              alt="UGG koleksiyonu"
              class="size-full object-cover object-bottom"
            />
          </div>
          <div v-else class="aspect-[3.3/1] overflow-hidden rounded-2xl bg-[#f7f7f7]">
            <img
              src="/images/superkids/igor-hero-wide.jpg"
              alt="Igor koleksiyonu"
              class="size-full object-cover object-bottom"
            />
          </div>
        </div>

        <div class="mt-5 flex snap-x gap-4 overflow-x-auto no-scrollbar pb-2" aria-label="Koleksiyon ürünleri">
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

      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl bg-neutral-100">
        <picture>
          <source media="(max-width: 640px)" srcset="/images/superkids/banner-new-arrivals-mobile.jpg" />
          <img
            src="/images/superkids/banner-new-arrivals.jpg"
            alt="Yeni Gelenler"
            class="block h-auto w-full -mb-5 sm:-mb-7"
          />
        </picture>
      </RouterLink>

      <section class="relative">
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-xl font-black sm:text-2xl">Popüler Kategoriler</h2>
        </div>

        <div class="relative">
          <div ref="categoryRail" class="flex snap-x gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth">
            <RouterLink
              v-for="category in categories"
              :key="category.title"
              :to="category.to"
              class="group w-[240px] shrink-0 snap-start sm:w-[285px] lg:w-[305px]"
            >
              <div class="aspect-square overflow-hidden rounded-xl bg-[#f7f7f7] p-4">
                <img
                  :src="category.image"
                  :alt="category.title"
                  class="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span class="mt-3 block text-center text-sm font-bold text-neutral-950">{{ category.title }}</span>
            </RouterLink>
          </div>

          <button
            type="button"
            class="absolute right-2 top-[40%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Kategorileri kaydır"
            @click="categoryRail?.scrollBy({ left: 320, behavior: 'smooth' })"
          >
            <ArrowRight :size="17" />
          </button>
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
              :class="brandTab === tab ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
              @click="selectBrandTab(tab)"
            >
              {{ tab }}
            </button>
          </div>
        </header>

        <div class="relative">
          <div ref="brandRail" class="flex snap-x items-stretch gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth">
            <RouterLink
              :to="brandTab === 'Converse' ? '/marka/converse' : brandTab === 'Puma' ? '/marka/puma' : '/marka/vans'"
              class="block h-[395px] w-[235px] shrink-0 snap-start overflow-hidden rounded-md bg-[#f5f5f5] sm:h-[420px] sm:w-[252px] lg:w-[260px]"
            >
              <img
                :src="brandPosters[brandTab]"
                :alt="brandTab"
                class="size-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </RouterLink>

            <SuperKidsProductCard
              v-for="product in brandProducts"
              :key="product.id"
              :product="product"
              :favorite="favorites.isFavorite(product.id)"
              :show-cart-discount="brandTab !== 'Converse'"
              @toggle-favorite="toggleFavorite"
              @add-to-cart="addToCart"
            />
          </div>

          <button
            type="button"
            class="absolute left-2 top-[34%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Önceki ürünler"
            @click="brandRail?.scrollBy({ left: -540, behavior: 'smooth' })"
          >
            <ArrowLeft :size="17" />
          </button>

          <button
            type="button"
            class="absolute right-2 top-[34%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Sonraki ürünler"
            @click="brandRail?.scrollBy({ left: 540, behavior: 'smooth' })"
          >
            <ArrowRight :size="17" />
          </button>
        </div>
      </section>
    </div>

    <!-- Guvence Seridi -->
    <section class="bg-white py-10 sm:py-12" aria-label="Alışveriş güvenceleri">
      <div class="mx-auto grid max-w-[1620px] grid-cols-1 gap-8 px-6 sm:grid-cols-3 lg:px-12">
        <div
          v-for="item in trusted"
          :key="item.title"
          class="flex flex-col items-center text-center"
        >
          <div class="flex items-center justify-center gap-2.5 text-neutral-950">
            <component :is="item.icon" :size="26" :stroke-width="1.65" />
            <h3 class="text-[21px] font-semibold tracking-tight">{{ item.title }}</h3>
          </div>
          <p class="mt-2.5 max-w-[240px] text-[14.5px] leading-[1.45] text-neutral-900">
            {{ item.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink
          to="/"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">
            SuperStep
          </span>
          <p class="mt-4 max-w-[300px] text-[13.5px] leading-[1.5] text-neutral-900">
            Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!
          </p>
        </RouterLink>

        <RouterLink
          to="/superkids"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center">
            <img
              src="/images/superkids/logo-superkids.png"
              alt="SuperKids"
              class="h-9 w-auto object-contain"
            />
          </span>
          <p class="mt-4 max-w-[285px] text-[13.5px] leading-[1.5] text-neutral-900">
            Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!
          </p>
        </RouterLink>

        <RouterLink
          to="/house-of-superstep"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-baseline gap-1.5">
            <span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span>
            <span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          </span>
          <p class="mt-4 max-w-[295px] text-[13.5px] leading-[1.5] text-neutral-900">
            Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!
          </p>
        </RouterLink>

        <RouterLink
          to="/heartbeat"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z"
                fill="#b8c3e8"
              />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-4 max-w-[260px] text-[13.5px] leading-[1.5] text-neutral-900">
            Performansın kalbi burada atıyor!
          </p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
