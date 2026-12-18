<script setup>
import { computed, inject, ref } from 'vue'
import { Heart, X } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { useCartStore } from '../../stores/cartStore.js'
import { useFavoritesStore } from '../../stores/favoritesStore.js'
import { useProductStore } from '../../stores/productsStore.js'
import BreadcrumbNav from '../../components/molecules/BreadcrumbNav.vue'
import SizeSelector from '../../components/molecules/SizeSelector.vue'
import ProductGallery from '../../components/organisms/ProductGallery.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'
import ColorSwatch from '../../components/atoms/ColorSwatch.vue'
import PriceTag from '../../components/atoms/PriceTag.vue'
import RatingStars from '../../components/atoms/RatingStars.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import FilterAccordion from '../../components/molecules/FilterAccordion.vue'

const route = useRoute()
const productStore = useProductStore()
await useAsyncData('product-detail-products', () => $fetch('/api/products').then((data) => { productStore.products = data; return data }))
const product = computed(() => productStore.products.find((item) => item.slug === route.params.slug))
const selectedSize = ref(null)
const selectedColor = ref(null)
const warning = ref('')
const sizeGuideOpen = ref(false)
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const favoriteIds = computed(() => favoritesStore.favorites.map((favorite) => typeof favorite === 'object' ? favorite.id : favorite))
const openCartDrawer = inject('openCartDrawer')
const similarProducts = computed(() => productStore.products.filter((item) => item.id !== product.value?.id && (item.brand === product.value?.brand || item.category === product.value?.category)).slice(0, 4))

function addToCart() {
  if (selectedSize.value === null) {
    warning.value = 'Lütfen beden/numara seç.'
    return
  }
  warning.value = ''
  cartStore.addItem(product.value, selectedSize.value)
  openCartDrawer?.()
}
</script>

<template>
  <div v-if="product" class="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-9">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: product.category, to: `/kategori/${product.category.toLocaleLowerCase('tr-TR')}` }, { label: product.name }]" />
    <div class="mt-7 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <ProductGallery :images="product.images" :product-name="`${product.brand} ${product.name}`" />
      <section class="lg:sticky lg:top-6 lg:self-start">
        <p class="text-sm font-bold uppercase tracking-wider">{{ product.brand }}</p><h1 class="mt-2 text-2xl font-black uppercase sm:text-3xl">{{ product.name }}</h1>
        <div class="mt-3"><RatingStars :rating="4.7" :count="28" /></div>
        <div class="mt-5"><PriceTag :price="product.price" :original-price="product.originalPrice" :discount-rate="product.discountRate" /></div>
        <div v-if="product.colors.length" class="mt-7"><p class="mb-3 text-xs font-bold uppercase">Renk: <span class="font-normal normal-case">{{ selectedColor || product.colors[0].name }}</span></p><div class="flex gap-2"><ColorSwatch v-for="color in product.colors" :key="color.hex" :color="color.hex" :label="color.name" :selected="(selectedColor || product.colors[0].name) === color.name" @select="selectedColor = color.name" /></div></div>
        <div class="mt-7"><div class="mb-3 flex items-center justify-between"><p class="text-xs font-bold uppercase">Beden / Numara</p><button type="button" class="text-xs underline underline-offset-4" @click="sizeGuideOpen = true">Beden Tablosu</button></div><SizeSelector v-model="selectedSize" :sizes="product.sizes" /><p v-if="warning" class="mt-2 text-sm font-bold text-rose-600" role="alert">{{ warning }}</p></div>
        <div class="mt-7 grid gap-3 sm:grid-cols-[1fr_52px]"><BaseButton size="lg" @click="addToCart">Sepete Ekle</BaseButton><button type="button" class="grid min-h-13 place-items-center border border-black" :aria-pressed="favoritesStore.isFavorite(product.id)" aria-label="Favorilere ekle veya çıkar" @click="favoritesStore.toggleFavorite(product)"><Heart :size="20" :fill="favoritesStore.isFavorite(product.id) ? 'currentColor' : 'none'" /></button></div>
        <p class="mt-4 text-xs leading-5 text-neutral-500">Siparişin 2-5 iş günü içerisinde kargoya verilir. 30 gün kolay iade.</p>
        <div class="mt-7 border-t border-neutral-200"><FilterAccordion title="Ürün Açıklaması" :initially-open="true"><p class="text-sm leading-6 text-neutral-600">{{ product.description }}</p></FilterAccordion><FilterAccordion title="Teslimat / İade"><p class="text-sm leading-6 text-neutral-600">Siparişin 2-5 iş günü içerisinde kargoya verilir. Kullanılmamış ürünleri teslimat tarihinden itibaren 30 gün içinde kolayca iade edebilirsin.</p></FilterAccordion></div>
      </section>
    </div>
    <div class="mt-14 border-t border-neutral-200 pt-10"><ProductGrid title="Benzer Ürünler" :products="similarProducts" :favorite-ids="favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" /></div>
    <Teleport to="body"><div v-if="sizeGuideOpen" class="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4" @click.self="sizeGuideOpen = false"><section class="w-full max-w-lg bg-white p-6" role="dialog" aria-modal="true" aria-label="Beden tablosu"><div class="flex items-center justify-between"><h2 class="text-lg font-black uppercase">Beden Tablosu</h2><button type="button" class="grid size-10 place-items-center" aria-label="Kapat" @click="sizeGuideOpen = false"><X :size="20" /></button></div><p class="mt-4 text-sm leading-6 text-neutral-600">Ürün sayfasında listelenen numaralar mevcut stokları gösterir. En doğru seçim için genellikle kullandığın numarayı tercih et.</p><div class="mt-5 flex flex-wrap gap-2"><span v-for="entry in product.sizes" :key="entry.size" class="border border-neutral-300 px-3 py-2 text-sm">{{ entry.size }}</span></div></section></div></Teleport>
  </div>
  <div v-else class="mx-auto max-w-[1440px] px-5 py-20 text-center"><h1 class="text-2xl font-black uppercase">Ürün bulunamadı</h1><RouterLink to="/trend-modeller" class="mt-4 inline-block text-sm underline">Ürünleri keşfet</RouterLink></div>
</template>