<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAuthStore, type StoreOrder } from '../../../stores/authStore'
import { useOrdersStore } from '../../../stores/ordersStore'
import { useFormatters } from '../../../composables/useFormatters'
import BaseAlert from '../../../components/atoms/BaseAlert.vue'
import BaseSpinner from '../../../components/atoms/BaseSpinner.vue'
import EmptyState from '../../../components/atoms/EmptyState.vue'
import BaseButton from '../../../components/atoms/BaseButton.vue'

const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const formatters = useFormatters()
const loading = ref<boolean>(true)
const loadError = ref<string>('')
const orders = computed<StoreOrder[]>((): StoreOrder[] => {
  const savedOrders = ordersStore.orders.length ? ordersStore.orders : authStore.orders
  return savedOrders.filter((order: StoreOrder): boolean => order.userId === authStore.user?.id || !order.userId)
})

onMounted(async (): Promise<void> => {
  const userId = authStore.user?.id
  if (userId) {
    await ordersStore.loadUserOrders(userId)
    loadError.value = ordersStore.error
  }
  loading.value = false
})
</script>

<template>
  <section>
    <header class="flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-5"><div><p class="text-xs font-bold uppercase text-neutral-500">Hesabım</p><h2 class="mt-2 text-2xl font-black uppercase">Siparişlerim</h2></div><NuxtLink to="/siparis-takip"><BaseButton variant="secondary" size="sm">Sipariş Takip</BaseButton></NuxtLink></header>
    <div v-if="loading" class="grid min-h-48 place-items-center"><BaseSpinner label="Siparişler yükleniyor" /></div>
    <BaseAlert v-else-if="loadError" class="mt-5" type="error" title="Siparişler yüklenemedi">{{ loadError }}</BaseAlert>
    <EmptyState v-else-if="!orders.length" class="mt-5" title="Henüz siparişin yok" description="İlk alışverişini keşfetmeye başlayabilirsin."><template #action><NuxtLink to="/">Alışverişe Başla</NuxtLink></template></EmptyState>
    <div v-else class="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
      <article v-for="order in orders" :key="order.id" class="flex flex-wrap items-center justify-between gap-4 py-4">
        <div><p class="text-sm font-bold">{{ order.orderNumber || order.id }}</p><p class="mt-1 text-xs text-neutral-500">{{ formatters.formatDate(order.date) }} · {{ formatters.formatCurrency(order.total) }}</p><p class="mt-1 text-xs text-neutral-600">{{ order.items.length }} ürün · {{ order.status }}</p></div>
        <NuxtLink :to="`/hesabim/siparislerim/${encodeURIComponent(order.id)}`"><BaseButton variant="secondary" size="sm">Detayları Gör</BaseButton></NuxtLink>
      </article>
    </div>
  </section>
</template>