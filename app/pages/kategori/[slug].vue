<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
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
import CatalogProductCard from '../../components/molecules/CatalogProductCard.vue'
import PaginationBar from '../../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../../components/molecules/ProductSkeletonCard.vue'

interface QuickPill {
  label: string
  type: 'brand' | 'category'
  targets: string[]
}

interface QuickCard extends QuickPill {
  image: string
}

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
const filterOpen = ref<boolean>(false)
const seoExpanded = ref<boolean>(false)

watch(
  () => [route.path, route.params.slug] as const,
  ([path, nextSlug]): void => {
    if (!path.startsWith('/kategori/')) return
    const value = extractSlug(nextSlug)
    if (value && value !== slug.value) slug.value = value
  }
)

const genderBySlug: Partial<Record<string, Gender>> = { kadin: 'Kadın', erkek: 'Erkek' }
const kidsSubgroupMeta: Partial<Record<string, { name: string; orderKey: 'kizOrder' | 'erkekOrder' }>> = {
  'kiz-cocuk': { name: 'Kız Çocuk', orderKey: 'kizOrder' },
  'erkek-cocuk': { name: 'Erkek Çocuk', orderKey: 'erkekOrder' },
}
const isKidsSubgroup = computed<boolean>(() => Boolean(kidsSubgroupMeta[slug.value]) || slug.value === 'cocuk-aksesuar')

type KidsProduct = Product & {
  kidsGroups?: string[]
  kizOrder?: number
  erkekOrder?: number
  giyimOrder?: number
  cocukAksesuarOrder?: number
  kadinCatalogOrder?: number
  erkekCatalogOrder?: number
}

