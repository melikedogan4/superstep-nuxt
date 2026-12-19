<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Check, Package, Truck } from 'lucide-vue-next'
import type { StoreOrder } from '../stores/authStore'
import { useAuthStore } from '../stores/authStore'
import { useOrdersStore } from '../stores/ordersStore'
import { useFormValidation } from '../composables/useFormValidation'
import { useFormatters } from '../composables/useFormatters'
import { useToast } from '../composables/useToast'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import BaseSpinner from '../components/atoms/BaseSpinner.vue'

const route = useRoute()
const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const validation = useFormValidation()
const formatters = useFormatters()
const toast = useToast()
const orderNumber = ref<string>(typeof route.query.order === 'string' ? route.query.order : '')
const order = ref<StoreOrder | null>(null)
const searched = ref<boolean>(false)
const loading = ref<boolean>(false)
const errorMessage = ref<string>('')
const inputError = ref<string>('')
const stages: string[] = ['Sipariş Alındı', 'Hazırlanıyor', 'Kargoya Verildi', 'Teslim Edildi']

function stageIndex(entry: StoreOrder): number {
  if (Number.isInteger(entry.stage)) return Math.max(0, Math.min(3, entry.stage))
  const status = entry.status.toLocaleLowerCase('tr-TR')
  if (status.includes('teslim')) return 3
  if (status.includes('kargo')) return 2
  if (status.includes('hazır')) return 1
  return 0
}

async function searchOrder(): Promise<void> {
  const result = validation.required(orderNumber.value, 'Sipariş numarası')
  inputError.value = result.valid ? '' : result.message
  if (!result.valid) return

  loading.value = true
  searched.value = true
  errorMessage.value = ''
  const cleanCode = orderNumber.value.trim()
  try {
    order.value = authStore.orders.find((entry: StoreOrder): boolean => entry.orderNumber === cleanCode || entry.id === cleanCode || entry.trackingCode === cleanCode) ?? null
    if (!order.value) order.value = await ordersStore.findOrderByCode(cleanCode)
    if (order.value) toast.success('Sipariş bilgisi bulundu.')
    else errorMessage.value = 'Bu numarayla eşleşen bir sipariş bulamadık.'
  } catch {
    errorMessage.value = 'Sipariş bilgisi alınamadı. Lütfen tekrar dene.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1000px] px-5 py-8 sm:px-8 sm:py-12">
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Yardım & Destek</p><h1 class="mt-2 text-3xl font-black uppercase">Sipariş Takip</h1><p class="mt-2 text-sm text-neutral-600">Sipariş numaranı veya takip numaranı gir.</p></header>
    <form class="mt-6 flex flex-col gap-3 border border-neutral-200 p-5 sm:flex-row sm:items-end" @submit.prevent="searchOrder">
      <BaseInput v-model="orderNumber" class="flex-1" label="Sipariş / Takip Numarası" placeholder="SS-... veya TRK-..." :error="inputError" />
      <BaseButton type="submit" :disabled="loading">{{ loading ? 'Sorgulanıyor...' : 'Sorgula' }}</BaseButton>
    </form>
    <div v-if="loading" class="grid min-h-40 place-items-center"><BaseSpinner label="Sipariş sorgulanıyor" /></div>
    <BaseAlert v-else-if="errorMessage" class="mt-6" type="warning" title="Sipariş bulunamadı">{{ errorMessage }}</BaseAlert>
    <section v-else-if="searched && order" class="mt-7 border border-neutral-200 p-5 sm:p-7">
      <div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold uppercase text-neutral-500">Sipariş</p><h2 class="mt-1 text-lg font-black">{{ order.orderNumber || order.id }}</h2></div><span class="bg-neutral-100 px-3 py-2 text-xs font-bold uppercase">{{ order.status }}</span></div>
      <div class="relative mt-8 grid grid-cols-4 gap-1">
        <div class="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 bg-neutral-200"><div class="h-full bg-black transition-all" :style="{ width: `${stageIndex(order) / 3 * 100}%` }"></div></div>
        <div v-for="(stage, index) in stages" :key="stage" class="relative z-10 flex flex-col items-center gap-2 text-center"><span class="grid size-8 place-items-center rounded-full border" :class="index <= stageIndex(order) ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-neutral-400'"><Check v-if="index <= stageIndex(order)" :size="15" /><Package v-else-if="index === 0" :size="15" /><Truck v-else :size="15" /></span><span class="max-w-[72px] text-[10px] font-semibold sm:max-w-none sm:text-xs">{{ stage }}</span></div>
      </div>
      <div class="mt-8 border-t border-neutral-200 pt-4"><div class="flex justify-between text-sm"><span>Sipariş Toplamı</span><strong>{{ formatters.formatCurrency(order.total) }}</strong></div><p v-if="order.trackingCode" class="mt-3 text-xs text-neutral-600">Takip numarası: {{ order.trackingCode }}</p><p v-for="(item, index) in order.items" :key="index" class="mt-2 text-sm">{{ item.brand || '' }} {{ item.name }} × {{ item.quantity }}</p></div>
    </section>
  </div>
</template>