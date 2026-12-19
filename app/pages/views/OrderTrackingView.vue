<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore, type StoreOrder, type StoreOrderItem } from '../../stores/authStore'
import BaseInput from '../../components/atoms/BaseInput.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import { Check, Package, Truck } from 'lucide-vue-next'

type TrackingOrder = Omit<StoreOrder, 'items'> & {
  items: Array<StoreOrderItem | string>
  delivery?: string
}

const auth = useAuthStore()
const orderNumber = ref<string>('')
const email = ref<string>('')
const order = ref<TrackingOrder | null>(null)
const searched = ref<boolean>(false)
const stages: string[] = ['Sipariş Alındı', 'Hazırlanıyor', 'Kargoya Verildi', 'Teslim Edildi']
const examples = computed<StoreOrder[]>((): StoreOrder[] => auth.orders.slice(0, 3))
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })

function searchOrder(): void {
  searched.value = true
  const normalizedNumber = orderNumber.value.trim().toLocaleUpperCase('tr-TR')
  const normalizedEmail = email.value.trim().toLocaleLowerCase('tr-TR')
  order.value = auth.orders.find((entry: StoreOrder): boolean => entry.id.toLocaleUpperCase('tr-TR') === normalizedNumber && entry.email?.toLocaleLowerCase('tr-TR') === normalizedEmail) || null
}

function useExample(entry: StoreOrder): void {
  orderNumber.value = entry.id
  email.value = entry.email || auth.user?.email || 'demo@superstep.com.tr'
  searchOrder()
}

function stageIndex(entry: StoreOrder): number {
  if (Number.isInteger(entry.stage)) return entry.stage
  const status = entry.status?.toLocaleLowerCase('tr-TR') || ''
  if (status.includes('teslim')) return 3
  if (status.includes('kargo')) return 2
  if (status.includes('hazır')) return 1
  return 0
}
</script>

<template>
  <div class="mx-auto max-w-[1000px] px-5 py-8 sm:px-8 sm:py-12"><header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Yardım & Destek</p><h1 class="mt-2 text-3xl font-black uppercase">Sipariş Takip</h1><p class="mt-2 text-sm text-neutral-600">Sipariş numaranı ve sipariş sırasında kullandığın e-posta adresini gir.</p></header>
    <form class="mt-6 grid gap-4 border border-neutral-200 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end" @submit.prevent="searchOrder"><BaseInput v-model="orderNumber" label="Sipariş Numarası" placeholder="SS-2026XXXX" /><BaseInput v-model="email" label="E-posta" type="email" placeholder="ornek@email.com" /><BaseButton type="submit">Sorgula</BaseButton></form>
    <div v-if="examples.length" class="mt-4"><p class="text-xs font-bold uppercase text-neutral-500">Örnek siparişler</p><div class="mt-2 flex flex-wrap gap-2"><button v-for="entry in examples" :key="entry.id" type="button" class="border border-neutral-300 px-3 py-2 text-xs hover:border-black" @click="useExample(entry)">{{ entry.id }}</button></div></div>
    <div v-if="order" class="mt-7 border border-neutral-200 p-5 sm:p-7"><div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold uppercase text-neutral-500">Sipariş</p><h2 class="mt-1 text-lg font-black">{{ order.id }}</h2></div><span class="bg-neutral-100 px-3 py-2 text-xs font-bold uppercase">{{ order.status }}</span></div><div class="relative mt-8 grid grid-cols-4 gap-1"><div class="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 bg-neutral-200"><div class="h-full bg-black transition-all" :style="{ width: `${stageIndex(order) / 3 * 100}%` }"></div></div><div v-for="(stage, index) in stages" :key="stage" class="relative z-10 flex flex-col items-center gap-2 text-center"><span class="grid size-8 place-items-center rounded-full border" :class="index <= stageIndex(order) ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-neutral-400'"><Check v-if="index <= stageIndex(order)" :size="15" /><Package v-else-if="index === 0" :size="15" /><Truck v-else :size="15" /></span><span class="max-w-[72px] text-[10px] font-semibold sm:max-w-none sm:text-xs">{{ stage }}</span></div></div><div class="mt-8 border-t border-neutral-200 pt-4"><div class="flex justify-between text-sm"><span>Sipariş Toplamı</span><strong>{{ currency.format(order.total) }}</strong></div><p class="mt-3 text-xs text-neutral-600">{{ order.delivery || 'Standart Kargo' }} · {{ order.items?.length || 0 }} ürün</p><p v-for="(item, index) in order.items" :key="index" class="mt-2 text-sm">{{ typeof item === 'string' ? item : `${item.brand || ''} ${item.name} × ${item.quantity}` }}</p></div></div>
    <p v-else-if="searched" class="mt-6 border border-neutral-200 p-5 text-sm text-neutral-600" role="status">Bu sipariş numarası ve e-posta ile eşleşen bir sipariş bulamadık. Bilgilerini kontrol et.</p>
  </div>
</template>