<script setup>
import { computed, inject, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useFilterStore } from '../../stores/filterStore.js'
import { useCartStore } from '../../stores/cartStore.js'
import { useProductStore } from '../../stores/productsStore.js'
import { useFavoritesStore } from '../../stores/favoritesStore.js'
import BreadcrumbNav from '../../components/molecules/BreadcrumbNav.vue'
import FilterSidebar from '../../components/organisms/FilterSidebar.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'

const route = useRoute()
const props = defineProps({ childSubGender: { type: String, default: '' }, childOnly: { type: Boolean, default: false }, childSale: { type: Boolean, default: false }, childCategory: { type: [String, Array], default: '' } })
const filters = useFilterStore()
const cartStore = useCartStore()
const productStore = useProductStore()
const favorites = useFavoritesStore()
const { products: catalogProducts } = storeToRefs(productStore)
await useAsyncData('products', () => $fetch('/api/products').then((data) => {
  productStore.products = data
  filters.setProducts(data)
  return data
}))
const favoriteIds = computed(() => favorites.favorites.map((favorite) => typeof favorite === 'object' ? favorite.id : favorite))
const openCartDrawer = inject('openCartDrawer')
const titles = { '/kadin': 'Kadın', '/erkek': 'Erkek', '/cocuk': 'Çocuk', '/giyim': 'Giyim', '/markalar': 'Markalar', '/indirim': 'İndirim', '/trend-modeller': 'Trend Modeller', '/arama': 'Arama Sonuçları' }
const title = computed(() => route.path.startsWith('/kategori/') ? String(route.params.slug).replaceAll('-', ' ') : titles[route.path] || 'Ürünler')

watch(() => route.fullPath, () => {
  filters.clearFilters()
  const slug = String(route.params.slug || '')
  const query = String(route.query.q || '')
  const categoryNames = { sneaker: 'Sneaker', bot: 'Bot', terlik: 'Terlik', giyim: 'Giyim', aksesuar: 'Aksesuar', mont: 'Mont', sweatshirt: 'Sweatshirt', 'esofman-alti': 'Eşofman Altı', bere: 'Bere' }
  const routeGenders = { kadin: 'Kadın', erkek: 'Erkek', cocuk: 'Çocuk' }
  if (route.path.startsWith('/kategori/') && categoryNames[slug]) filters.setFilter('categories', categoryNames[slug])
  if (route.path.startsWith('/kategori/') && ['kadin', 'erkek', 'cocuk'].includes(slug)) filters.setFilter('genders', { kadin: 'Kadın', erkek: 'Erkek', cocuk: 'Çocuk' }[slug])
  if (route.path.startsWith('/superkids/')) filters.setFilter('genders', 'Çocuk')
  if (routeGenders[route.path.slice(1)]) filters.setFilter('genders', routeGenders[route.path.slice(1)])
  if (route.path === '/giyim') filters.setFilter('categories', 'Giyim')
  if (route.query.gender) filters.setFilter('genders', String(route.query.gender))
  if (route.query.brand) filters.setFilter('brands', String(route.query.brand))
  if (route.path === '/superkids/markalar' && route.query.brand) filters.setFilter('genders', 'Çocuk')
  if (route.query.indirim === '1' && route.path === '/cocuk') filters.setFilter('genders', 'Çocuk')
  if (route.query.q) filters.searchText = query
}, { immediate: true })

const visibleProducts = computed(() => {
  let result = filters.filteredProducts
  if (props.childSubGender) result = result.filter((product) => product.subGender === props.childSubGender)
  else if (props.childOnly) result = result.filter((product) => product.gender === 'Çocuk')
  if (props.childSale) result = result.filter((product) => product.discountRate > 0)
  if (props.childCategory) {
    const categories = Array.isArray(props.childCategory) ? props.childCategory : [props.childCategory]
    result = result.filter((product) => categories.includes(product.category))
  }
  if (route.query.category) result = result.filter((product) => product.category.toLocaleLowerCase('tr-TR') === String(route.query.category).toLocaleLowerCase('tr-TR'))
  if (route.query.new === 'true') result = result.filter((product) => product.isNew)
  if (route.query.indirim === '1') result = result.filter((product) => product.discountRate > 0)
  if (route.path === '/indirim') result = result.filter((product) => product.discountRate > 0)
  if (route.path === '/trend-modeller') result = result.filter((product) => product.isNew)
  return result
})
const activeFilters = computed(() => [
  ...filters.genders.map((value) => ({ key: 'genders', value })),
  ...filters.categories.map((value) => ({ key: 'categories', value })),
  ...filters.brands.map((value) => ({ key: 'brands', value })),
  ...filters.sizes.map((value) => ({ key: 'sizes', value })),
  ...filters.colors.map((value) => ({ key: 'colors', value })),
])
const breadcrumbs = computed(() => [{ label: 'Anasayfa', to: '/' }, { label: title.value }])

function removeFilter(filter) {
  filters.setFilter(filter.key, filters[filter.key].filter((value) => value !== filter.value))
}

function clearFilters() {
  filters.clearFilters()
}

function addToCart(product) {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cartStore.addItem(product, size)
  openCartDrawer?.()
}
</script>

<template>
  <div class="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-9">
    <BreadcrumbNav :items="breadcrumbs" />
    <header class="mt-7 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-5">
      <div><p class="text-xs font-bold uppercase text-neutral-500">SuperStep / Ürünler</p><h1 class="mt-2 text-3xl font-black uppercase sm:text-4xl">{{ title }}</h1></div>
      <div class="flex items-center gap-4"><span class="text-sm text-neutral-600">{{ visibleProducts.length }} ürün</span><label class="flex items-center gap-2 text-xs font-bold uppercase">Sırala<select v-model="filters.sortBy" class="min-h-10 border border-neutral-300 bg-white px-2 text-xs normal-case"><option value="recommended">Önerilen</option><option value="price-asc">Fiyat: Düşükten Yükseğe</option><option value="price-desc">Fiyat: Yüksekten Düşüğe</option><option value="newest">En Yeniler</option></select></label></div>
    </header>
    <div v-if="activeFilters.length" class="flex flex-wrap gap-2 py-4"><button v-for="filter in activeFilters" :key="`${filter.key}-${filter.value}`" type="button" class="border border-neutral-300 px-3 py-1.5 text-xs" @click="removeFilter(filter)">{{ filter.value }} <span aria-hidden="true">×</span></button><button type="button" class="px-2 text-xs font-bold underline" @click="clearFilters">Tümünü Temizle</button></div>
    <div class="mt-5 grid gap-7 lg:grid-cols-[240px_minmax(0,1fr)]">
      <FilterSidebar :state="filters" @change="filters.setFilter" @clear="clearFilters" />
      <ProductGrid :products="visibleProducts" :favorite-ids="favoriteIds" @toggle-favorite="favorites.toggleFavorite" @add-to-cart="addToCart" />
    </div>
  </div>
</template>