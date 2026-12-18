<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { MapPin, Phone, Clock3 } from 'lucide-vue-next'
import { useStoresStore } from '../../stores/storesStore'
import type { StoreLocation } from '~/types'

const storesStore = useStoresStore()
const { stores } = storeToRefs(storesStore)

await useAsyncData('stores', () => storesStore.loadStores())

const city = ref('Tümü')
const concept = ref('Tümü')
const search = ref('')

const cities = computed<string[]>(() => ['Tümü', ...new Set(stores.value.map((store) => store.city))])
const concepts = ['Tümü', 'SuperStep', 'House of SuperStep', 'SuperKids']

const visibleStores = computed<StoreLocation[]>(() =>
  stores.value.filter(
    (store) =>
      (city.value === 'Tümü' || store.city === city.value) &&
      (concept.value === 'Tümü' || store.concept === concept.value) &&
      `${store.name} ${store.city} ${store.district} ${store.address}`
        .toLocaleLowerCase('tr-TR')
        .includes(search.value.trim().toLocaleLowerCase('tr-TR'))
  )
)
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12"><header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep / Mağazalar</p><h1 class="mt-2 text-3xl font-black uppercase">Mağazalarımız</h1></header>
    <div class="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_1.5fr]"><label class="grid gap-2 text-xs font-bold uppercase">Şehir<select v-model="city" class="h-12 border border-neutral-300 bg-white px-3 text-sm font-normal normal-case"><option v-for="value in cities" :key="value">{{ value }}</option></select></label><label class="grid gap-2 text-xs font-bold uppercase">Konsept<select v-model="concept" class="h-12 border border-neutral-300 bg-white px-3 text-sm font-normal normal-case"><option v-for="value in concepts" :key="value">{{ value }}</option></select></label><label class="grid gap-2 text-xs font-bold uppercase">Mağaza Ara<input v-model="search" type="search" placeholder="Mağaza, şehir veya adres" class="h-12 border border-neutral-300 px-3 text-sm font-normal normal-case outline-none focus:border-black" /></label></div>
    <p class="mt-5 text-xs text-neutral-500">{{ visibleStores.length }} mağaza listeleniyor</p><div v-if="visibleStores.length" class="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3"><article v-for="store in visibleStores" :key="store.id" class="border border-neutral-200 p-5"><div class="flex items-start justify-between gap-3"><div><span class="inline-block bg-black px-2 py-1 text-[10px] font-bold uppercase text-white">{{ store.concept }}</span><h2 class="mt-3 text-lg font-black uppercase">{{ store.name }}</h2></div><MapPin :size="19" /></div><p class="mt-3 text-sm text-neutral-600">{{ store.district }}, {{ store.city }}<br />{{ store.address }}</p><p class="mt-4 flex items-center gap-2 text-xs text-neutral-600"><Clock3 :size="15" />{{ store.hours }}</p><a :href="`tel:${store.phone.replaceAll(' ', '')}`" class="mt-2 flex items-center gap-2 text-xs text-neutral-600"><Phone :size="15" />{{ store.phone }}</a><a :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name} ${store.address}`)}`" target="_blank" rel="noreferrer" class="mt-5 inline-block text-xs font-bold uppercase underline underline-offset-4">Yol Tarifi</a></article></div><p v-else class="py-16 text-center text-sm text-neutral-500">Filtrelerine uygun mağaza bulunamadı.</p>
  </div>
</template>