<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { Category, Gender, Product, SortOption } from '~/types'
import type { CategoryDetailData } from '../../composables/useCatalogApi'
import { useCatalogApi } from '../../composables/useCatalogApi'
import { applyPageSeo } from '../../composables/useSeo'
import { useProductListing } from '../../composables/useProductListing'
import { useProductStore } from '../../stores/productsStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useUiStore } from '../../stores/uiStore'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import FilterSidebar from '../../components/organisms/FilterSidebar.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'
import PaginationBar from '../../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../../components/molecules/ProductSkeletonCard.vue'

const route = useRoute()
const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
function extractSlug(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0] ?? ''
  return typeof param === 'string' ? param : ''
}

const slug = ref<string>(extractSlug(route.params.slug))
watch(
  () => [route.path, route.params.slug] as const,
  ([path, nextSlug]): void => {
    if (!path.startsWith('/kategori/')) return
    const value = extractSlug(nextSlug)
    if (value && value !== slug.value) slug.value = value
  }
)
const genderBySlug: Partial<Record<string, Gender>> = { kadin: 'Kadın', erkek: 'Erkek' }

const { data, pending, error } = await useAsyncData<CategoryDetailData>(
  `category-${slug.value}`,
  async (): Promise<CategoryDetailData> => {
    const gender = genderBySlug[slug.value]
    if (gender) {
      const [response] = await Promise.all([
        api.getProducts({ gender, limit: 100 }),
        productStore.loadProducts(),
      ])
      const name = gender === 'Kadın' ? 'Kadın' : 'Erkek'
      return {
        category: {
          id: slug.value,
          name,
          slug: slug.value,
          image: '',
          description: `${name} koleksiyonundaki sneaker ve giyim ürünlerini keşfet.`,
        },
        products: response.data,
      }
    }

    const [detail] = await Promise.all([api.getCategoryBySlug(slug.value), productStore.loadProducts()])
    return detail
  },
  { watch: [slug] }
)

const category = computed<Category | null>((): Category | null => data.value?.category ?? null)
const activeCategoryFilterCount = ref<number>(0)
const products = computed<Product[]>((): Product[] => {
  if (!genderBySlug[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length) {
    return productStore.products
  }
  return data.value?.products ?? []
})
const {
  filters,
  sortBy,
  currentPage,
  filteredProducts,
  visibleProducts,
  totalPages,
  changeFilter,
  clearFilters,
  setPage,
} = useProductListing(products)

watch(
  (): number => filters.categories.length,
  (count: number): void => {
    activeCategoryFilterCount.value = count
  },
  { immediate: true }
)

watch(slug, (): void => {
  clearFilters()
})

if (category.value) {
  applyPageSeo({
    title: `${category.value.name} | SuperStep`,
    description: category.value.description || `${category.value.name} modellerini SuperStep'te keşfet.`,
    ogTitle: `${category.value.name} | SuperStep`,
    ogDescription: category.value.description || `${category.value.name} modellerini keşfet.`,
    ogImage: category.value.image,
  })
} else {
  applyPageSeo({ title: 'Kategori | SuperStep', description: 'SuperStep kategorilerindeki ürünleri keşfet.' })
}

function changeSort(event: Event): void {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  sortBy.value = target.value as SortOption
  currentPage.value = 1
}

function openQuickView(product: Product): void {
  uiStore.openQuickView(product)
}
</script>

<template>
  <div class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12">
    <div v-if="pending" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"><ProductSkeletonCard v-for="index in 8" :key="index" /></div>
    <BaseAlert v-else-if="error" type="error" title="Kategori yüklenemedi">{{ error.message || 'Ürünler şu anda yüklenemiyor.' }}</BaseAlert>
    <EmptyState v-else-if="!category" title="Kategori bulunamadı" description="Bu kategoriye ait ürünler mevcut değil." />
    <template v-else>
      <p class="text-xs font-bold uppercase text-neutral-500">Kategoriler</p>
      <h1 class="mt-2 text-3xl font-black uppercase">{{ category.name }}</h1>
      <p v-if="category.description" class="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">{{ category.description }}</p>
      <div class="mt-7 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <FilterSidebar :state="filters" @change="changeFilter" @clear="clearFilters" />
        <div>
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3">
            <p class="text-xs text-neutral-500">{{ filteredProducts.length }} ürün</p>
            <label class="flex items-center gap-2 text-xs font-semibold">Sırala
              <select :value="sortBy" class="h-9 border border-neutral-300 bg-white px-2 text-xs" @change="changeSort">
                <option value="featured">Önerilen</option><option value="newest">En Yeniler</option><option value="price-asc">Fiyat Artan</option><option value="price-desc">Fiyat Azalan</option><option value="discount-desc">İndirim Oranı</option><option value="rating-desc">En Beğenilen</option>
              </select>
            </label>
          </div>
          <ProductGrid v-if="filteredProducts.length" :products="visibleProducts" :favorite-ids="favoritesStore.favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
          <EmptyState v-else title="Ürün bulunamadı" description="Filtreleri değiştirerek tekrar deneyebilirsin." />
          <div v-if="filteredProducts.length" class="mt-8"><PaginationBar :current-page="currentPage" :total-pages="totalPages" @update:current-page="setPage" /></div>
        </div>
      </div>
    </template>
  </div>
</template>