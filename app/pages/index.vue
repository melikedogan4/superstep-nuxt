<script setup lang="ts">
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
  { key: 'return', title: 'Kolay İade', detail: 'Yurtiçi Kargo ile ücretsiz iade imkanı.' },
  { key: 'shipping', title: 'Teslimat', detail: 'Siparişin 2-5 iş günü içerisinde kargoya verilecektir.' },
  { key: 'payment', title: 'Güvenli Ödeme', detail: 'SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.' },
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
  <div>
    <!-- 1. Yil Sonu Indirimleri + 3'lu adidas/Puma/Vans Kartlari -->
    <HeroSlider />

    <!-- 2. Lacoste %25 + Ceket & Mont Koleksiyonu + Yilbasi Hediye Rehberi -->
    <section class="mx-auto max-w-[1440px] space-y-9 px-6 pt-16 sm:space-y-11 sm:px-9 sm:pt-20 lg:space-y-5 lg:px-8 lg:pt-1">
      <RouterLink to="/marka/lacoste" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/banner-lacoste.jpg" alt="Lacoste Seçili Ürünlerde %25 İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/kategori/mont" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/banner-mont.jpg" alt="Ceket ve Mont Koleksiyonu %50'ye Varan İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/kampanyalar" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/banner-yilbasi.jpg" alt="Yılbaşı Hediye Rehberi" class="block h-auto w-full" />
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
    <section class="mx-auto max-w-[1440px] space-y-9 px-6 pt-12 sm:space-y-10 sm:px-9 sm:pt-14 lg:space-y-5 lg:px-8 lg:pt-8">
      <RouterLink to="/kampanyalar" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/home-banner-app15.jpg" alt="Mobil Uygulamaya Özel Seçili Ürünlerde %15 İndirim" class="block h-auto w-full" />
      </RouterLink>
      <RouterLink to="/superkids" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/home-banner-superkids.jpg" alt="SuperKids Tarz Dolu Minik Adımlar" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 5. Indirimli Markalar -->
    <BrandShowcase />

    <!-- 6. NEW DROP Banner -->
    <section class="mx-auto max-w-[1440px] px-6 pb-8 pt-4 sm:px-9 sm:pb-10 lg:px-8 lg:pb-4 lg:pt-0">
      <RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl">
        <img loading="lazy" decoding="async" src="/images/catalog/banner-newdrop.jpg" alt="New Drop Yeni Gelen Modelleri Keşfet" class="block h-auto w-full" />
      </RouterLink>
    </section>

    <!-- 7. Sezonun Trend Koleksiyonlari (UGG | Salomon sekmeli) -->
    <TrendCollectionsSection :products="products" />

    <!-- 8. Kategorilere Goz At (Kadin | Erkek) -->
    <CategoryStrip />

    <!-- 9. Markalar / Kampanyalar / SuperKids 3'lu Kartlar (hemen Kategorilere Goz At altinda) -->
    <section class="mx-auto max-w-[1440px] px-6 pt-6 sm:px-9 sm:pt-8 lg:px-8 lg:pt-2">
      <div class="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-3 sm:gap-4 lg:gap-4">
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
          />
          <span class="pointer-events-none absolute inset-x-0 bottom-3.5 text-center text-lg font-bold text-white drop-shadow-sm min-[480px]:text-base sm:bottom-4 sm:text-xl md:text-2xl lg:bottom-7 lg:text-[26px]">{{ item.title }}</span>
        </RouterLink>
      </div>
    </section>

    <!-- 10. Kolay Iade / Teslimat / Guvenli Odeme + 4'lu Marka Seridi -->
    <section class="mt-14 bg-white">
      <div class="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-8 text-center sm:grid-cols-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8 lg:py-10">
        <div v-for="trust in trustItems" :key="trust.key" class="flex flex-col items-center px-4">
          <div class="flex items-center justify-center gap-2">
            <svg
              v-if="trust.key === 'return'"
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <svg
              v-else-if="trust.key === 'shipping'"
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 17H3v-5h1" />
              <path d="M2 9h4" />
              <path d="M4 12h3" />
              <path d="M7 6h8v11H7z" />
              <path d="M15 9h4l3 3v5h-2" />
              <circle cx="9.5" cy="17.5" r="2" />
              <circle cx="18.5" cy="17.5" r="2" />
            </svg>
            <svg
              v-else
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
              <path d="m9.5 12 1.8 1.8 3.5-3.6" />
            </svg>
            <h3 class="text-[15px] font-bold text-neutral-950 sm:text-base lg:text-lg">{{ trust.title }}</h3>
          </div>
          <p class="mt-2 max-w-[245px] text-[12px] leading-5 text-neutral-700 lg:text-[13px]">{{ trust.detail }}</p>
        </div>
      </div>

      <div class="bg-[#f8f8f8] py-10">
        <div class="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-neutral-200 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <RouterLink
            to="/"
            class="flex flex-col items-center justify-center px-6 py-7 text-center transition-opacity hover:opacity-80 first:pt-2 last:pb-2 lg:py-2"
          >
            <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
            <p class="mt-4 max-w-[255px] text-[13px] leading-5 text-neutral-700">
              Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!
            </p>
          </RouterLink>

          <RouterLink
            to="/superkids"
            class="flex flex-col items-center justify-center px-6 py-7 text-center transition-opacity hover:opacity-80 first:pt-2 last:pb-2 lg:py-2"
          >
            <span class="inline-flex items-center gap-1">
              <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">Super</span>
              <span class="inline-flex items-center gap-0.5 text-[13px] font-black leading-none text-white">
                <span class="inline-flex size-5 -rotate-6 items-center justify-center rounded-[4px] bg-[#009b4d]">K</span>
                <span class="inline-flex size-5 rotate-3 items-center justify-center rounded-[4px] bg-[#008bd2]">I</span>
                <span class="inline-flex size-5 -rotate-3 items-center justify-center rounded-[4px] bg-[#f5c400]">D</span>
                <span class="inline-flex size-5 rotate-6 items-center justify-center rounded-[4px] bg-[#e21f26]">S</span>
              </span>
            </span>
            <p class="mt-4 max-w-[255px] text-[13px] leading-5 text-neutral-700">
              Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!
            </p>
          </RouterLink>

          <RouterLink
            to="/kategori/giyim"
            class="flex flex-col items-center justify-center px-6 py-7 text-center transition-opacity hover:opacity-80 first:pt-2 last:pb-2 lg:py-2"
          >
            <span class="inline-flex items-baseline gap-1.5">
              <span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span>
              <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
            </span>
            <p class="mt-4 max-w-[260px] text-[13px] leading-5 text-neutral-700">
              Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!
            </p>
          </RouterLink>

          <RouterLink
            to="/kategori/sneaker"
            class="flex flex-col items-center justify-center px-6 py-7 text-center transition-opacity hover:opacity-80 first:pt-2 last:pb-2 lg:py-2"
          >
            <span class="inline-flex items-center gap-1.5">
              <span class="text-[24px] font-extrabold tracking-tight text-neutral-950">HeartBeat</span>
              <svg class="size-6 shrink-0" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 3.5c2.2 0 4.2.9 5.7 2.2 1.8 1.5 3.8 3.2 4.3 5.8.6 3.1-.5 6.8-3 9.1-2.2 2-5.1 3.4-7 3.4-1.9 0-4.8-1.4-7-3.4-2.5-2.3-3.6-6-3-9.1.5-2.6 2.5-4.3 4.3-5.8C9.8 4.4 11.8 3.5 14 3.5Z"
                  stroke="#b8c3e8"
                  stroke-width="3.6"
                  fill="#eef1fb"
                />
              </svg>
            </span>
            <p class="mt-4 max-w-[250px] text-[13px] leading-5 text-neutral-700">
              Performansın kalbi burada atıyor!
            </p>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
