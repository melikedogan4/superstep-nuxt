<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { ArrowUpDown, Check, ChevronDown, ChevronLeft, ChevronRight, Heart, Plus, SlidersHorizontal, X } from 'lucide-vue-next'
import {
  HEARTBEAT_CATALOG,
  type HeartbeatCatalogProduct,
  type HeartbeatCategoryKey,
} from '../../data/heartbeatCatalog'
import { applyPageSeo } from '../../composables/useSeo'

type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'discount'

const props = defineProps<{
  category: HeartbeatCategoryKey
}>()

const config = computed(() => HEARTBEAT_CATALOG[props.category])

applyPageSeo({
  title: config.value.breadcrumb + ' | HeartBeat | SuperStep',
  description: 'HeartBeat ' + config.value.breadcrumb + ' performans ayakkabı, giyim ve ekipman koleksiyonu.',
  ogTitle: config.value.breadcrumb + ' | HeartBeat',
  ogDescription: 'Performansın kalbi burada atıyor!',
})

const sortBy = ref<SortKey>('recommended')
const sortOpen = ref<boolean>(false)
const filterOpen = ref<boolean>(false)
const selectedBrands = ref<string[]>([])
const onlyDiscounted = ref<boolean>(false)
const onlyWaterproof = ref<boolean>(false)

