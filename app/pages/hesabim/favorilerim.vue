<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '~/types'
import { useFavoritesStore, type FavoriteEntry } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import { useCartStore } from '../../stores/cartStore'
import { useToast } from '../../composables/useToast'
import EmptyState from '../../components/atoms/EmptyState.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'

const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const cartStore = useCartStore()
const toast = useToast()
const products = computed<Product[]>((): Product[] => favoritesStore.favorites
  .map((entry: FavoriteEntry): Product | undefined => {
    if (typeof entry !== 'string') return entry
    return productStore.getProductById(entry)
  })
  .filter((product: Product | undefined): product is Product => product !== undefined))

function removeFavorite(product: Product): void {
  favoritesStore.removeFavorite(product.id)
  toast.info('Ürün favorilerinden çıkarıldı.')
}

function addToCart(product: Product): void {
  const availableSize = product.sizes.find((size) => size.stock > 0)
  if (!availableSize) {
    toast.error('Bu ürün şu anda stokta yok.')
    return
  }
  cartStore.addItem(product, availableSize.size)
  toast.success('Ürün sepete eklendi.')
}
</script>

<template>
  <section>
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Hesabım</p><h2 class="mt-2 text-2xl font-black uppercase">Favorilerim</h2><p class="mt-2 text-xs text-neutral-500">{{ products.length }} ürün</p></header>
    <EmptyState v-if="!products.length" class="mt-5" title="Favorilerin boş" description="Beğendiğin ürünleri kalp simgesiyle favorilerine ekleyebilirsin."><template #action><NuxtLink to="/">Ürünleri Keşfet</NuxtLink></template></EmptyState>
    <div v-else class="mt-5"><ProductGrid :products="products" :favorite-ids="favoritesStore.favoriteIds" @toggle-favorite="removeFavorite" @add-to-cart="addToCart" /></div>
  </section>
</template>