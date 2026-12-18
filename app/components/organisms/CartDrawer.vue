<script setup lang="ts">
import { computed } from 'vue'
import { X, Truck } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useProductStore } from '../../stores/productsStore'
import type { StoreCartItem, useCartStore } from '../../stores/cartStore'
import type { useFavoritesStore } from '../../stores/favoritesStore'
import BaseButton from '../atoms/BaseButton.vue'
import EmptyState from '../atoms/EmptyState.vue'
import CartItemRow from '../molecules/CartItemRow.vue'

const props = defineProps<{
  modelValue: boolean
  cart: ReturnType<typeof useCartStore>
  favorites: ReturnType<typeof useFavoritesStore>
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const router = useRouter()
const productStore = useProductStore()
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const progress = computed<number>(() => Math.min(100, (props.cart.subtotal / 2500) * 100))

function navigate(path: string): void {
  emit('update:modelValue', false)
  router.push(path)
}

function moveToFavorites(item: StoreCartItem): void {
  const product = productStore.getProductById(item.productId)
  if (product) props.favorites.addFavorite(product)
  props.cart.removeItem(item.productId, item.size)
}

function updateItemQuantity(item: StoreCartItem, quantity: number): void {
  props.cart.updateQuantity(item.productId, item.size, quantity)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="modelValue" class="fixed inset-0 z-[70] bg-black/45" @click.self="emit('update:modelValue', false)">
        <aside class="ml-auto flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl" role="dialog" aria-modal="true" aria-label="Mini sepet">
          <div class="flex h-[68px] shrink-0 items-center justify-between border-b border-neutral-200 px-5">
            <h2 class="text-sm font-black uppercase tracking-wider">Sepetim <span class="font-medium text-neutral-500">({{ cart.itemCount }})</span></h2>
            <button type="button" class="grid size-10 place-items-center" aria-label="Sepeti kapat" @click="emit('update:modelValue', false)"><X :size="21" /></button>
          </div>
          <div class="border-b border-neutral-200 px-5 py-4">
            <div class="flex items-center gap-2 text-xs"><Truck :size="16" /><span v-if="cart.amountToFreeShipping">Ücretsiz kargo için <strong>{{ currency.format(cart.amountToFreeShipping) }}</strong> daha ekle</span><strong v-else>Ücretsiz kargo kazandın!</strong></div>
            <div class="mt-3 h-1.5 bg-neutral-200"><div class="h-full bg-rose-600 transition-all" :style="{ width: `${progress}%` }"></div></div>
          </div>
          <div class="min-h-0 flex-1 overflow-y-auto px-5">
            <EmptyState v-if="!cart.items.length" title="Sepetin şu an boş" description="Favori ürünlerini keşfet ve alışverişe başla." />
            <CartItemRow v-for="item in cart.items" :key="`${item.productId}-${item.size}`" :item="item" @remove="cart.removeItem(item.productId, item.size)" @update-quantity="updateItemQuantity" @move-to-favorites="moveToFavorites" />
          </div>
          <div v-if="cart.items.length" class="shrink-0 border-t border-neutral-200 px-5 py-5">
            <div class="mb-4 flex justify-between text-sm"><span>Ara toplam</span><strong>{{ currency.format(cart.subtotal) }}</strong></div>
            <div class="grid gap-2"><BaseButton class="w-full" @click="navigate('/sepet')">Sepete Git</BaseButton><BaseButton variant="secondary" class="w-full" @click="navigate('/odeme')">Ödemeye Geç</BaseButton></div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: opacity 200ms ease; }
.drawer-enter-active aside, .drawer-leave-active aside { transition: transform 240ms ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; }
.drawer-enter-from aside, .drawer-leave-to aside { transform: translateX(100%); }
</style>