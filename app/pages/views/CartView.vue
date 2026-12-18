<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore, type StoreCartItem } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import CartItemRow from '../../components/molecules/CartItemRow.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'

const cart = useCartStore()
const favorites = useFavoritesStore()
const productStore = useProductStore()
const router = useRouter()
const couponInput = ref('')
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const progress = computed<number>(() => cart.shippingProgress)

function moveToFavorites(item: StoreCartItem): void {
  const product = productStore.getProductById(item.productId)
  if (product) favorites.addFavorite(product)
  cart.removeItem(item.productId, item.size)
}

async function applyCoupon(): Promise<void> {
  const applied = await cart.applyCoupon(couponInput.value)
  if (applied) couponInput.value = ''
}

function updateItemQuantity(item: StoreCartItem, quantity: number): void {
  cart.updateQuantity(item.productId, item.size, quantity)
}
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-10">
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep / Alışveriş</p><h1 class="mt-2 text-3xl font-black uppercase">Sepetim <span class="text-neutral-400">({{ cart.itemCount }})</span></h1></header>
    <EmptyState v-if="!cart.items.length" title="Sepetinde ürün bulunmuyor" description="Favori modellerini keşfet ve alışverişine başla." @action="router.push('/trend-modeller')"><template #action>Alışverişe Başla</template></EmptyState>
    <div v-else class="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section>
        <div class="border border-neutral-200 p-4 sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3 text-sm"><div><strong v-if="cart.amountToFreeShipping">Ücretsiz kargo için {{ currency.format(cart.amountToFreeShipping) }} daha ekle</strong><strong v-else>Ücretsiz kargo kazandın!</strong></div><span class="text-xs text-neutral-500">2.500 TL üzeri</span></div>
          <div class="mt-3 h-1.5 bg-neutral-100"><div class="h-full bg-black transition-all" :style="{ width: `${progress}%` }"></div></div>
        </div>
        <p class="my-4 border-l-2 border-black bg-neutral-50 px-4 py-3 text-sm">Siparişin {{ cart.shippingEstimate }}.</p>
        <CartItemRow v-for="item in cart.items" :key="`${item.productId}-${item.size}`" :item="item" @remove="cart.removeItem(item.productId, item.size)" @update-quantity="updateItemQuantity" @move-to-favorites="moveToFavorites" />
        <div class="mt-5 flex justify-end"><button type="button" class="text-xs font-bold uppercase underline" @click="cart.clearCart">Sepeti Temizle</button></div>
      </section>
      <aside class="border border-neutral-200 bg-white p-5 lg:sticky lg:top-6">
        <h2 class="text-lg font-black uppercase">Sipariş Özeti</h2>
        <form class="mt-5 border-b border-neutral-200 pb-5" @submit.prevent="applyCoupon"><label for="coupon" class="text-xs font-bold uppercase">İndirim Kodu</label><div class="mt-2 flex gap-2"><input id="coupon" v-model="couponInput" class="h-11 min-w-0 flex-1 border border-neutral-300 px-3 text-sm uppercase outline-none focus:border-black" placeholder="SUPER10, KIS15, APP15" /><BaseButton type="submit" size="sm" :disabled="cart.couponLoading">{{ cart.couponLoading ? '...' : 'Uygula' }}</BaseButton></div><p v-if="cart.couponError" class="mt-2 text-xs text-rose-600" role="alert">{{ cart.couponError }}</p><p v-if="cart.couponSuccess" class="mt-2 text-xs text-emerald-700" role="status">{{ cart.couponSuccess }}</p><button v-if="cart.couponCode" type="button" class="mt-2 text-xs underline" @click="cart.clearCoupon">{{ cart.couponCode }} kuponunu kaldır</button></form>
        <dl class="space-y-3 py-5 text-sm"><div class="flex justify-between"><dt>Ara toplam</dt><dd>{{ currency.format(cart.subtotal) }}</dd></div><div v-if="cart.discount" class="flex justify-between text-emerald-700"><dt>İndirim ({{ cart.couponCode }})</dt><dd>-{{ currency.format(cart.discount) }}</dd></div><div class="flex justify-between"><dt>Kargo</dt><dd>{{ cart.shipping ? currency.format(cart.shipping) : 'Ücretsiz' }}</dd></div><div class="flex justify-between border-t border-neutral-200 pt-4 text-base font-black"><dt>Genel Toplam</dt><dd>{{ currency.format(cart.total) }}</dd></div></dl>
        <BaseButton class="w-full" size="lg" @click="router.push('/odeme')">Alışverişi Tamamla</BaseButton><RouterLink to="/trend-modeller" class="mt-4 block text-center text-xs font-bold uppercase underline underline-offset-4">Alışverişe Devam Et</RouterLink>
      </aside>
    </div>
  </div>
</template>