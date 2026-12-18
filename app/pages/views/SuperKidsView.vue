<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { ArrowRight, Check, RotateCcw, ShieldCheck } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import type { Product } from '~/types'
import SuperKidsProductCard from '../../components/molecules/SuperKidsProductCard.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()

await useAsyncData('superkids-products', () => productStore.loadProducts())

const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')
const collectionTab = ref<'UGG' | 'Igor'>('UGG')
const brandTab = ref<'Converse' | 'Puma' | 'Vans'>('Converse')
const categoryRail = ref<HTMLElement | null>(null)

const childProducts = computed<Product[]>(() =>
  productStore.products.filter((product) => product.gender === 'Çocuk')
)
const uggProducts = computed<Product[]>(() =>
  childProducts.value.filter((product) => product.brand === 'UGG')
)
const igorProducts = computed<Product[]>(() =>
  childProducts.value.filter((product) => product.brand === 'Igor')
)
const featuredProducts = computed<Product[]>(() =>
  collectionTab.value === 'UGG' ? uggProducts.value : igorProducts.value
)
const brandProducts = computed<Product[]>(() =>
  childProducts.value.filter((product) => product.brand === brandTab.value)
)
const popularProducts = computed<Product[]>(() =>
  childProducts.value.filter((product) => ['New Balance', 'adidas', 'Skechers'].includes(product.brand))
)

