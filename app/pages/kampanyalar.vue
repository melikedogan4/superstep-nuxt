<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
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
import CatalogProductCard from '../components/molecules/CatalogProductCard.vue'
import PaginationBar from '../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'

type ListingProduct = Product & {
  indirimOrder?: number
  cartDiscountRate?: number
}

interface QuickPill {
  label: string
  targets: string[]
}

const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()

const filterOpen = ref<boolean>(false)
const seoExpanded = ref<boolean>(false)

applyPageSeo({
  title: 'Yıl Sonu İndirimleri | SuperStep',
  description: 'Alışverişin keyfini çıkar, fırsatlar seni bekliyor! New Balance, adidas, Puma, Vans ve Converse indirimli modelleri SuperStep\'te.',
  ogTitle: 'Yıl Sonu İndirimleri | SuperStep',
  ogDescription: 'Alışverişin keyfini çıkar, fırsatlar seni bekliyor!',
})

const { data, pending, error } = await useAsyncData<Product[]>(
  'kampanyalar-yil-sonu',
  async (): Promise<Product[]> => {
    const [response] = await Promise.all([
      api.getProducts({ limit: 500 }),
      productStore.loadProducts(),
    ])
    const allItems = (response.data ?? []) as ListingProduct[]
    const ordered = allItems
      .filter((item) => typeof item.indirimOrder === 'number')
      .sort((a, b) => (a.indirimOrder ?? 999) - (b.indirimOrder ?? 999))
    const orderedIds = new Set(ordered.map((item) => item.id))
    const restDiscounted = allItems.filter(
      (item) =>
        !orderedIds.has(item.id) &&
        ((item.discountRate ?? 0) > 0 || (item.cartDiscountRate ?? 0) > 0)
    )
    return [...ordered, ...restDiscounted]
  }
)

const products = computed<Product[]>(() => data.value ?? [])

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

const quickPills: QuickPill[] = [
  { label: 'Puma İndirim', targets: ['Puma'] },
  { label: 'Vans İndirim', targets: ['Vans'] },
  { label: 'adidas İndirim', targets: ['adidas', 'Adidas'] },
  { label: 'Converse İndirim', targets: ['Converse'] },
]

