<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import { Heart, X } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import type { Product } from '~/types'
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
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

await useAsyncData('product-detail-products', () => productStore.loadProducts())

const productSlug = computed<string>(() => {
  if (route.path.startsWith('/urun/')) {
    return decodeURIComponent(route.path.replace(/^\/urun\//, '').split('/')[0] || '')
  }
  const param = route.params.slug
  return Array.isArray(param) ? String(param[param.length - 1] || '') : String(param || '')
})

const product = computed<Product | undefined>(() =>
  productStore.products.find(
    (item) => item.slug === productSlug.value || item.id === productSlug.value
  )
)

const selectedSize = ref<string | number | null>(null)
const selectedColor = ref<string | null>(null)
const warning = ref('')
const sizeGuideOpen = ref(false)

watch(productSlug, () => {
  selectedSize.value = null
  selectedColor.value = null
  warning.value = ''
})

const favoriteIds = computed<string[]>(() => favoritesStore.favoriteIds)
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

const similarProducts = computed<Product[]>(() =>
  productStore.products
    .filter(
      (item) =>
        item.id !== product.value?.id &&
        (item.brand === product.value?.brand || item.category === product.value?.category)
    )
    .slice(0, 4)
)

function addToCart(): void {
  if (!product.value) return
  if (selectedSize.value === null) {
    warning.value = 'Lütfen beden/numara seç.'
    return
  }
  warning.value = ''
  const colorName = selectedColor.value || product.value.colors[0]?.name
  cartStore.addItem(product.value, selectedSize.value, 1, colorName)
  openCartDrawer?.()
}

function addSimilarToCart(item: Product): void {
  const size = item.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cartStore.addItem(item, size)
  openCartDrawer?.()
}
</script>

<template>
  <div v-if="product" class="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-9">
    <BreadcrumbNav :items="[{ label: 'Anasayfa', to: '/' }, { label: product.category, to: `/kategori/${product.categorySlug}` }, { label: product.name }]" />
    <div class="mt-7 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <ProductGallery :images="product.images" :product-name="`${product.brand} ${product.name}`" />
      <section class="lg:sticky lg:top-6 lg:self-start">
        <p class="text-sm font-bold uppercase tracking-wider">{{ product.brand }}</p><h1 class="mt-2 text-2xl font-black uppercase sm:text-3xl">{{ product.name }}</h1>
        <div class="mt-3"><RatingStars :rating="product.rating || 4.7" :count="product.reviewCount || 28" /></div>
        <div class="mt-5"><PriceTag :price="product.price" :original-price="product.originalPrice" :discount-rate="product.discountRate" /></div>
        <div v-if="product.colors.length" class="mt-7"><p class="mb-3 text-xs font-bold uppercase">Renk: <span class="font-normal normal-case">{{ selectedColor || product.colors[0]?.name }}</span></p><div class="flex gap-2"><ColorSwatch v-for="color in product.colors" :key="color.hex" :color="color.hex" :label="color.name" :selected="(selectedColor || product.colors[0]?.name) === color.name" @select="selectedColor = color.name" /></div></div>
        <div class="mt-7"><div class="mb-3 flex items-center justify-between"><p class="text-xs font-bold uppercase">Beden / Numara</p><button type="button" class="text-xs underline underline-offset-4" @click="sizeGuideOpen = true">Beden Tablosu</button></div><SizeSelector v-model="selectedSize" :sizes="product.sizes" /><p v-if="warning" class="mt-2 text-sm font-bold text-rose-600" role="alert">{{ warning }}</p></div>
        <div class="mt-7 grid gap-3 sm:grid-cols-[1fr_52px]"><BaseButton size="lg" @click="addToCart">Sepete Ekle</BaseButton><button type="button" class="grid min-h-13 place-items-center border border-black" :aria-pressed="favoritesStore.isFavorite(product.id)" aria-label="Favorilere ekle veya çıkar" @click="favoritesStore.toggleFavorite(product)"><Heart :size="20" :fill="favoritesStore.isFavorite(product.id) ? 'currentColor' : 'none'" /></button></div>
        <p class="mt-4 text-xs leading-5 text-neutral-500">Siparişin 2-5 iş günü içerisinde kargoya verilir. 30 gün kolay iade.</p>
        <div class="mt-7 border-t border-neutral-200"><FilterAccordion title="Ürün Açıklaması" :initially-open="true"><p class="text-sm leading-6 text-neutral-600">{{ product.description }}</p><p v-if="product.material" class="mt-2 text-xs text-neutral-500">Materyal: {{ product.material }} · SKU: {{ product.sku }}</p></FilterAccordion><FilterAccordion title="Teslimat / İade"><p class="text-sm leading-6 text-neutral-600">Siparişin 2-5 iş günü içerisinde kargoya verilir. Kullanılmamış ürünleri teslimat tarihinden itibaren 30 gün içinde kolayca iade edebilirsin.</p></FilterAccordion></div>
      </section>
    </div>
    <div class="mt-14 border-t border-neutral-200 pt-10"><ProductGrid title="Benzer Ürünler" :products="similarProducts" :favorite-ids="favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="addSimilarToCart" /></div>
    <Teleport to="body"><div v-if="sizeGuideOpen" class="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4" @click.self="sizeGuideOpen = false"><section class="w-full max-w-lg bg-white p-6" role="dialog" aria-modal="true" aria-label="Beden tablosu"><div class="flex items-center justify-between"><h2 class="text-lg font-black uppercase">Beden Tablosu</h2><button type="button" class="grid size-10 place-items-center" aria-label="Kapat" @click="sizeGuideOpen = false"><X :size="20" /></button></div><p class="mt-4 text-sm leading-6 text-neutral-600">Ürün sayfasında listelenen numaralar mevcut stokları gösterir. En doğru seçim için genellikle kullandığın numarayı tercih et.</p><div class="mt-5 flex flex-wrap gap-2"><span v-for="entry in product.sizes" :key="String(entry.size)" class="border border-neutral-300 px-3 py-2 text-sm">{{ entry.size }}</span></div></section></div></Teleport>
  </div>
  <div v-else class="mx-auto max-w-[1440px] px-5 py-20 text-center"><h1 class="text-2xl font-black uppercase">Ürün bulunamadı</h1><RouterLink to="/trend-modeller" class="mt-4 inline-block text-sm underline">Ürünleri keşfet</RouterLink></div>
</template>