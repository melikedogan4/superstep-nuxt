<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useProductStore } from '../../stores/productsStore'
import type { Product } from '~/types'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()

const containerRef = ref<HTMLElement | null>(null)
const query = ref('')
const isOpen = ref(false)
const popularSearches = ['adidas', 'New Balance 9060', 'Salomon', 'Ultraboost', 'Nike P-6000', 'Converse']

function normalizeText(value: string): string {
  return value
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
}

const suggestions = computed<Product[]>(() => {
  const term = normalizeText(query.value.trim())
  if (!term) return []
  return productStore.products
    .filter((product) =>
      normalizeText(`${product.brand} ${product.name} ${product.category} ${product.tags?.join(' ') ?? ''}`).includes(term)
    )
    .slice(0, 6)
})

function handleOutsideClick(event: PointerEvent): void {
  const target = event.target as Node | null
  if (containerRef.value && target && !containerRef.value.contains(target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handleOutsideClick)
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', handleOutsideClick)
})

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  }
)

function search(): void {
  const clean = query.value.trim()
  if (!clean) return
  isOpen.value = false
  router.push({ path: '/arama', query: { q: clean } })
}

function openProduct(product: Product): void {
  isOpen.value = false
  router.push(`/urun/${product.slug}`)
}

function searchPopular(term: string): void {
  query.value = term
  search()
}
</script>

<template>
  <div ref="containerRef" class="relative w-full">
    <form class="flex h-11 border-b border-neutral-400" role="search" @submit.prevent="search">
      <input v-model="query" class="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-neutral-500" placeholder="Kategori, Ürün, Marka veya Sayfa Ara" aria-label="Kategori, Ürün, Marka veya Sayfa Ara" @focus="isOpen = true" @keydown.esc="isOpen = false" />
      <button class="grid w-10 place-items-center" type="submit" aria-label="Ara"><Search :size="19" :stroke-width="1.8" /></button>
    </form>
    <div v-if="isOpen" class="absolute left-0 right-0 top-full z-40 max-h-[min(70vh,440px)] overflow-y-auto border border-neutral-200 bg-white shadow-lg">
      <template v-if="query.trim() && suggestions.length">
        <p class="px-3 pt-3 text-[10px] font-bold uppercase text-neutral-500">Ürün Önerileri</p>
        <button v-for="product in suggestions" :key="product.id" type="button" class="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-neutral-100" @mousedown.prevent="openProduct(product)">
          <img :src="product.images[0]?.url || ''" :alt="''" class="size-12 object-cover" />
          <span class="min-w-0"><span class="block text-xs font-bold uppercase">{{ product.brand }}</span><span class="block truncate text-sm">{{ product.name }}</span></span>
        </button>
      </template>
      <template v-else-if="!query.trim()">
        <p class="px-3 pb-2 pt-3 text-[10px] font-bold uppercase text-neutral-500">Popüler Aramalar</p>
        <button v-for="term in popularSearches" :key="term" type="button" class="block w-full px-3 py-2 text-left text-sm hover:bg-neutral-100" @mousedown.prevent="searchPopular(term)">{{ term }}</button>
      </template>
      <p v-else class="px-3 py-4 text-sm text-neutral-500">Eşleşen ürün bulunamadı.</p>
    </div>
  </div>
</template>