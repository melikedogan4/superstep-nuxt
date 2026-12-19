<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StoreLocation } from '~/types'
import { applyPageSeo } from '../composables/useSeo'
import { useStoresStore } from '../stores/storesStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import BaseSelect from '../components/atoms/BaseSelect.vue'
import BaseSpinner from '../components/atoms/BaseSpinner.vue'
import EmptyState from '../components/atoms/EmptyState.vue'

const storesStore = useStoresStore()
const searchText = ref<string>('')
const selectedCity = ref<string>('')
const selectedConcept = ref<string>('')

const { error } = await useAsyncData<StoreLocation[]>('stores-page', async (): Promise<StoreLocation[]> => storesStore.loadStores())

const cityOptions = computed((): Array<{ label: string; value: string }> => [
  { label: 'Tüm şehirler', value: '' },
  ...storesStore.cities.map((city: string): { label: string; value: string } => ({ label: city, value: city })),
])
const conceptOptions: Array<{ label: string; value: string }> = [
  { label: 'Tüm mağazalar', value: '' },
  { label: 'SuperStep', value: 'SuperStep' },
  { label: 'House of SuperStep', value: 'House of SuperStep' },
  { label: 'SuperKids', value: 'SuperKids' },
]
const filteredStores = computed<StoreLocation[]>((): StoreLocation[] => {
  const query = searchText.value.trim().toLocaleLowerCase('tr-TR')
  return storesStore.stores.filter((store: StoreLocation): boolean => {
    const matchesCity = !selectedCity.value || store.city === selectedCity.value
    const matchesConcept = !selectedConcept.value || store.concept === selectedConcept.value
    const searchable = `${store.name} ${store.city} ${store.district} ${store.address}`.toLocaleLowerCase('tr-TR')
    return matchesCity && matchesConcept && (!query || searchable.includes(query))
  })
})

applyPageSeo({
  title: 'Mağazalarımız | SuperStep',
  description: 'SuperStep, House of SuperStep ve SuperKids mağazalarını şehir ve konsepte göre bul.',
  ogTitle: 'Mağazalarımız | SuperStep',
  ogDescription: 'Sana en yakın SuperStep mağazasını bul.',
})
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep mağaza ağı</p><h1 class="mt-2 text-3xl font-black uppercase">Mağazalarımız</h1><p class="mt-3 text-sm text-neutral-600">Şehir, mağaza konsepti veya adres ile arama yap.</p></header>
    <div class="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px_220px]">
      <input v-model="searchText" type="search" placeholder="Mağaza, ilçe veya adres ara" aria-label="Mağaza ara" class="h-11 border border-neutral-300 px-3 text-sm outline-none focus:border-black" />
      <BaseSelect v-model="selectedCity" :options="cityOptions" label="Şehir" placeholder="Tüm şehirler" />
      <BaseSelect v-model="selectedConcept" :options="conceptOptions" label="Konsept" placeholder="Tüm mağazalar" />
    </div>
    <div v-if="storesStore.loading" class="grid min-h-48 place-items-center"><BaseSpinner label="Mağazalar yükleniyor" /></div>
    <BaseAlert v-else-if="error || storesStore.error" class="mt-7" type="error" title="Mağazalar yüklenemedi">{{ storesStore.error || error?.message || 'Mağaza bilgileri alınamadı.' }}</BaseAlert>
    <EmptyState v-else-if="!filteredStores.length" class="mt-7" title="Mağaza bulunamadı" description="Arama veya filtrelerini değiştirerek tekrar dene." />
    <div v-else class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="store in filteredStores" :key="store.id" class="border border-neutral-200 p-5">
        <p class="text-[10px] font-bold uppercase text-neutral-500">{{ store.concept }}</p>
        <h2 class="mt-2 text-lg font-black uppercase">{{ store.name }}</h2>
        <p class="mt-2 text-sm text-neutral-700">{{ store.district }}, {{ store.city }}</p>
        <p class="mt-2 text-sm leading-6 text-neutral-600">{{ store.address }}</p>
        <p class="mt-3 text-xs text-neutral-500">{{ store.hours }}</p>
        <a :href="`tel:${store.phone.replace(/\s/g, '')}`" class="mt-4 inline-block text-xs font-bold underline underline-offset-4">{{ store.phone }}</a>
      </article>
    </div>
  </div>
</template>