const categories = [
  { title: 'Bot', image: '/images/superkids/category-bot.jpg', to: '/superkids/bot-mont' },
  { title: 'Sweatshirt', image: '/images/superkids/category-sweatshirt.jpg', to: '/superkids/erkek-cocuk?category=Sweatshirt' },
  { title: 'Mont', image: '/images/superkids/category-mont.jpg', to: '/superkids/bot-mont' },
  { title: 'Eşofman Altı', image: '/images/superkids/category-jogger.jpg', to: '/superkids/erkek-cocuk?category=Eşofman%20Altı' },
  { title: 'Çanta', image: '/images/superkids/category-canta.jpg', to: '/superkids/aksesuar' },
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
      <RouterLink to="/cocuk?indirim=1" class="group block overflow-hidden rounded-2xl bg-neutral-100"><img src="/images/superkids/banner-avantajli.jpg" alt="Avantajlı Fiyatlar" class="block aspect-[1.72/1] w-full object-cover sm:aspect-[2.4/1] lg:aspect-[3.1/1]" /></RouterLink>
      <RouterLink to="/superkids/bot-mont" class="group block overflow-hidden rounded-2xl bg-neutral-100"><picture><source media="(max-width: 640px)" srcset="/images/superkids/banner-jacket-coat-mobile.jpg" /><img src="/images/superkids/banner-jacket-coat.jpg" alt="Ceket & Mont Koleksiyonu" class="block aspect-[2.1/1] w-full object-cover sm:aspect-[3.2/1]" /></picture></RouterLink>
      <RouterLink to="/superkids/markalar" class="group relative block overflow-hidden rounded-2xl bg-neutral-100"><img src="/images/superkids/banner-year-end.jpg" alt="Yılbaşı Hediye Rehberi" class="block aspect-[2.1/1] w-full object-cover sm:aspect-[3.2/1]" /><span class="absolute bottom-[9%] right-[8%] rounded-full bg-white px-5 py-2 text-xs font-bold uppercase shadow-sm">Keşfet</span></RouterLink>

      <section class="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4" aria-label="Öne çıkan markalar">
        <RouterLink v-for="brand in [{ title: 'New Balance', image: '/images/superkids/brand-new-balance.jpg', to: '/superkids/markalar?brand=New%20Balance' }, { title: 'adidas', image: '/images/superkids/brand-adidas.jpg', to: '/superkids/markalar?brand=adidas' }, { title: 'Skechers', image: '/images/superkids/brand-skechers.jpg', to: '/superkids/markalar?brand=Skechers' }]" :key="brand.title" :to="brand.to" class="overflow-hidden rounded-2xl bg-neutral-100"><img :src="brand.image" :alt="brand.title" class="aspect-[1.5/1] w-full object-cover transition-transform duration-300 hover:scale-[1.02]" /></RouterLink>
      </section>

      <section class="overflow-hidden rounded-2xl bg-white pt-2">
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3"><h2 class="text-xl font-black sm:text-2xl">Öne Çıkan Koleksiyonlar</h2><div class="flex gap-5" role="tablist" aria-label="Koleksiyon seçimi"><button v-for="tab in (['UGG', 'Igor'] as const)" :key="tab" type="button" role="tab" :aria-selected="collectionTab === tab" class="border-b-2 pb-2 text-sm font-bold" :class="collectionTab === tab ? 'border-black' : 'border-transparent text-neutral-500'" @click="collectionTab = tab">{{ tab }}</button></div></header>
        <div class="grid overflow-hidden rounded-2xl bg-[#f7f7f7] lg:grid-cols-[0.8fr_1.2fr]">
          <div class="flex min-h-[260px] flex-col justify-center bg-white p-7 sm:p-10"><p class="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">SUPERKIDS</p><h3 class="mt-2 text-3xl font-black uppercase">{{ collectionTab }}</h3><p class="mt-2 text-sm text-neutral-600">{{ collectionTab === 'UGG' ? 'Hep Sıcak Kal' : 'Minik adımlara renkli konfor' }}</p><RouterLink :to="collectionTab === 'UGG' ? '/superkids/markalar?brand=UGG' : '/superkids/markalar?brand=Igor'" class="mt-6 inline-flex min-h-10 w-fit items-center rounded-full bg-black px-5 text-xs font-bold uppercase text-white">Koleksiyonu Keşfet</RouterLink></div>
          <img v-if="collectionTab === 'UGG'" src="/images/superkids/ugg-hero.jpg" :alt="`${collectionTab} koleksiyonu`" class="min-h-[240px] w-full object-cover lg:h-full" /><div v-else class="flex min-h-[240px] items-center justify-center bg-[#f7f7f7] text-3xl font-black uppercase lg:h-full">Igor</div>
        </div>
        <div class="mt-5 flex snap-x gap-4 overflow-x-auto pb-2" aria-label="Koleksiyon ürünleri"><SuperKidsProductCard v-for="product in featuredProducts" :key="product.id" :product="product" :favorite="favorites.isFavorite(product.id)" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" /><p v-if="!featuredProducts.length" class="py-8 text-sm text-neutral-500">Referans kataloğunda bu koleksiyon için çocuk ürünü bulunmuyor.</p></div>
      </section>

      <section>
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3"><h2 class="text-xl font-black sm:text-2xl">New Balance · adidas · Skechers</h2><RouterLink to="/superkids/markalar" class="text-xs font-bold uppercase underline">Markaları Gör</RouterLink></header>
        <div class="flex snap-x gap-4 overflow-x-auto pb-2"><SuperKidsProductCard v-for="product in popularProducts" :key="product.id" :product="product" :favorite="favorites.isFavorite(product.id)" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" /></div>
      </section>

      <RouterLink to="/superkids/markalar" class="block overflow-hidden rounded-2xl bg-neutral-100"><picture><source media="(max-width: 640px)" srcset="/images/superkids/banner-new-arrivals-mobile.jpg" /><img src="/images/superkids/banner-new-arrivals.jpg" alt="Yeni Gelenler" class="block aspect-[2.1/1] w-full object-cover sm:aspect-[3.2/1]" /></picture></RouterLink>

      <section>
        <div class="mb-4 flex items-center justify-between"><h2 class="text-xl font-black sm:text-2xl">Popüler Kategoriler</h2><button type="button" class="grid size-9 place-items-center rounded-full border border-neutral-300" aria-label="Kategorileri kaydır" @click="categoryRail?.scrollBy({ left: 260, behavior: 'smooth' })"><ArrowRight :size="18" /></button></div>
        <div ref="categoryRail" class="flex snap-x gap-3 overflow-x-auto pb-2"><RouterLink v-for="category in categories" :key="category.title" :to="category.to" class="w-[42vw] max-w-[220px] shrink-0 snap-start overflow-hidden rounded-xl bg-[#f7f7f7]"><img :src="category.image" :alt="category.title" class="aspect-square w-full object-cover" /><span class="block px-4 py-3 text-sm font-bold">{{ category.title }}</span></RouterLink></div>
      </section>

      <section>
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3"><h2 class="text-xl font-black sm:text-2xl">Sezonun Favori Markaları</h2><div class="flex gap-5" role="tablist" aria-label="Marka seçimi"><button v-for="tab in (['Converse', 'Puma', 'Vans'] as const)" :key="tab" type="button" role="tab" :aria-selected="brandTab === tab" class="border-b-2 pb-2 text-sm font-bold" :class="brandTab === tab ? 'border-black' : 'border-transparent text-neutral-500'" @click="brandTab = tab">{{ tab }}</button></div></header>
        <div class="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]"><img v-if="brandTab === 'Converse'" src="/images/superkids/brand-converse-card.jpg" :alt="brandTab" class="hidden aspect-[0.7/1] w-full rounded-xl object-cover lg:block" /><div v-else class="hidden aspect-[0.7/1] items-center justify-center rounded-xl bg-[#f7f7f7] text-2xl font-black uppercase lg:flex">{{ brandTab }}</div><div class="flex snap-x gap-4 overflow-x-auto pb-2"><SuperKidsProductCard v-for="product in brandProducts" :key="product.id" :product="product" :favorite="favorites.isFavorite(product.id)" @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" /><p v-if="!brandProducts.length" class="py-8 text-sm text-neutral-500">Referans kataloğunda {{ brandTab }} çocuk ürünü bulunmuyor.</p></div></div>
      </section>

      <section class="grid gap-3 rounded-2xl bg-[#f7f7f7] px-5 py-6 sm:grid-cols-3 sm:gap-6 sm:px-8" aria-label="Alışveriş güvenceleri"><div v-for="item in trusted" :key="item.title" class="flex items-center gap-3"><component :is="item.icon" :size="22" :stroke-width="1.7" /><div><h3 class="text-xs font-bold uppercase">{{ item.title }}</h3><p class="mt-1 text-xs text-neutral-500">{{ item.detail }}</p></div></div></section>
    </div>
  </div>
</template>