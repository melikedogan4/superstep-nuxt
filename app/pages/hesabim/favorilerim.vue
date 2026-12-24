<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ChevronDown, X } from 'lucide-vue-next'
import type { Product } from '~/types'
import { useFavoritesStore, type FavoriteEntry } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import { useCartStore } from '../../stores/cartStore'
import { useToast } from '../../composables/useToast'
import { applyPageSeo } from '../../composables/useSeo'

applyPageSeo({
  title: 'Favorilerim | SuperStep',
  description: 'SuperStep favori ürünlerini yönet, beden seç ve sepete ekle.',
})

const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const cartStore = useCartStore()
const toast = useToast()

const hideOutOfStock = ref<boolean>(false)
const selectedSizes = reactive<Record<string, string>>({})

onMounted(async () => {
  if (!productStore.products.length) {
    await productStore.loadProducts()
  }
})

const allFavoriteProducts = computed<Product[]>(() =>
  favoritesStore.favorites
    .map((entry: FavoriteEntry): Product | undefined => {
      if (typeof entry !== 'string') return entry
      return productStore.getProductById(entry)
    })
    .filter((product: Product | undefined): product is Product => product !== undefined)
)

const displayedProducts = computed<Product[]>(() => {
  if (!hideOutOfStock.value) return allFavoriteProducts.value
  return allFavoriteProducts.value.filter((product) =>
    product.sizes.some((s) => s.stock > 0)
  )
})

function productImage(product: Product): string {
  const first = product.images?.[0]
  return first?.url || first?.fallback || ''
}

function availableSizes(product: Product) {
  return product.sizes.filter((s) => s.stock > 0)
}

function removeFavorite(product: Product): void {
  favoritesStore.removeFavorite(product.id)
  delete selectedSizes[product.id]
  toast.info('Ürün favorilerinden çıkarıldı.')
}

function addFavoriteToCart(product: Product): void {
  const chosen = selectedSizes[product.id]
  if (!chosen) {
    toast.info('Sepete eklemek için önce beden seçmelisin.')
    return
  }
  cartStore.addItem(product, chosen)
  toast.success('Ürün sepete eklendi.')
}
</script>

<template>
  <div>
    <!-- Baslik ve Tukenen Urunleri Gosterme -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-[26px] font-bold tracking-tight text-neutral-950 sm:text-[28px]">
        Favorilerim
      </h1>

      <label class="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800 select-none">
        <input
          v-model="hideOutOfStock"
          type="checkbox"
          class="size-[20px] cursor-pointer rounded-[3px] border-neutral-300 accent-[#1a1a1a]"
        />
        <span>Tükenen Ürünleri Gösterme</span>
      </label>
    </div>

    <!-- Bos Durum -->
    <div
      v-if="!displayedProducts.length"
      class="mt-8 rounded-lg border border-neutral-200 bg-[#fafafa] px-6 py-14 text-center"
    >
      <p class="text-[16px] font-semibold text-neutral-900">
        {{ allFavoriteProducts.length ? 'Stokta olan favori ürün bulunamadı.' : 'Favori listen şu anda boş.' }}
      </p>
      <p class="mt-2 text-[13px] text-neutral-600">
        Beğendiğin ürünleri kalp simgesine tıklayarak favorilerine ekleyebilirsin.
      </p>
      <NuxtLink
        to="/"
        class="mt-6 inline-flex h-[44px] items-center justify-center rounded-full bg-[#1a1a1a] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-black"
      >
        Alışverişe Başla
      </NuxtLink>
    </div>

    <!-- Favori Urun Kartlari -->
    <div
      v-else
      class="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      <article
        v-for="product in displayedProducts"
        :key="product.id"
        class="flex flex-col"
      >
        <!-- Gorsel Kutusu + Sag Ust X -->
        <div class="relative flex aspect-[1/1.08] w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-6">
          <button
            type="button"
            aria-label="Favorilerden çıkar"
            class="absolute right-3.5 top-3.5 z-10 grid size-7 cursor-pointer place-items-center text-neutral-800 transition-opacity hover:opacity-60"
            @click="removeFavorite(product)"
          >
            <X :size="18" :stroke-width="1.6" />
          </button>

          <NuxtLink
            :to="'/urun/' + product.slug"
            class="flex h-full w-full items-center justify-center"
          >
            <img
              v-if="productImage(product)"
              :src="productImage(product)"
              :alt="product.name"
              class="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </NuxtLink>
        </div>

        <!-- Marka ve Urun Adi -->
        <NuxtLink :to="'/urun/' + product.slug" class="mt-3.5 block">
          <p class="text-[13.5px] font-bold uppercase tracking-tight text-neutral-950">
            {{ product.brand }}
          </p>
          <p class="mt-1 line-clamp-2 min-h-[38px] text-[12.5px] leading-[1.45] text-neutral-700">
            {{ product.name }}
          </p>
        </NuxtLink>

        <!-- Alt Aksiyonlar: Beden Secici + Sepete Ekle -->
        <div class="mt-5 grid grid-cols-2 items-center gap-3">
          <div class="relative">
            <select
              v-model="selectedSizes[product.id]"
              aria-label="Beden seç"
              class="h-[46px] w-full cursor-pointer appearance-none rounded-[10px] border border-neutral-800 bg-white pl-3.5 pr-8 text-[13px] outline-none transition-colors focus:border-black"
              :class="selectedSizes[product.id] ? 'font-medium text-neutral-950' : 'text-neutral-500'"
            >
              <option value="">Beden</option>
              <option
                v-for="sz in availableSizes(product)"
                :key="String(sz.size)"
                :value="String(sz.size)"
              >
                {{ sz.size }}
              </option>
            </select>
            <ChevronDown
              :size="15"
              :stroke-width="1.6"
              class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600"
            />
          </div>

          <button
            type="button"
            class="flex h-[42px] w-full items-center justify-center rounded-full text-[13px] font-semibold transition-colors"
            :class="
              selectedSizes[product.id]
                ? 'cursor-pointer bg-[#1a1a1a] text-white hover:bg-black'
                : 'cursor-not-allowed bg-[#e6e6e6] text-neutral-400'
            "
            @click="addFavoriteToCart(product)"
          >
            Sepete Ekle
          </button>
        </div>
      </article>
    </div>
  </div>
</template>