function isPillActive(pill: QuickPill): boolean {
  return filters.brands.some((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
}

function toggleQuickPill(pill: QuickPill): void {
  const current = [...filters.brands]
  if (isPillActive(pill)) {
    const next = current.filter((val) => !pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
    changeFilter('brands', next)
    return
  }
  const available = [...new Set(products.value.map((p) => p.brand))]
  const matches = available.filter((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
  const toAdd = matches.length ? matches : [pill.targets[0]!]
  changeFilter('brands', [...new Set([...current, ...toAdd])])
}

const activeFilterTotal = computed<number>(
  () =>
    filters.genders.length +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length
)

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
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-8">
      <!-- Ust Gri Yil Sonu Indirimleri Banner Karti -->
      <section class="rounded-md bg-[#e8e8e8] px-6 py-10 text-center sm:py-12">
        <h2 class="text-[20px] font-bold tracking-tight text-[#b81d24] sm:text-[24px]">
          Yıl Sonu İndirimleri
        </h2>
        <p class="mt-2 text-xs font-medium text-neutral-800 sm:text-[13.5px]">
          Alışverişin keyfini çıkar, fırsatlar seni bekliyor!
        </p>
      </section>

      <div v-if="pending" class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>

      <BaseAlert v-else-if="error" class="mt-8" type="error" title="İndirimli ürünler yüklenemedi">
        {{ error.message || 'Ürünler şu anda yüklenemiyor.' }}
      </BaseAlert>

      <template v-else>
        <!-- Breadcrumb -->
        <nav class="mt-6 text-xs text-neutral-500" aria-label="Sayfa yolu">
          <span>Yıl Sonu İndirimleri</span>
        </nav>

        <!-- Baslik -->
        <h1 class="mt-3 text-lg font-extrabold tracking-tight text-neutral-950 sm:text-[20px]">
          Yıl Sonu İndirimleri ({{ filteredProducts.length }})
        </h1>

        <!-- Filtrele & Sirala Ust Cubugu -->
        <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-950 transition-colors hover:text-rose-600"
            @click="filterOpen = true"
          >
            <SlidersHorizontal :size="16" :stroke-width="1.8" />
            <span>Filtrele</span>
            <span
              v-if="activeFilterTotal"
              class="grid min-w-5 place-items-center rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
            >
              {{ activeFilterTotal }}
            </span>
          </button>

          <label class="relative inline-flex items-center gap-1.5 text-sm text-neutral-500">
            <ArrowUpDown :size="15" :stroke-width="1.6" />
            <span>Sırala:</span>
            <span class="relative inline-flex items-center">
              <select
                :value="sortBy"
                class="cursor-pointer appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-950 focus:outline-none"
                @change="changeSort"
              >
                <option value="featured">Önerilenler</option>
                <option value="newest">En Yeniler</option>
                <option value="price-asc">Fiyat Artan</option>
                <option value="price-desc">Fiyat Azalan</option>
                <option value="discount-desc">İndirim Oranı</option>
                <option value="rating-desc">En Beğenilen</option>
              </select>
              <ChevronDown :size="15" class="pointer-events-none absolute right-0 text-neutral-700" />
            </span>
          </label>
        </div>

        <!-- Hizli Marka Indirim Hap Butonlari -->
        <div class="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            v-for="pill in quickPills"
            :key="pill.label"
            type="button"
            class="cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors"
            :class="
              isPillActive(pill)
                ? 'border-black bg-black text-white'
                : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
            "
            @click="toggleQuickPill(pill)"
          >
            {{ pill.label }}
          </button>

          <button
            v-if="activeFilterTotal"
            type="button"
            class="ml-1 cursor-pointer text-xs font-semibold text-neutral-500 underline underline-offset-4 hover:text-black"
            @click="clearFilters"
          >
            Filtreleri Temizle
          </button>
        </div>

        <!-- Soldan Acilan Filtre Cekmecesi -->
        <FilterSidebar
          v-model="filterOpen"
          drawer-only
          :state="filters"
          @change="changeFilter"
          @clear="clearFilters"
        />

        <!-- 4 Sutunlu Tam Genislik Urun Listesi -->
        <section v-if="filteredProducts.length" class="mt-6">
          <div class="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            <CatalogProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              :favorite="favoritesStore.favoriteIds.includes(product.id)"
              @toggle-favorite="favoritesStore.toggleFavorite"
              @add-to-cart="openQuickView"
            />
          </div>

          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <PaginationBar
              :current-page="currentPage"
              :total-pages="totalPages"
              @update:current-page="setPage"
            />
          </div>
        </section>

        <div v-else class="mt-10">
          <EmptyState title="Ürün bulunamadı" description="Filtreleri değiştirerek tekrar deneyebilirsin." />
        </div>

        <!-- Alt SEO Metin Alani -->
        <section class="mt-14 border-t border-neutral-100 pt-8 text-xs leading-6 text-neutral-600">
          <h2 class="text-sm font-bold text-neutral-950">Yıl Sonu İndirimleri ve Fırsat Ürünleri</h2>
          <p class="mt-2 max-w-5xl">
            Sezonun en sevilen sneaker, spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep Yıl Sonu İndirimleri ile avantajlı fiyatlarla keşfet. New Balance, adidas, Puma, Vans ve Converse seçeneklerinde sepette ek indirim fırsatlarını kaçırma.
          </p>
          <p v-if="seoExpanded" class="mt-2 max-w-5xl">
            Tüm kampanyalı ürünlerde hızlı kargo, kolay iade ve vade farksız taksit seçenekleriyle alışverişin keyfini çıkar.
          </p>
          <button
            type="button"
            class="mt-3 cursor-pointer text-xs font-semibold text-neutral-900 underline underline-offset-4"
            @click="seoExpanded = !seoExpanded"
          >
            {{ seoExpanded ? 'Daha Az Gör' : 'Devamını Gör' }}
          </button>
        </section>
      </template>
    </div>

    <!-- Alt Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink to="/" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          <p class="mt-3 max-w-[300px] text-[13px] leading-[1.5] text-neutral-800">Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!</p>
        </RouterLink>
        <RouterLink to="/superkids" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-9 w-auto object-contain" /></span>
          <p class="mt-3 max-w-[285px] text-[13px] leading-[1.5] text-neutral-800">Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!</p>
        </RouterLink>
        <RouterLink to="/house-of-superstep" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-baseline gap-1.5"><span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span><span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span></span>
          <p class="mt-3 max-w-[295px] text-[13px] leading-[1.5] text-neutral-800">Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!</p>
        </RouterLink>
        <RouterLink to="/heartbeat" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z" fill="#b8c3e8" />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-3 max-w-[260px] text-[13px] leading-[1.5] text-neutral-800">Performansın kalbi burada atıyor!</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
