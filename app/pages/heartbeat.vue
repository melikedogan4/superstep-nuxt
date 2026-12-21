<script setup lang="ts">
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
