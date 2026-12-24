<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Heart, Plus } from 'lucide-vue-next'
import type { Product } from '~/types'
import { useProductStore } from '../../stores/productsStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useUiStore } from '../../stores/uiStore'
import { useToast } from '../../composables/useToast'

const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

const similarProducts = computed<Product[]>(() => {
  const favIdSet = new Set(favoritesStore.favoriteIds)
  const pool = productStore.products.filter((p) => !favIdSet.has(p.id))
  const source = pool.length >= 6 ? pool : productStore.products

  return [...source]
    .sort((a, b) => {
      const aScore = (a.isBestseller ? 2 : 0) + (a.isFeatured ? 1 : 0)
      const bScore = (b.isBestseller ? 2 : 0) + (b.isFeatured ? 1 : 0)
      return bScore - aScore
    })
    .slice(0, 14)
})

function updateScrollButtons(): void {
  const el = trackRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollTrack(direction: -1 | 1): void {
  const el = trackRef.value
  if (!el) return
  const step = Math.max(280, Math.floor(el.clientWidth * 0.72))
  el.scrollBy({ left: direction * step, behavior: 'smooth' })
  setTimeout(updateScrollButtons, 320)
}

function productBadge(product: Product): string {
  const lowerName = product.name.toLocaleLowerCase('tr-TR')
  const lowerTags = (product.tags || []).join(' ').toLocaleLowerCase('tr-TR')
  if (
    lowerName.includes('gore-tex') ||
    lowerName.includes('gore tex') ||
    lowerTags.includes('su geçirmez') ||
    lowerTags.includes('gore-tex')
  ) {
    return 'SU GEÇİRMEZ'
  }
  if (product.isBestseller) return 'BESTSELLER'
  if (product.isNew) return 'YENİ'
  return ''
}

function productImage(product: Product): string {
  const first = product.images?.[0]
  return first?.url || first?.fallback || ''
}

function formatPriceTL(price: number): string {
  return Math.round(price).toLocaleString('tr-TR') + ' TL'
}

function handleToggleFavorite(product: Product): void {
  const wasFav = favoritesStore.isFavorite(product.id)
  favoritesStore.toggleFavorite(product)
  if (wasFav) {
    toast.info('Ürün favorilerinden çıkarıldı.')
  } else {
    toast.success('Ürün favorilerine eklendi.')
  }
}

function handleQuickAdd(product: Product): void {
  uiStore.openQuickView(product)
}

onMounted(async () => {
  if (!productStore.products.length) {
    await productStore.loadProducts()
  }
  setTimeout(updateScrollButtons, 80)
  if (import.meta.client) {
    window.addEventListener('resize', updateScrollButtons)
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('resize', updateScrollButtons)
  }
})
</script>

<template>
  <section v-if="similarProducts.length" class="mx-auto mt-16 w-full max-w-[1440px] px-5 sm:px-8">
    <h2 class="text-[23px] font-bold tracking-tight text-neutral-950 sm:text-[25px]">
      Favorilerine benzer ürünler
    </h2>

    <div class="relative mt-6">
      <!-- Sol Kaydirma Oku -->
      <button
        v-if="canScrollLeft"
        type="button"
        aria-label="Önceki ürünler"
        class="absolute left-3 top-[128px] z-20 hidden size-9 cursor-pointer place-items-center rounded-[4px] bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollTrack(-1)"
      >
        <ArrowLeft :size="16" :stroke-width="2" />
      </button>

      <!-- Sag Kaydirma Oku -->
      <button
        v-if="canScrollRight"
        type="button"
        aria-label="Sonraki ürünler"
        class="absolute right-3 top-[128px] z-20 hidden size-9 cursor-pointer place-items-center rounded-[4px] bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollTrack(1)"
      >
        <ArrowRight :size="16" :stroke-width="2" />
      </button>

      <!-- Yatay Urun Seridi -->
      <div
        ref="trackRef"
        class="no-scrollbar flex gap-4 overflow-x-auto pb-2 scroll-smooth"
        @scroll="updateScrollButtons"
      >
        <article
          v-for="product in similarProducts"
          :key="product.id"
          class="group w-[235px] shrink-0 sm:w-[252px] lg:w-[264px]"
        >
          <div class="relative flex aspect-[1/1.05] w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-5">
            <!-- Kirmizi Rozet -->
            <span
              v-if="productBadge(product)"
              class="absolute left-3 top-3 z-10 bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            >
              {{ productBadge(product) }}
            </span>

            <!-- Kalp Butonu -->
            <button
              type="button"
              :aria-label="favoritesStore.isFavorite(product.id) ? 'Favoriden çıkar' : 'Favoriye ekle'"
              class="absolute right-3 top-3 z-10 grid size-8 cursor-pointer place-items-center text-neutral-900 transition-transform hover:scale-110"
              @click="handleToggleFavorite(product)"
            >
              <Heart
                :size="18"
                :stroke-width="1.6"
                :class="favoritesStore.isFavorite(product.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-900'"
              />
            </button>

            <!-- Urun Gorseli -->
            <NuxtLink
              :to="'/urun/' + product.slug"
              class="flex h-full w-full items-center justify-center"
            >
              <img
                v-if="productImage(product)"
                :src="productImage(product)"
                :alt="product.name"
                loading="lazy"
                class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </NuxtLink>

            <!-- Sol Alt Renk Sayisi -->
            <div
              v-if="product.colors && product.colors.length > 1"
              class="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-medium text-neutral-700 shadow-xs"
            >
              <span
                class="size-3 rounded-full"
                style="background: conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ef4444)"
              />
              <span>{{ product.colors.length }}</span>
            </div>

            <!-- Sag Alt Hizli Ekle (+) -->
            <button
              type="button"
              aria-label="Hızlı sepete ekle"
              class="absolute bottom-3 right-3 z-10 grid size-[28px] cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-colors hover:bg-black"
              @click="handleQuickAdd(product)"
            >
              <Plus :size="15" :stroke-width="2.2" />
            </button>
          </div>

          <NuxtLink :to="'/urun/' + product.slug" class="mt-3 block">
            <p class="text-[13px] font-bold text-neutral-950">
              {{ product.brand }}
            </p>
            <p class="mt-0.5 line-clamp-2 min-h-[34px] text-[12px] leading-[1.4] text-neutral-600">
              {{ product.name }}
            </p>
            <p class="mt-2 text-[13.5px] font-bold text-neutral-950">
              {{ formatPriceTL(product.price) }}
            </p>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
