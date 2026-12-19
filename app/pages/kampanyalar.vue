<script setup lang="ts">
import { computed } from 'vue'
import type { Campaign, Product, SortOption } from '~/types'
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

interface CampaignPageData {
  campaigns: Campaign[]
  products: Product[]
}

const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const { data, pending, error } = await useAsyncData<CampaignPageData>('campaigns-page', async (): Promise<CampaignPageData> => {
  const [campaigns, products] = await Promise.all([
    api.getCampaigns(true),
    api.getFeaturedProducts('discount', 100),
    productStore.loadProducts(),
  ])
  return { campaigns, products }
})

const campaigns = computed<Campaign[]>((): Campaign[] => data.value?.campaigns ?? [])
const products = computed<Product[]>((): Product[] => data.value?.products ?? [])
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

applyPageSeo({
  title: 'Kampanyalar ve İndirimler | SuperStep',
  description: 'SuperStep güncel kampanyalarını ve indirimli ürünlerini keşfet.',
  ogTitle: 'Kampanyalar ve İndirimler | SuperStep',
  ogDescription: 'Sneaker ve spor giyimde güncel SuperStep fırsatları.',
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
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-rose-600">Güncel fırsatlar</p><h1 class="mt-2 text-3xl font-black uppercase">Kampanyalar</h1><p class="mt-3 max-w-2xl text-sm text-neutral-600">Seçili ürünlerdeki güncel fırsatları ve indirimleri incele.</p></header>
    <div v-if="pending" class="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"><ProductSkeletonCard v-for="index in 8" :key="index" /></div>
    <BaseAlert v-else-if="error" class="mt-7" type="error" title="Kampanyalar yüklenemedi">{{ error.message || 'Kampanya bilgileri alınamadı.' }}</BaseAlert>
    <template v-else>
      <section v-if="campaigns.length" class="grid gap-4 border-b border-neutral-200 py-7 sm:grid-cols-2 lg:grid-cols-3">
        <article v-for="campaign in campaigns" :key="campaign.id" class="relative min-h-48 overflow-hidden bg-neutral-100">
          <img :src="campaign.image" :alt="campaign.title" class="absolute inset-0 size-full object-cover" />
          <div class="absolute inset-0 bg-black/35"></div>
          <div class="relative flex min-h-48 flex-col items-start justify-end p-5 text-white"><p class="text-xs font-bold uppercase">{{ campaign.eyebrow }}</p><h2 class="mt-1 text-xl font-black uppercase">{{ campaign.title }}</h2><p class="mt-1 text-sm">{{ campaign.subtitle }}</p><NuxtLink :to="campaign.href" class="mt-4 text-xs font-bold uppercase underline underline-offset-4">{{ campaign.badge || 'Ürünleri İncele' }}</NuxtLink></div>
        </article>
      </section>
      <section class="mt-8">
        <div class="mb-5"><h2 class="text-xl font-black uppercase">İndirimli Ürünler</h2><p class="mt-1 text-xs text-neutral-500">{{ filteredProducts.length }} ürün</p></div>
        <div class="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <FilterSidebar :state="filters" @change="changeFilter" @clear="clearFilters" />
          <div>
            <div class="mb-4 flex justify-end"><label class="flex items-center gap-2 text-xs font-semibold">Sırala
              <select :value="sortBy" class="h-9 border border-neutral-300 bg-white px-2 text-xs" @change="changeSort"><option value="featured">Önerilen</option><option value="newest">En Yeniler</option><option value="price-asc">Fiyat Artan</option><option value="price-desc">Fiyat Azalan</option><option value="discount-desc">İndirim Oranı</option><option value="rating-desc">En Beğenilen</option></select>
            </label></div>
            <ProductGrid v-if="filteredProducts.length" :products="visibleProducts" :favorite-ids="favoritesStore.favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
            <EmptyState v-else title="İndirimli ürün bulunamadı" description="Yeni fırsatlardan haberdar olmak için daha sonra tekrar kontrol et." />
            <div v-if="filteredProducts.length" class="mt-8"><PaginationBar :current-page="currentPage" :total-pages="totalPages" @update:current-page="setPage" /></div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>