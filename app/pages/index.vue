<script setup lang="ts">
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
const worlds = [
  { title: 'SuperStep', detail: 'Sokak stilinin buluşma noktası', to: '/', image: 'photo-1523398002811-999ca8dec234' },
  { title: 'SuperKids', detail: 'Küçük adımlara büyük stil', to: '/superkids', image: 'photo-1460353581641-37baddab0fa2' },
  { title: 'House of SuperStep', detail: 'Günlük stilin yeni hali', to: '/kategori/giyim', image: 'photo-1529139574466-a303027c1d8b' },
  { title: 'Heartbeat', detail: 'Hareketin ritmini yakala', to: '/kategori/sneaker', image: 'photo-1552674605-db6ffd4facb5' },
]
const fallbackWorldSvg = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 600 800%22%3E%3Crect width=%22600%22 height=%22800%22 fill=%22%23333333%22/%3E%3C/svg%3E'

applyPageSeo({
  title: 'SuperStep | Sneaker, Spor Giyim ve Sokak Stili',
  description: 'Dünyanın önde gelen sneaker ve spor giyim markalarını SuperStep’te keşfet. Yeni sezon, trend modeller ve güncel fırsatlar.',
  ogTitle: 'SuperStep | Stilini Bul',
  ogDescription: 'Sneaker, spor giyim ve şehir kültürünün buluşma noktası.',
  ogType: 'website',
})

const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

function onWorldImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackWorldSvg
}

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
    <HeroSlider />
    <CategoryStrip />
    <section class="mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 lg:pb-16">
      <BaseAlert v-if="catalogError" type="error" title="Ürünler yüklenemedi">{{ catalogError }}</BaseAlert>
      <div v-else-if="pending" class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10"><ProductSkeletonCard v-for="index in 8" :key="index" /></div>
      <ProductGrid v-else title="Trend Modeller & Yeni Gelenler" :products="trendProducts" :favorite-ids="favoriteIds" view-all-to="/arama?q=yeni" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" />
    </section>
    <section class="bg-black py-12 text-white sm:py-16">
      <div class="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div class="mb-6 flex items-end justify-between"><div><p class="text-xs font-bold uppercase text-white/60">SuperStep dünyası</p><h2 class="mt-2 text-2xl font-black uppercase sm:text-3xl">Stilini Bul</h2></div></div>
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><RouterLink v-for="(world, index) in worlds" :key="world.title" :to="world.to" class="group relative min-h-56 overflow-hidden bg-neutral-800 sm:min-h-80"><img :src="`https://images.unsplash.com/${world.image}?auto=format&fit=crop&w=1000&q=85`" :alt="world.title" class="absolute inset-0 size-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105" @error="onWorldImageError" /><div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div><div class="absolute inset-x-0 bottom-0 p-4 sm:p-5"><p class="text-[10px] font-bold uppercase text-white/65">0{{ index + 1 }}</p><h3 class="mt-1 text-lg font-black uppercase sm:text-xl">{{ world.title }}</h3><p class="mt-1 text-xs text-white/80">{{ world.detail }}</p></div></RouterLink></div>
      </div>
    </section>
    <div class="py-12 sm:py-16"><ShopTheLookSection :products="products" :favorite-ids="favoriteIds" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" /></div>
    <section class="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:py-16">
      <BaseAlert v-if="catalogError" type="error" title="Ürünler yüklenemedi">{{ catalogError }}</BaseAlert>
      <div v-else-if="pending" class="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10"><ProductSkeletonCard v-for="index in 8" :key="index" /></div>
      <ProductGrid v-else title="İndirimdeki Fırsatlar" :products="saleProducts" :favorite-ids="favoriteIds" view-all-to="/kampanyalar" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" />
    </section>
    <BrandShowcase />
  </div>
</template>