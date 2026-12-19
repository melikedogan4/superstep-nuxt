<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Product, SortOption } from '~/types'
import { useCatalogApi } from '../composables/useCatalogApi'
import { applyPageSeo } from '../composables/useSeo'
import { useProductListing } from '../composables/useProductListing'
import { useProductStore } from '../stores/productsStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import EmptyState from '../components/atoms/EmptyState.vue'
import FilterSidebar from '../components/organisms/FilterSidebar.vue'
import ProductGrid from '../components/organisms/ProductGrid.vue'
import PaginationBar from '../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'

const route = useRoute()
const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const queryText = computed<string>((): string => typeof route.query.q === 'string' ? route.query.q.trim() : '')

const { data, pending, error } = await useAsyncData<Product[]>(
  `search-${queryText.value || 'all'}`,
  async (): Promise<Product[]> => {
    const [response] = await Promise.all([
      api.getProducts(queryText.value ? { q: queryText.value, limit: 100 } : { limit: 100 }),
      productStore.loadProducts(),
    ])
    return response.data
  },
  { watch: [queryText] }
)

const products = computed<Product[]>((): Product[] => data.value ?? [])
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
} = useProductListing(products, queryText.value)

applyPageSeo({
  title: queryText.value ? `“${queryText.value}” için arama sonuçları | SuperStep` : 'Ürün Ara | SuperStep',
  description: queryText.value ? `${queryText.value} arama sonuçlarındaki ürünleri keşfet.` : 'SuperStep ürün koleksiyonunda arama yap.',
  ogTitle: queryText.value ? `${queryText.value} | SuperStep` : 'Ürün Ara | SuperStep',
  ogDescription: 'SuperStep ürünlerinde aradığını bul.',
})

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
    <p class="text-xs font-bold uppercase text-neutral-500">Arama</p>
    <h1 class="mt-2 text-3xl font-black uppercase">{{ queryText ? `“${queryText}” sonuçları` : 'Ürün Ara' }}</h1>
    <div v-if="pending" class="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"><ProductSkeletonCard v-for="index in 8" :key="index" /></div>
    <BaseAlert v-else-if="error" class="mt-7" type="error" title="Arama yapılamadı">{{ error.message || 'Arama sonuçları alınamadı.' }}</BaseAlert>
    <EmptyState v-else-if="!queryText" class="mt-7" title="Aramaya başla" description="Ürün, marka veya kategori adıyla arama yapabilirsin." />
    <div v-else class="mt-7 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <FilterSidebar :state="filters" @change="changeFilter" @clear="clearFilters" />
      <div>
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3">
          <p class="text-xs text-neutral-500">{{ filteredProducts.length }} sonuç</p>
          <label class="flex items-center gap-2 text-xs font-semibold">Sırala
            <select :value="sortBy" class="h-9 border border-neutral-300 bg-white px-2 text-xs" @change="changeSort">
              <option value="featured">Önerilen</option><option value="newest">En Yeniler</option><option value="price-asc">Fiyat Artan</option><option value="price-desc">Fiyat Azalan</option><option value="discount-desc">İndirim Oranı</option><option value="rating-desc">En Beğenilen</option>
            </select>
          </label>
        </div>
        <ProductGrid v-if="filteredProducts.length" :products="visibleProducts" :favorite-ids="favoritesStore.favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
        <EmptyState v-else title="Sonuç bulunamadı" description="Başka bir arama terimi veya filtre deneyebilirsin." />
        <div v-if="filteredProducts.length" class="mt-8"><PaginationBar :current-page="currentPage" :total-pages="totalPages" @update:current-page="setPage" /></div>
      </div>
    </div>
  </div>
</template>