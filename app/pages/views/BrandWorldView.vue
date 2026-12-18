<script setup lang="ts">
import { computed, inject } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import type { Product } from '~/types'
import ProductGrid from '../../components/organisms/ProductGrid.vue'

const props = defineProps<{ world: string }>()
const route = useRoute()
const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()

await useAsyncData('brand-world-products', () => productStore.loadProducts())

const favoriteIds = computed<string[]>(() => favorites.favoriteIds)
const openCartDrawer = inject<(() => void) | undefined>('openCartDrawer')

const content = computed(() =>
  props.world === 'house'
    ? {
        title: 'House of SuperStep',
        eyebrow: 'Premium streetwear & sneaker',
        subtitle: 'Limitli seçkiler, güçlü silüetler ve şehir stilinin rafine hali.',
        color: 'bg-neutral-950',
        accent: 'text-amber-300',
        image: 'photo-1529139574466-a303027c1d8b',
        category: 'Sneaker',
      }
    : {
        title: 'HeartBeat',
        eyebrow: 'Spor & aktif yaşam',
        subtitle: 'Koşu, antrenman ve gün boyu hareket için ritmini bul.',
        color: 'bg-emerald-800',
        accent: 'text-lime-200',
        image: 'photo-1552674605-db6ffd4facb5',
        category: 'Sneaker',
      }
)

const worldProducts = computed<Product[]>(() => {
  const category = String(route.query.category || content.value.category)
  const selected = productStore.products.filter(
    (product) => product.category.toLocaleLowerCase('tr-TR') === category.toLocaleLowerCase('tr-TR')
  )
  return selected.slice(0, 8)
})

function addToCart(product: Product): void {
  const size = product.sizes.find((entry) => entry.stock > 0)?.size
  if (size === undefined) return
  cart.addItem(product, size)
  openCartDrawer?.()
}
</script>

<template>
  <div>
    <section class="relative min-h-[380px] overflow-hidden bg-neutral-900 text-white sm:min-h-[500px]">
      <img :src="`https://images.unsplash.com/${content.image}?auto=format&fit=crop&w=1800&q=85`" :alt="content.title" class="absolute inset-0 size-full object-cover opacity-65" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent"></div>
      <div class="relative mx-auto flex min-h-[380px] max-w-[1440px] items-end px-5 py-10 sm:min-h-[500px] sm:px-8 sm:py-14">
        <div class="max-w-2xl"><p class="text-xs font-black uppercase tracking-[0.2em]" :class="content.accent">{{ content.eyebrow }}</p><h1 class="mt-3 text-4xl font-black uppercase sm:text-6xl">{{ content.title }}</h1><p class="mt-4 max-w-lg text-sm leading-6 text-white/85">{{ content.subtitle }}</p></div>
      </div>
    </section>
    <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14"><ProductGrid :title="`${content.title} Seçkisi`" :products="worldProducts" :favorite-ids="favoriteIds" @toggle-favorite="favorites.toggleFavorite" @add-to-cart="addToCart" /></section>
  </div>
</template>