<script setup lang="ts">
import { computed, inject, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useFilterStore, type FilterKey } from '../../stores/filterStore'
import { useCartStore } from '../../stores/cartStore'
import { useProductStore } from '../../stores/productsStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import type { Product } from '~/types'
import BreadcrumbNav from '../../components/molecules/BreadcrumbNav.vue'
import FilterSidebar from '../../components/organisms/FilterSidebar.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'

interface ActiveFilterTag {
  key: FilterKey
  value: string | number
}

const route = useRoute()
const props = withDefaults(
  defineProps<{
    childSubGender?: string
    childOnly?: boolean
    childSale?: boolean
    childCategory?: string | string[]
  }>(),
  {
    childSubGender: '',
    childOnly: false,
    childSale: false,
    childCategory: '',
  }
)

const filters = useFilterStore()
const cartStore = useCartStore()
const productStore = useProductStore()
const favorites = useFavoritesStore()

await useAsyncData('catalog-products', () => productStore.loadProducts())

watch(
  () => productStore.products,
  (list) => {
    filters.setProducts(list)
  },
  { immediate: true }
)

const favoriteIds = computed<string[]>(() => favorites.favoriteIds)
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

const categoryNames: Record<string, string> = {
  sneaker: 'Sneaker',
  bot: 'Bot',
  terlik: 'Terlik',
  'kosu-ayakkabisi': 'Koşu Ayakkabısı',
  giyim: 'Giyim',
  aksesuar: 'Aksesuar',
  mont: 'Mont',
  sweatshirt: 'Sweatshirt',
  'esofman-alti': 'Eşofman Altı',
  canta: 'Çanta',
  bere: 'Bere',
}

const brandNames: Record<string, string> = {
  nike: 'Nike',
  adidas: 'adidas',
  'new-balance': 'New Balance',
  vans: 'Vans',
  converse: 'Converse',
  puma: 'Puma',
  lacoste: 'Lacoste',
  ugg: 'UGG',
  salomon: 'Salomon',
  skechers: 'Skechers',
  igor: 'Igor',
}

const titles: Record<string, string> = {
  '/kadin': 'Kadın',
  '/erkek': 'Erkek',
  '/cocuk': 'Çocuk',
  '/giyim': 'Giyim',
  '/markalar': 'Markalar',
  '/indirim': 'İndirim',
  '/trend-modeller': 'Trend Modeller',
  '/arama': 'Arama Sonuçları',
}