const { data, pending, error } = await useAsyncData<CategoryDetailData>(
  `category-${slug.value}`,
  async (): Promise<CategoryDetailData> => {
    const kidsMeta = kidsSubgroupMeta[slug.value]
    if (kidsMeta) {
      const [response] = await Promise.all([
        api.getProducts({ gender: 'Çocuk', limit: 250 }),
        productStore.loadProducts(),
      ])
      const allKids = response.data as KidsProduct[]
      const matched = allKids
        .filter((item) => Array.isArray(item.kidsGroups) && item.kidsGroups.includes(slug.value))
        .sort((a, b) => (a[kidsMeta.orderKey] ?? 999) - (b[kidsMeta.orderKey] ?? 999))
      const rest = allKids.filter(
        (item) => !(Array.isArray(item.kidsGroups) && item.kidsGroups.includes(slug.value))
      )
      return {
        category: {
          id: slug.value,
          name: kidsMeta.name,
          slug: slug.value,
          image: '',
          description: `SuperKids ${kidsMeta.name.toLowerCase()} sneaker, spor ayakkabı, terlik, sandalet ve giyim koleksiyonunu keşfet. New Balance, adidas, Lacoste, Converse ve Crocs modelleriyle her adımda konfor.`,
        },
        products: [...matched, ...rest],
      }
    }

    if (slug.value === 'giyim') {
      const [response] = await Promise.all([
        api.getProducts({ limit: 500 }),
        productStore.loadProducts(),
      ])
      const allItems = response.data as KidsProduct[]
      const clothingCats = new Set(['giyim', 'mont', 'ceket', 'sweatshirt', 't-shirt', 'dış giyim', 'eşofman'])
      const ordered = allItems
        .filter((item) => typeof item.giyimOrder === 'number')
        .sort((a, b) => (a.giyimOrder ?? 999) - (b.giyimOrder ?? 999))
      const orderedIds = new Set(ordered.map((item) => item.id))
      const others = allItems.filter(
        (item) => !orderedIds.has(item.id) && clothingCats.has((item.category || '').toLowerCase())
      )
      return {
        category: {
          id: 'giyim',
          name: 'Giyim Koleksiyonu',
          slug: 'giyim',
          image: '',
          description: 'Günlük ve sportif stilini tamamlayacak mont, ceket, sweatshirt, t-shirt, eşofman altı ve şort modellerini SuperStep Giyim Koleksiyonunda keşfet.',
        },
        products: [...ordered, ...others],
      }
    }

    if (slug.value === 'cocuk-aksesuar') {
      const [response] = await Promise.all([
        api.getProducts({ gender: 'Çocuk', limit: 500 }),
        productStore.loadProducts(),
      ])
      const allKids = response.data as KidsProduct[]
      const matched = allKids
        .filter(
          (item) =>
            (Array.isArray(item.kidsGroups) && item.kidsGroups.includes('cocuk-aksesuar')) ||
            typeof item.cocukAksesuarOrder === 'number'
        )
        .sort((a, b) => (a.cocukAksesuarOrder ?? 999) - (b.cocukAksesuarOrder ?? 999))
      const matchedIds = new Set(matched.map((item) => item.id))
      const others = allKids.filter(
        (item) =>
          !matchedIds.has(item.id) &&
          ((item.category || '').toLowerCase().includes('aksesuar') ||
            (item.category || '').toLowerCase().includes('çanta'))
      )
      return {
        category: {
          id: 'cocuk-aksesuar',
          name: 'Çocuk AKSESUAR',
          slug: 'cocuk-aksesuar',
          image: '',
          description: 'Okul çantaları, beslenme çantaları, şapkalar ve çocuk aksesuar modelleriyle kombinine hareket kat.',
        },
        products: [...matched, ...others],
      }
    }

    const gender = genderBySlug[slug.value]
    if (gender) {
      const [response] = await Promise.all([
        api.getProducts({ limit: 500 }),
        productStore.loadProducts(),
      ])
      const allItems = response.data as KidsProduct[]
      const orderKey = slug.value === 'kadin' ? 'kadinCatalogOrder' : 'erkekCatalogOrder'
      const ordered = allItems
        .filter((item) => typeof item[orderKey] === 'number')
        .sort((a, b) => (a[orderKey] ?? 999) - (b[orderKey] ?? 999))
      const orderedIds = new Set(ordered.map((item) => item.id))
      const rest = allItems.filter(
        (item) => !orderedIds.has(item.id) && (item.gender === gender || item.gender === 'Unisex')
      )
      const name = gender === 'Kadın' ? 'Kadın' : 'Erkek'
      return {
        category: {
          id: slug.value,
          name,
          slug: slug.value,
          image: '',
          description: `Günlük stilini tamamlayacak ${name.toLowerCase()} sneaker ve spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep'te keşfet. Nike, adidas, Puma, New Balance, Converse ve daha birçok markanın farklı tarzlara hitap eden seçenekleriyle kendi görünümünü oluştur.`,
        },
        products: [...ordered, ...rest],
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
  if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && slug.value !== 'giyim' && slug.value !== 'cocuk-aksesuar' && activeCategoryFilterCount.value > 0 && productStore.products.length) {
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
  seoExpanded.value = false
})

const erkekQuickCards: QuickCard[] = [
  { label: 'New Balance', type: 'brand', targets: ['New Balance'], image: '/images/catalog/erkek-5-nb-9060-siyah.jpg' },
  { label: 'Salomon', type: 'brand', targets: ['Salomon'], image: '/images/catalog/salomon-genesis.jpg' },
  { label: 'Ceket & Mont', type: 'category', targets: ['Mont', 'Ceket', 'Dış Giyim'], image: '/images/catalog/erkek-13-lacoste-lacivert-mont.jpg' },
  { label: 'Sweatshirt & Hoodie', type: 'category', targets: ['Sweatshirt', 'Giyim'], image: '/images/catalog/erkek-12-nike-tech-fleece.jpg' },
]

const quickPills = computed<QuickPill[]>(() => [
  { label: 'adidas', type: 'brand', targets: ['adidas', 'Adidas'] },
  { label: 'UGG', type: 'brand', targets: ['UGG', 'Ugg'] },
  { label: 'Ceket & Mont', type: 'category', targets: ['Mont', 'Ceket', 'Dış Giyim'] },
  { label: 'Sweatshirt & Hoodie', type: 'category', targets: ['Sweatshirt', 'Giyim'] },
])

function isPillActive(pill: QuickPill): boolean {
  const list = pill.type === 'brand' ? filters.brands : filters.categories
  return list.some((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
}

function toggleQuickPill(pill: QuickPill): void {
  const key = pill.type === 'brand' ? 'brands' : 'categories'
  const current = [...filters[key]]
  if (isPillActive(pill)) {
    const next = current.filter((val) => !pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
    changeFilter(key, next)
    return
  }
  const available = [
    ...new Set(products.value.map((p) => (pill.type === 'brand' ? p.brand : p.category))),
  ]
  const matches = available.filter((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
  const toAdd = matches.length ? matches : [pill.targets[0]!]
  changeFilter(key, [...new Set([...current, ...toAdd])])
}

const activeFilterTotal = computed<number>(
  () =>
    filters.genders.length +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length
)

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
  <div class="overflow-x-clip bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-8">
      <div v-if="pending" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>

      <BaseAlert v-else-if="error" type="error" title="Kategori yüklenemedi">
        {{ error.message || 'Ürünler şu anda yüklenemiyor.' }}
      </BaseAlert>

      <EmptyState
        v-else-if="!category"
        title="Kategori bulunamadı"
        description="Bu kategoriye ait ürünler mevcut değil."
      />

      <template v-else>
        <!-- SuperKids Aksesuar Ust Banner -->
        <section
          v-if="slug === 'cocuk-aksesuar'"
          class="mb-6 rounded-md bg-[#f5f5f5] px-6 py-9 text-center sm:py-11"
        >
          <h2 class="text-[20px] font-bold tracking-tight text-neutral-950 sm:text-[22px]">
            Kombinine Hareket Kat
          </h2>
          <p class="mt-2 text-xs text-neutral-600 sm:text-[13px]">
            Tarzını bu aksesuarlar ile bütünle
          </p>
          <div class="mt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-800">
            <RouterLink to="/kategori/cocuk-aksesuar" class="underline underline-offset-4 hover:text-black">
              Okul Çantaları
            </RouterLink>
            <RouterLink to="/arama?q=sapka" class="underline underline-offset-4 hover:text-black">
              Şapka Modası
            </RouterLink>
          </div>
        </section>

        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-neutral-500" aria-label="Sayfa yolu">
          <template v-if="isKidsSubgroup">
            <RouterLink to="/superkids" class="hover:text-black">Superkids</RouterLink>
            <span>/</span>
            <RouterLink to="/superkids" class="hover:text-black">Çocuk</RouterLink>
            <span>/</span>
            <span class="font-semibold text-neutral-900">{{ slug === 'cocuk-aksesuar' ? 'Aksesuar' : category.name }}</span>
          </template>
          <span v-else>{{ category.name }}</span>
        </nav>

        <!-- Baslik -->
        <h1 class="mt-3 text-lg font-extrabold tracking-tight text-neutral-950 sm:text-[20px]" :class="slug === 'giyim' || slug === 'cocuk-aksesuar' ? '' : 'uppercase'">
          {{ category.name }} ({{ filteredProducts.length }})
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

        <!-- Hizli Filtre Alani (Erkek: Koyu 4 Kartli Serit, Digerleri: Hap Butonlar) -->
        <div v-if="slug === 'erkek'" class="relative left-1/2 mt-5 w-screen -translate-x-1/2">
          <div class="relative pb-5 pt-4">
            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 top-6 bg-[#24272c] bg-cover bg-center"
              style="background-image: url('/images/catalog/erkek-strip-bg.png')"
              aria-hidden="true"
            />
            <div class="relative mx-auto max-w-[1440px] px-4 sm:px-8">
              <div class="flex flex-wrap items-center gap-3">
                <button
                  v-for="card in erkekQuickCards"
                  :key="card.label"
                  type="button"
                  class="group flex h-[142px] w-[142px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-md bg-[#f5f5f5] px-2.5 pb-2.5 pt-2 transition-all sm:h-[148px] sm:w-[150px]"
                  :class="isPillActive(card) ? 'ring-2 ring-black shadow-md' : 'hover:shadow-md'"
                  @click="toggleQuickPill(card)"
                >
                  <div class="flex h-[102px] w-full items-center justify-center overflow-hidden">
                    <img
                      :src="card.image"
                      :alt="card.label"
                      class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span class="text-[11px] font-medium text-neutral-900 underline underline-offset-2">
                    {{ card.label }}
                  </span>
                </button>

                <button
                  v-if="activeFilterTotal"
                  type="button"
                  class="ml-2 cursor-pointer rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-950 shadow-xs hover:bg-white"
                  @click="clearFilters"
                >
                  Filtreleri Temizle
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="!isKidsSubgroup && slug !== 'giyim'" class="mt-5 flex flex-wrap items-center gap-2.5">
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
          <h2 class="text-sm font-bold text-neutral-950">
            {{ category.name }} Ayakkabı, Giyim ve Aksesuar Modelleri
          </h2>
          <p class="mt-2 max-w-5xl">
            {{ category.description }}
          </p>
          <p v-if="seoExpanded" class="mt-2 max-w-5xl">
            Sezonun en trend sneaker modelleri, outdoor ve günlük botlar, sweatshirt ve mont seçenekleri hızlı teslimat ve kolay iade avantajıyla seni bekliyor.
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