const favoriteIds = ref<string[]>([])
const quickAddId = ref<string | null>(null)
const toastMessage = ref<string>('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'recommended', label: 'Önerilenler' },
  { key: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { key: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { key: 'discount', label: 'En Çok İndirim' },
]

const currentSortLabel = computed<string>(() => {
  return sortOptions.find((o) => o.key === sortBy.value)?.label ?? 'Önerilenler'
})

const availableBrands = computed<string[]>(() => {
  const set = new Set<string>()
  for (const p of config.value.items) set.add(p.brand)
  return [...set].sort((a, b) => a.localeCompare(b, 'tr-TR'))
})

const hasActiveFilter = computed<boolean>(
  () => selectedBrands.value.length > 0 || onlyDiscounted.value || onlyWaterproof.value
)

const displayedProducts = computed<HeartbeatCatalogProduct[]>(() => {
  let list = config.value.items.slice()
  if (selectedBrands.value.length > 0) {
    list = list.filter((p) => selectedBrands.value.includes(p.brand))
  }
  if (onlyDiscounted.value) {
    list = list.filter((p) => p.retailPrice > p.price || Boolean(p.basketPrice))
  }
  if (onlyWaterproof.value) {
    list = list.filter((p) => Boolean(p.badge) || /waterproof|gore-tex/i.test(p.name))
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'discount') {
    list.sort((a, b) => discountPercent(b) - discountPercent(a))
  }
  return list
})

const headerCount = computed<number>(() =>
  hasActiveFilter.value ? displayedProducts.value.length : config.value.totalCount
)

const currentPage = ref<number>(1)

const totalPages = computed<number>(() => {
  if (hasActiveFilter.value) {
    return Math.max(1, Math.ceil(displayedProducts.value.length / 24))
  }
  return Math.max(1, Math.ceil(config.value.totalCount / 48))
})

const pagedProducts = computed<HeartbeatCatalogProduct[]>(() => {
  const list = displayedProducts.value
  if (currentPage.value <= 1 || list.length <= 1) return list
  const shift = ((currentPage.value - 1) * 4) % list.length
  return [...list.slice(shift), ...list.slice(0, shift)]
})

const paginationItems = computed<(number | 'ellipsis')[]>(() => {
  const total = totalPages.value
  const cur = currentPage.value
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  if (cur <= 2) {
    return [1, 2, 3, 'ellipsis', total]
  }
  if (cur >= total - 1) {
    return [1, 'ellipsis', total - 2, total - 1, total]
  }
  return [1, 'ellipsis', cur - 1, cur, cur + 1, 'ellipsis', total]
})

function goToPage(page: number): void {
  const next = Math.min(Math.max(1, page), totalPages.value)
  if (next === currentPage.value) return
  currentPage.value = next
  quickAddId.value = null
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(
  [() => props.category, sortBy, onlyDiscounted, onlyWaterproof, () => selectedBrands.value.length],
  () => {
    currentPage.value = 1
  }
)

function formatPrice(value: number): string {
  return value.toLocaleString('tr-TR') + ' TL'
}

function discountPercent(p: HeartbeatCatalogProduct): number {
  if (p.retailPrice <= p.price) return 0
  return Math.round(((p.retailPrice - p.price) / p.retailPrice) * 100)
}

function sizesFor(p: HeartbeatCatalogProduct): string[] {
  if (/suluk|havlu|çanta|cantasi/i.test(p.name)) return ['Standart']
  if (/t-shirt|tayt|eşofman|esofman|sweatshirt|şort|sort/i.test(p.name)) return ['XS', 'S', 'M', 'L', 'XL']
  if (/kadın/i.test(p.name)) return ['36', '37', '38', '39', '40']
  return ['40', '41', '42', '43', '44']
}

function showToast(msg: string): void {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

function toggleFavorite(p: HeartbeatCatalogProduct): void {
  const idx = favoriteIds.value.indexOf(p.id)
  if (idx === -1) {
    favoriteIds.value.push(p.id)
    showToast('Favorilere eklendi: ' + p.name)
  } else {
    favoriteIds.value.splice(idx, 1)
    showToast('Favorilerden çıkarıldı')
  }
  try {
    localStorage.setItem('hb_favs', JSON.stringify(favoriteIds.value))
  } catch {
    // ignore
  }
}

function selectQuickSize(p: HeartbeatCatalogProduct, size: string): void {
  quickAddId.value = null
  showToast('Sepete eklendi: ' + p.name + ' (' + size + ')')
}

function toggleBrand(brand: string): void {
  const idx = selectedBrands.value.indexOf(brand)
  if (idx === -1) selectedBrands.value.push(brand)
  else selectedBrands.value.splice(idx, 1)
}

function clearFilters(): void {
  selectedBrands.value = []
  onlyDiscounted.value = false
  onlyWaterproof.value = false
}

onMounted(() => {
  try {
    const raw = localStorage.getItem('hb_favs')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) favoriteIds.value = parsed.filter((x) => typeof x === 'string')
    }
  } catch {
    // ignore
  }
})
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-20 pt-5 sm:px-8">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-[11px] text-neutral-500">
        <RouterLink to="/heartbeat" class="transition-colors hover:text-black">
          Heartbeat
        </RouterLink>
        <span class="text-neutral-300">/</span>
        <span class="font-medium text-neutral-800">{{ config.breadcrumb }}</span>
      </nav>

      <!-- Baslik -->
      <h1 class="mt-4 text-[17px] font-bold tracking-tight text-neutral-950 sm:text-[18px]">
        {{ config.title }} ({{ headerCount }})
      </h1>

      <!-- Filtrele & Sirala -->
      <div class="mt-5 flex items-center justify-between gap-4 border-b border-transparent pb-5">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-neutral-900 transition-colors hover:text-black"
          @click="filterOpen = true"
        >
          <SlidersHorizontal :size="15" />
          <span>Filtrele</span>
          <span
            v-if="hasActiveFilter"
            class="ml-0.5 rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
          >
            {{ selectedBrands.length + (onlyDiscounted ? 1 : 0) + (onlyWaterproof ? 1 : 0) }}
          </span>
        </button>

        <div class="relative">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-neutral-900"
            @click="sortOpen = !sortOpen"
          >
            <ArrowUpDown :size="14" class="text-neutral-600" />
            <span class="text-neutral-500">Sırala:</span>
            <span class="font-medium text-neutral-950">{{ currentSortLabel }}</span>
            <ChevronDown :size="15" class="ml-0.5 text-neutral-700" />
          </button>

          <div
            v-if="sortOpen"
            class="absolute right-0 top-full z-30 mt-2 w-56 rounded-lg border border-neutral-200 bg-white py-1.5 shadow-lg"
          >
            <button
              v-for="opt in sortOptions"
              :key="opt.key"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-[12.5px] transition-colors hover:bg-neutral-50"
              :class="sortBy === opt.key ? 'font-semibold text-black' : 'text-neutral-700'"
              @click="sortBy = opt.key; sortOpen = false"
            >
              <span>{{ opt.label }}</span>
              <Check v-if="sortBy === opt.key" :size="14" />
            </button>
          </div>
        </div>
      </div>

      <!-- 4'lu Urun Izgarasi -->
      <div
        v-if="displayedProducts.length"
        class="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4"
      >
        <article
          v-for="product in pagedProducts"
          :key="product.id"
          class="group flex flex-col"
        >
          <!-- Kare Gorsel Kutusu -->
          <div class="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
            <img
              :src="product.image"
              :alt="product.name"
              loading="lazy"
              class="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <!-- Sol Ust Rozet (SU GECIRMEZ) -->
            <span
              v-if="product.badge"
              class="absolute left-3 top-3 bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            >
              {{ product.badge }}
            </span>

            <!-- Sag Ust Favori Ikonu -->
            <button
              type="button"
              :aria-label="favoriteIds.includes(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              class="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center text-neutral-800 transition-transform hover:scale-110"
              @click.stop="toggleFavorite(product)"
            >
              <Heart
                :size="19"
                :stroke-width="1.6"
                :class="favoriteIds.includes(product.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-800'"
              />
            </button>

            <!-- Sol Alt Renk Sayisi Rozeti -->
            <span
              v-if="product.colorCount"
              class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-neutral-800 shadow-xs"
            >
              <svg class="size-3.5 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="5.5" cy="8" r="4.5" fill="#f43f5e" />
                <circle cx="10.5" cy="8" r="4.5" fill="#60a5fa" fill-opacity="0.85" />
              </svg>
              <span>{{ product.colorCount }}</span>
            </span>

            <!-- Sag Alt Hizli Ekle (+) Butonu -->
            <button
              type="button"
              aria-label="Hızlı sepete ekle"
              class="absolute bottom-3 right-3 grid size-7 cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-transform hover:scale-105 hover:bg-black"
              @click.stop="quickAddId = quickAddId === product.id ? null : product.id"
            >
              <Plus :size="15" :stroke-width="2.2" />
            </button>

            <!-- Hizli Beden Secimi Overlay -->
            <div
              v-if="quickAddId === product.id"
              class="absolute inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-3 backdrop-blur-xs"
            >
              <div class="flex items-center justify-between text-[11px] font-semibold text-neutral-900">
                <span>Beden Seçin</span>
                <button
                  type="button"
                  class="cursor-pointer text-neutral-500 hover:text-black"
                  @click.stop="quickAddId = null"
                >
                  <X :size="13" />
                </button>
              </div>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <button
                  v-for="sz in sizesFor(product)"
                  :key="sz"
                  type="button"
                  class="min-w-8 cursor-pointer rounded border border-neutral-300 px-2 py-1 text-[11px] font-medium text-neutral-900 transition-colors hover:border-black hover:bg-black hover:text-white"
                  @click.stop="selectQuickSize(product, sz)"
                >
                  {{ sz }}
                </button>
              </div>
            </div>
          </div>

          <!-- Kart Bilgi Alani -->
          <div class="mt-3 flex flex-1 flex-col">
            <p class="text-[13px] font-bold leading-tight text-neutral-950">
              {{ product.brand }}
            </p>
            <h2 class="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-neutral-700">
              {{ product.name }}
            </h2>

            <!-- Yildiz Puani -->
            <div v-if="product.rating" class="mt-1.5 flex items-center gap-1 text-[10px]">
              <span class="font-medium text-neutral-700">{{ product.rating.toFixed(1) }}</span>
              <span class="flex items-center gap-0.5 text-[#c8102e]" aria-hidden="true">
                <span v-for="n in 5" :key="n">{{ n <= Math.round(product.rating) ? '★' : '☆' }}</span>
              </span>
              <span class="text-neutral-500">({{ product.reviewCount ?? 1 }})</span>
            </div>

            <!-- Fiyat Alani -->
            <div class="mt-2.5">
              <template v-if="product.retailPrice > product.price">
                <div class="flex flex-wrap items-baseline gap-1.5">
                  <span class="text-[11px] font-semibold text-[#b91c1c]">
                    ▾ %{{ discountPercent(product) }}
                  </span>
                  <span class="text-[12px] text-neutral-800 line-through">
                    {{ formatPrice(product.retailPrice) }}
                  </span>
                  <span class="text-[13px] font-bold text-[#b91c1c]">
                    {{ formatPrice(product.price) }}
                  </span>
                </div>
                <p class="mt-1 flex items-center gap-1.5 text-[10.5px] font-medium text-[#c8102e]">
                  <svg
                    class="size-3.5 shrink-0 text-[#c8102e]"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1.5 4.5L6 9l2.5-2.5L14 12" />
                    <path d="M10.5 12H14V8.5" />
                  </svg>
                  <span>Son 10 Günün En Düşük Fiyatı</span>
                </p>
              </template>
              <template v-else>
                <p class="text-[13px] font-bold text-neutral-950">
                  {{ formatPrice(product.price) }}
                </p>
              </template>

              <p
                v-if="product.basketLabel && product.basketPrice"
                class="mt-1.5 text-[11px] font-semibold uppercase tracking-tight text-neutral-900"
              >
                {{ product.basketLabel }} :
                <span class="font-bold text-[#b91c1c]">{{ formatPrice(product.basketPrice) }}</span>
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- Sayfalama -->
      <nav
        v-if="displayedProducts.length && totalPages > 1"
        aria-label="Sayfalama"
        class="mt-14 flex items-center justify-center gap-6"
      >
        <button
          v-if="currentPage > 1"
          type="button"
          aria-label="Önceki sayfa"
          class="grid size-9 cursor-pointer place-items-center rounded-md bg-[#1a1a1a] text-white transition-colors hover:bg-black"
          @click="goToPage(currentPage - 1)"
        >
          <ChevronLeft :size="18" :stroke-width="1.8" />
        </button>

        <template v-for="(item, idx) in paginationItems" :key="`pg-${idx}-${item}`">
          <span
            v-if="item === 'ellipsis'"
            class="select-none text-[13px] tracking-widest text-neutral-400"
          >
            ...
          </span>
          <button
            v-else
            type="button"
            class="relative cursor-pointer px-1 py-0.5 text-[15px] transition-colors"
            :class="
              currentPage === item
                ? 'font-semibold text-neutral-950'
                : 'font-normal text-neutral-400 hover:text-neutral-900'
            "
            :aria-current="currentPage === item ? 'page' : undefined"
            @click="goToPage(item)"
          >
            <span>{{ item }}</span>
            <span
              v-if="currentPage === item"
              class="mx-auto mt-1 block h-[2px] w-2.5 bg-neutral-950"
            />
          </button>
        </template>

        <button
          v-if="currentPage < totalPages"
          type="button"
          aria-label="Sonraki sayfa"
          class="grid size-9 cursor-pointer place-items-center rounded-md bg-[#1a1a1a] text-white transition-colors hover:bg-black"
          @click="goToPage(currentPage + 1)"
        >
          <ChevronRight :size="18" :stroke-width="1.8" />
        </button>
      </nav>

      <!-- Bos Sonuc -->
      <div v-else class="py-20 text-center">
        <p class="text-sm font-medium text-neutral-700">Seçili filtrelere uygun ürün bulunamadı.</p>
        <button
          type="button"
          class="mt-4 cursor-pointer rounded-full bg-black px-5 py-2 text-xs font-semibold text-white"
          @click="clearFilters"
        >
          Filtreleri Temizle
        </button>
      </div>
    </div>

    <!-- Filtrele Cekmecesi -->
    <div
      v-if="filterOpen"
      class="fixed inset-0 z-50 flex bg-black/40"
      @click.self="filterOpen = false"
    >
      <aside class="flex h-full w-[min(86vw,340px)] flex-col bg-white p-6 shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-200 pb-4">
          <h2 class="text-sm font-bold text-neutral-950">Filtrele</h2>
          <button
            type="button"
            aria-label="Filtreyi kapat"
            class="grid size-8 cursor-pointer place-items-center text-neutral-700 hover:text-black"
            @click="filterOpen = false"
          >
            <X :size="18" />
          </button>
        </div>

        <div class="flex-1 space-y-6 overflow-y-auto py-5">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wide text-neutral-900">Markalar</h3>
            <div class="mt-3 space-y-2">
              <label
                v-for="brand in availableBrands"
                :key="brand"
                class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800"
              >
                <input
                  type="checkbox"
                  :checked="selectedBrands.includes(brand)"
                  class="size-4 accent-black"
                  @change="toggleBrand(brand)"
                />
                <span>{{ brand }}</span>
              </label>
            </div>
          </div>

          <div class="border-t border-neutral-200 pt-5">
            <h3 class="text-xs font-bold uppercase tracking-wide text-neutral-900">Özellikler</h3>
            <div class="mt-3 space-y-2.5">
              <label class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800">
                <input v-model="onlyDiscounted" type="checkbox" class="size-4 accent-black" />
                <span>İndirimli Ürünler</span>
              </label>
              <label class="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800">
                <input v-model="onlyWaterproof" type="checkbox" class="size-4 accent-black" />
                <span>Su Geçirmez (Waterproof)</span>
              </label>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3 border-t border-neutral-200 pt-4">
          <button
            type="button"
            class="flex-1 cursor-pointer rounded-full border border-neutral-300 py-2.5 text-xs font-semibold text-neutral-900 hover:border-black"
            @click="clearFilters"
          >
            Temizle
          </button>
          <button
            type="button"
            class="flex-1 cursor-pointer rounded-full bg-black py-2.5 text-xs font-semibold text-white hover:bg-neutral-800"
            @click="filterOpen = false"
          >
            Uygula ({{ displayedProducts.length }})
          </button>
        </div>
      </aside>
    </div>

    <!-- Bildirim Toast -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 rounded-lg bg-neutral-950 px-4 py-3 text-xs font-medium text-white shadow-xl"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
