<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import type { StoreOrder } from '../stores/authStore'
import { useAuthStore } from '../stores/authStore'
import { useOrdersStore } from '../stores/ordersStore'
import { useFormatters } from '../composables/useFormatters'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseSpinner from '../components/atoms/BaseSpinner.vue'

definePageMeta({ layout: 'checkout' })

const route = useRoute()
const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const formatters = useFormatters()
const orderNumber = typeof route.query.order === 'string' ? route.query.order : ''
const order = ref<StoreOrder | null>(null)
const loading = ref<boolean>(true)
const errorMessage = ref<string>('')

onMounted(async (): Promise<void> => {
  if (!orderNumber) {
    errorMessage.value = 'Sipariş numarası bulunamadı.'
    loading.value = false
    return
  }

  order.value = authStore.orders.find((entry: StoreOrder): boolean => entry.orderNumber === orderNumber || entry.id === orderNumber) ?? null
  if (!order.value) order.value = await ordersStore.findOrderByCode(orderNumber)
  if (!order.value) errorMessage.value = 'Sipariş özeti bulunamadı.'
  loading.value = false
})
</script>

<template>
  <div class="mx-auto max-w-2xl py-8 text-center">
    <div v-if="loading" class="grid min-h-48 place-items-center"><BaseSpinner label="Sipariş bilgileri yükleniyor" /></div>
    <BaseAlert v-else-if="errorMessage" type="warning" title="Sipariş bilgisi">{{ errorMessage }} Sipariş numaran: {{ orderNumber || '—' }}</BaseAlert>
    <template v-else-if="order">
      <div class="mx-auto grid size-14 place-items-center rounded-full bg-black text-xl font-bold text-white" aria-hidden="true">✓</div>
      <p class="mt-5 text-xs font-bold uppercase text-neutral-500">Teşekkürler</p>
      <h1 class="mt-2 text-2xl font-black uppercase">Siparişin alındı</h1>
      <p class="mt-3 text-sm text-neutral-600">Sipariş numaran <strong class="text-black">{{ order.orderNumber || order.id }}</strong></p>
      <div class="mt-7 border border-neutral-200 p-5 text-left">
        <h2 class="text-sm font-black uppercase">Sipariş Özeti</h2>
        <p v-for="(item, index) in order.items" :key="index" class="mt-3 flex justify-between gap-3 border-b border-neutral-100 pb-3 text-sm"><span>{{ item.name }} × {{ item.quantity }}</span><span>{{ formatters.formatCurrency((item.price ?? item.unitPrice) ?? 0) }}</span></p>
        <p class="mt-4 flex justify-between text-sm font-black"><span>Toplam</span><span>{{ formatters.formatCurrency(order.total) }}</span></p>
      </div>
      <div class="mt-6 flex flex-wrap justify-center gap-3"><NuxtLink :to="{ path: '/siparis-takip', query: { order: order.orderNumber || order.id } }"><BaseButton variant="secondary">Siparişimi Takip Et</BaseButton></NuxtLink><NuxtLink to="/"><BaseButton>Alışverişe Devam Et</BaseButton></NuxtLink></div>
    </template>
  </div>
</template>