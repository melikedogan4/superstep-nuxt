<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore, type StoreOrder } from '../../../stores/authStore'
import { useOrdersStore } from '../../../stores/ordersStore'
import { useFormatters } from '../../../composables/useFormatters'
import BaseAlert from '../../../components/atoms/BaseAlert.vue'
import BaseSpinner from '../../../components/atoms/BaseSpinner.vue'
import EmptyState from '../../../components/atoms/EmptyState.vue'
import BaseButton from '../../../components/atoms/BaseButton.vue'

const route = useRoute()
const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const formatters = useFormatters()
const loading = ref<boolean>(true)
const orderId = computed<string>((): string => String(route.params.id))
const order = computed<StoreOrder | null>((): StoreOrder | null => {
  const entries = [...ordersStore.orders, ...authStore.orders]
  return entries.find((entry: StoreOrder): boolean => entry.id === orderId.value || entry.orderNumber === orderId.value) ?? null
})

onMounted(async (): Promise<void> => {
  const userId = authStore.user?.id
  if (userId) await ordersStore.loadUserOrders(userId)
  loading.value = false
})
</script>

<template>
  <section>
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Hesabım / Siparişlerim</p><h2 class="mt-2 text-2xl font-black uppercase">Sipariş Detayı</h2></header>
    <div v-if="loading" class="grid min-h-48 place-items-center"><BaseSpinner label="Sipariş detayı yükleniyor" /></div>
    <EmptyState v-else-if="!order" class="mt-5" title="Sipariş bulunamadı" description="Bu sipariş hesabında bulunmuyor veya artık mevcut değil."><template #action><NuxtLink to="/hesabim/siparislerim">Siparişlerime Dön</NuxtLink></template></EmptyState>
    <template v-else>
      <div class="mt-5 flex flex-wrap items-start justify-between gap-4 border border-neutral-200 p-4"><div><p class="text-xs text-neutral-500">Sipariş numarası</p><p class="mt-1 font-bold">{{ order.orderNumber || order.id }}</p><p class="mt-1 text-xs text-neutral-500">{{ formatters.formatDate(order.date) }}</p></div><span class="bg-neutral-100 px-3 py-2 text-xs font-bold uppercase">{{ order.status }}</span></div>
      <section class="mt-6"><h3 class="text-sm font-black uppercase">Ürünler</h3><div class="mt-3 divide-y divide-neutral-200 border-y border-neutral-200"><article v-for="(item, index) in order.items" :key="index" class="flex justify-between gap-4 py-4"><div><p class="text-sm font-bold">{{ item.brand }} {{ item.name }}</p><p class="mt-1 text-xs text-neutral-500">{{ item.size ? `Beden: ${item.size} · ` : '' }}Adet: {{ item.quantity }}</p></div><span class="shrink-0 text-sm font-semibold">{{ formatters.formatCurrency((item.price ?? item.unitPrice ?? 0) * item.quantity) }}</span></article></div></section>
      <section v-if="order.address" class="mt-6 border border-neutral-200 p-4"><h3 class="text-sm font-black uppercase">Teslimat Adresi</h3><p class="mt-2 text-sm font-semibold">{{ order.address.fullName }}</p><p class="mt-1 text-sm leading-6 text-neutral-600">{{ order.address.phone }}<br />{{ order.address.city }} / {{ order.address.district }}<br />{{ order.address.address || order.address.addressLine }}</p></section>
      <div class="mt-6 flex justify-between border-t border-neutral-200 pt-4 text-base font-black"><span>Toplam</span><span>{{ formatters.formatCurrency(order.total) }}</span></div>
      <div class="mt-6"><NuxtLink to="/hesabim/siparislerim"><BaseButton variant="secondary">Siparişlerime Dön</BaseButton></NuxtLink></div>
    </template>
  </section>
</template>