<script setup lang="ts">
import { computed, inject } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import type { Product } from '~/types'
import ProductGrid from '../../components/organisms/ProductGrid.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'

const favorites = useFavoritesStore()
const cart = useCartStore()
const productStore = useProductStore()
const router = useRouter()
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

const favoriteProducts = computed<Product[]>(() =>
  favorites.favorites
    .map((favorite) =>
      typeof favorite === 'object' ? favorite : productStore.getProductById(favorite)
    )
    .filter((entry): entry is Product => Boolean(entry))
)

const favoriteIds = computed<string[]>(() => favorites.favoriteIds)

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}
</script>

<template>
  <div class="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12"><header class="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-5"><div><p class="text-xs font-bold uppercase text-neutral-500">SuperMember</p><h1 class="mt-2 text-3xl font-black uppercase">Favorilerim <span class="text-neutral-400">({{ favoriteProducts.length }})</span></h1></div><BaseButton v-if="favoriteProducts.length" variant="secondary" size="sm" @click="favorites.clearFavorites">Tümünü Temizle</BaseButton></header><EmptyState v-if="!favoriteProducts.length" title="Henüz favori ürünün yok" description="Beğendiğin ürünleri kalp simgesine dokunarak burada biriktir." @action="router.push('/trend-modeller')"><template #action>Keşfetmeye Başla</template></EmptyState><div v-else class="mt-6"><ProductGrid :products="favoriteProducts" :favorite-ids="favoriteIds" @toggle-favorite="favorites.toggleFavorite" @add-to-cart="addToCart" /></div></div>
</template>