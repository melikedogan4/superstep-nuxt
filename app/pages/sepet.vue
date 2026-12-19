<script setup lang="ts">
import { ref } from 'vue'
import type { CartItemRowData, Product } from '~/types'
import { useFormatters } from '../composables/useFormatters'
import { useToast } from '../composables/useToast'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import BaseButton from '../components/atoms/BaseButton.vue'
import EmptyState from '../components/atoms/EmptyState.vue'
import CartItemRow from '../components/molecules/CartItemRow.vue'

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const formatters = useFormatters()
const toast = useToast()
const couponInput = ref<string>(cartStore.couponCode)
const applyingCoupon = ref<boolean>(false)

function updateQuantity(item: CartItemRowData, quantity: number): void {
  cartStore.updateQuantity(item.productId, item.size, quantity)
}

function removeItem(item: CartItemRowData): void {
  cartStore.removeItem(item.productId, item.size)
  toast.info('Ürün sepetinden çıkarıldı.')
}

function moveToFavorites(item: CartItemRowData): void {
  const product: Product | undefined = productStore.getProductById(item.productId)
  if (product) favoritesStore.addFavorite(product)
  cartStore.removeItem(item.productId, item.size)
  toast.success('Ürün favorilerine taşındı.')
}

async function applyCoupon(): Promise<void> {
  applyingCoupon.value = true
  try {
    const applied = await cartStore.applyCoupon(couponInput.value)
    if (applied) toast.success(cartStore.couponSuccess || 'Kupon uygulandı.')
    else toast.error(cartStore.couponError || 'Kupon uygulanamadı.')
  } finally {
    applyingCoupon.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Alışveriş</p><h1 class="mt-2 text-3xl font-black uppercase">Sepetim <span class="text-lg font-medium text-neutral-500">({{ cartStore.itemCount }})</span></h1></header>
    <EmptyState v-if="!cartStore.items.length" class="mt-5" title="Sepetin şu an boş" description="Favori ürünlerini keşfet ve alışverişe başla.">
      <template #action><NuxtLink to="/">Alışverişe Başla</NuxtLink></template>
    </EmptyState>
    <div v-else class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-label="Sepet ürünleri">
        <CartItemRow v-for="item in cartStore.items" :key="item.key" :item="item" @update-quantity="updateQuantity" @remove="removeItem" @move-to-favorites="moveToFavorites" />
      </section>
      <aside class="h-fit border border-neutral-200 p-5">
        <h2 class="text-sm font-black uppercase">Kupon Kodu</h2>
        <form class="mt-3 flex gap-2" @submit.prevent="applyCoupon">
          <input v-model="couponInput" type="text" autocomplete="off" placeholder="Kupon kodu" aria-label="Kupon kodu" class="h-10 min-w-0 flex-1 border border-neutral-300 px-3 text-xs uppercase outline-none focus:border-black" />
          <BaseButton size="sm" type="submit" :disabled="applyingCoupon">Uygula</BaseButton>
        </form>
        <p v-if="cartStore.couponError" class="mt-2 text-xs text-red-700" role="alert">{{ cartStore.couponError }}</p>
        <p v-else-if="cartStore.couponSuccess" class="mt-2 text-xs text-green-700" role="status">{{ cartStore.couponSuccess }}</p>
        <div class="mt-5 grid gap-3 border-t border-neutral-200 pt-4 text-sm">
          <div class="flex justify-between"><span>Ara toplam</span><span>{{ formatters.formatCurrency(cartStore.subtotal) }}</span></div>
          <div v-if="cartStore.discount" class="flex justify-between text-green-700"><span>İndirim</span><span>-{{ formatters.formatCurrency(cartStore.discount) }}</span></div>
          <div class="flex justify-between"><span>Kargo</span><span>{{ cartStore.shipping ? formatters.formatCurrency(cartStore.shipping) : 'Ücretsiz' }}</span></div>
          <div class="flex justify-between border-t border-neutral-200 pt-3 text-base font-black"><span>Toplam</span><span>{{ formatters.formatCurrency(cartStore.total) }}</span></div>
        </div>
        <p class="mt-3 text-xs leading-5 text-neutral-500">{{ cartStore.shippingEstimate }}</p>
        <NuxtLink to="/odeme" class="mt-5 block"><BaseButton class="w-full">Ödemeye Geç</BaseButton></NuxtLink>
      </aside>
    </div>
  </div>
</template>