const categorySlug = computed<string>(() =>
  route.path.startsWith('/kategori/')
    ? decodeURIComponent(route.path.replace(/^\/kategori\//, '').split('/')[0] || '')
    : ''
)

const brandSlug = computed<string>(() =>
  route.path.startsWith('/marka/')
    ? decodeURIComponent(route.path.replace(/^\/marka\//, '').split('/')[0] || '')
    : ''
)

const title = computed<string>(() => {
  if (categorySlug.value) {
    return categoryNames[categorySlug.value] || categorySlug.value.replaceAll('-', ' ')
  }
  if (brandSlug.value) {
    return brandNames[brandSlug.value] || brandSlug.value.replaceAll('-', ' ')
  }
  return titles[route.path] || 'Ürünler'
})

watch(
  () => route.fullPath,
  () => {
    filters.clearFilters()
    const cSlug = categorySlug.value
    const bSlug = brandSlug.value
    const queryText = String(route.query.q || '')
    const routeGenders: Record<string, string> = { kadin: 'Kadın', erkek: 'Erkek', cocuk: 'Çocuk' }

    if (cSlug && categoryNames[cSlug]) filters.setFilter('categories', categoryNames[cSlug])
    if (cSlug && routeGenders[cSlug]) filters.setFilter('genders', routeGenders[cSlug])
    if (bSlug && brandNames[bSlug]) filters.setFilter('brands', brandNames[bSlug])
    if (route.path.startsWith('/superkids/')) filters.setFilter('genders', 'Çocuk')

    const pathGender = routeGenders[route.path.slice(1)]
    if (pathGender) filters.setFilter('genders', pathGender)
    if (route.path === '/giyim') filters.setFilter('categories', 'Giyim')
    if (route.query.gender) filters.setFilter('genders', String(route.query.gender))
    if (route.query.brand) filters.setFilter('brands', String(route.query.brand))
    if (route.path === '/superkids/markalar' && route.query.brand) filters.setFilter('genders', 'Çocuk')
    if (route.query.indirim === '1' && route.path === '/cocuk') filters.setFilter('genders', 'Çocuk')
    if (queryText) filters.searchText = queryText
  },
  { immediate: true }
)

const visibleProducts = computed<Product[]>(() => {
  let result = filters.filteredProducts
  if (props.childSubGender) {
    result = result.filter((product) => product.subGender === props.childSubGender)
  } else if (props.childOnly) {
    result = result.filter((product) => product.gender === 'Çocuk')
  }
  if (props.childSale) result = result.filter((product) => product.discountRate > 0)
  if (props.childCategory) {
    const categories = Array.isArray(props.childCategory) ? props.childCategory : [props.childCategory]
    result = result.filter((product) => categories.includes(product.category))
  }
  if (route.query.category) {
    const targetCategory = String(route.query.category).toLocaleLowerCase('tr-TR')
    result = result.filter((product) => product.category.toLocaleLowerCase('tr-TR') === targetCategory)
  }
  if (route.query.new === 'true') result = result.filter((product) => product.isNew)
  if (route.query.indirim === '1') result = result.filter((product) => product.discountRate > 0)
  if (route.path === '/indirim') result = result.filter((product) => product.discountRate > 0)
  if (route.path === '/trend-modeller') result = result.filter((product) => product.isNew)
  return result
})

const activeFilters = computed<ActiveFilterTag[]>(() => [
  ...filters.genders.map((value): ActiveFilterTag => ({ key: 'genders', value })),
  ...filters.categories.map((value): ActiveFilterTag => ({ key: 'categories', value })),
  ...filters.brands.map((value): ActiveFilterTag => ({ key: 'brands', value })),
  ...filters.sizes.map((value): ActiveFilterTag => ({ key: 'sizes', value })),
  ...filters.colors.map((value): ActiveFilterTag => ({ key: 'colors', value })),
])

const breadcrumbs = computed(() => [{ label: 'Anasayfa', to: '/' }, { label: title.value }])

function removeFilter(filter: ActiveFilterTag): void {
  const current = filters[filter.key] as Array<string | number>
  filters.setFilter(
    filter.key,
    current.filter((value) => String(value) !== String(filter.value))
  )
}

function clearFilters(): void {
  filters.clearFilters()
}

function addToCart(product: Product): void {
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
      <div class="flex items-center gap-4"><span class="text-sm text-neutral-600">{{ visibleProducts.length }} ürün</span><label class="flex items-center gap-2 text-xs font-bold uppercase">Sırala<select v-model="filters.sortBy" class="min-h-10 border border-neutral-300 bg-white px-2 text-xs normal-case"><option value="recommended">Önerilen</option><option value="price-asc">Fiyat: Düşükten Yükseğe</option><option value="price-desc">Fiyat: Yüksekten Düşüğe</option><option value="newest">En Yeniler</option><option value="discount-desc">İndirim Oranına Göre</option><option value="rating-desc">En Yüksek Puanlı</option></select></label></div>
    </header>
    <div v-if="activeFilters.length" class="flex flex-wrap gap-2 py-4"><button v-for="filter in activeFilters" :key="`${filter.key}-${filter.value}`" type="button" class="border border-neutral-300 px-3 py-1.5 text-xs" @click="removeFilter(filter)">{{ filter.value }} <span aria-hidden="true">×</span></button><button type="button" class="px-2 text-xs font-bold underline" @click="clearFilters">Tümünü Temizle</button></div>
    <div class="mt-5 grid gap-7 lg:grid-cols-[240px_minmax(0,1fr)]">
      <FilterSidebar :state="filters" @change="filters.setFilter" @clear="clearFilters" />
      <ProductGrid :products="visibleProducts" :favorite-ids="favoriteIds" @toggle-favorite="favorites.toggleFavorite" @add-to-cart="addToCart" />
    </div>
  </div>
</template>