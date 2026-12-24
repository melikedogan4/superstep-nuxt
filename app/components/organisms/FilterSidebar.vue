<script setup lang="ts">
import { computed, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { useProductStore } from '../../stores/productsStore'
import type { FilterKey, PriceRange } from '../../stores/filterStore'
import type { ProductColor } from '~/types'
import FilterAccordion from '../molecules/FilterAccordion.vue'

interface FilterSidebarState {
  genders: string[]
  categories: string[]
  brands: string[]
  sizes: Array<string | number>
  colors: string[]
  priceRange: PriceRange
}

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    drawerOnly?: boolean
    state: FilterSidebarState
  }>(),
  { modelValue: false, drawerOnly: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  clear: []
  change: [key: FilterKey, values: Array<string | number>]
}>()

const productStore = useProductStore()

const brands = computed<string[]>(() =>
  [...new Set(productStore.products.map((product) => product.brand))].sort((a, b) =>
    a.localeCompare(b, 'tr')
  )
)

const categories = computed<string[]>(() =>
  [...new Set(productStore.products.map((product) => product.category))].sort((a, b) =>
    a.localeCompare(b, 'tr')
  )
)

const sizes = computed<Array<string | number>>(() =>
  [...new Set(productStore.products.flatMap((product) => product.sizes.map((entry) => entry.size)))].sort(
    (a, b) => String(a).localeCompare(String(b), 'tr', { numeric: true })
  )
)

const colors = computed<ProductColor[]>(() => [
  ...new Map(
    productStore.products.flatMap((product) => product.colors).map((color) => [color.name, color])
  ).values(),
])

const mobileOpen = ref(false)
const drawerVisible = computed<boolean>({
  get: () => (props.drawerOnly ? props.modelValue : mobileOpen.value),
  set: (value: boolean) => {
    if (props.drawerOnly) emit('update:modelValue', value)
    else mobileOpen.value = value
  },
})

function toggle(key: FilterKey, value: string | number): void {
  const selected = props.state[key] as Array<string | number>
  const exists = selected.some((item) => String(item) === String(value))
  const next = exists
    ? selected.filter((item) => String(item) !== String(value))
    : [...selected, value]
  emit('change', key, next)
}

function clear(): void {
  emit('clear')
}
</script>

<template>
  <button
    v-if="!drawerOnly"
    type="button"
    class="mb-4 inline-flex min-h-10 items-center gap-2 border border-black px-4 text-xs font-bold uppercase lg:hidden"
    @click="mobileOpen = true"
  >
    Filtrele
  </button>
  <aside v-if="!drawerOnly" class="hidden w-full shrink-0 lg:block lg:w-60" aria-label="Ürün filtreleri">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-sm font-black uppercase">Filtreler</h2>
      <button type="button" class="text-xs underline" @click="clear">Filtreleri Temizle</button>
    </div>
    <FilterAccordion title="Cinsiyet" :initially-open="true"><label v-for="value in ['Kadın', 'Erkek', 'Çocuk', 'Unisex']" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.genders.includes(value)" @change="toggle('genders', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Kategori"><label v-for="value in categories" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.categories.includes(value)" @change="toggle('categories', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Marka"><label v-for="value in brands" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.brands.includes(value)" @change="toggle('brands', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Numara"><div class="grid grid-cols-4 gap-2"><button v-for="value in sizes" :key="String(value)" type="button" class="min-h-9 border text-xs" :class="state.sizes.some((s) => String(s) === String(value)) ? 'border-black bg-black text-white' : 'border-neutral-300'" @click="toggle('sizes', value)">{{ value }}</button></div></FilterAccordion>
    <FilterAccordion title="Renk"><label v-for="value in colors" :key="value.name" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.colors.includes(value.name)" @change="toggle('colors', value.name)" /><span class="size-4 rounded-full border border-neutral-300" :style="{ backgroundColor: value.hex }"></span>{{ value.name }}</label></FilterAccordion>
    <FilterAccordion title="Fiyat Aralığı"><div class="flex items-center gap-2"><input v-model.number="state.priceRange.min" type="number" min="0" aria-label="En düşük fiyat" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /><span>-</span><input v-model.number="state.priceRange.max" type="number" min="0" aria-label="En yüksek fiyat" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /></div></FilterAccordion>
  </aside>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="drawerVisible"
        class="fixed inset-0 z-[80] bg-black/45"
        :class="drawerOnly ? '' : 'lg:hidden'"
        @click.self="drawerVisible = false"
      >
        <aside class="h-full w-[min(88vw,380px)] overflow-y-auto bg-white p-6 shadow-2xl" role="dialog" aria-modal="true" aria-label="Ürün filtreleri">
          <div class="mb-5 flex items-center justify-between border-b border-neutral-200 pb-3">
            <h2 class="text-sm font-black uppercase tracking-wide">Filtrele</h2>
            <button type="button" class="grid size-9 cursor-pointer place-items-center hover:bg-neutral-100" aria-label="Filtreleri kapat" @click="drawerVisible = false"><X :size="20" /></button>
          </div>
          <FilterAccordion title="Cinsiyet" :initially-open="true"><label v-for="value in ['Kadın', 'Erkek', 'Çocuk', 'Unisex']" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.genders.includes(value)" @change="toggle('genders', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Kategori"><label v-for="value in categories" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.categories.includes(value)" @change="toggle('categories', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Marka"><label v-for="value in brands" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.brands.includes(value)" @change="toggle('brands', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Numara"><div class="grid grid-cols-5 gap-2"><button v-for="value in sizes" :key="String(value)" type="button" class="min-h-9 border text-xs" :class="state.sizes.some((s) => String(s) === String(value)) ? 'border-black bg-black text-white' : 'border-neutral-300'" @click="toggle('sizes', value)">{{ value }}</button></div></FilterAccordion>
          <FilterAccordion title="Renk"><label v-for="value in colors" :key="value.name" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.colors.includes(value.name)" @change="toggle('colors', value.name)" /><span class="size-4 rounded-full border border-neutral-300" :style="{ backgroundColor: value.hex }"></span>{{ value.name }}</label></FilterAccordion>
          <FilterAccordion title="Fiyat Aralığı"><div class="flex items-center gap-2"><input v-model.number="state.priceRange.min" type="number" min="0" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /><span>-</span><input v-model.number="state.priceRange.max" type="number" min="0" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /></div></FilterAccordion>
          <button type="button" class="mt-6 w-full cursor-pointer bg-black py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800" @click="drawerVisible = false">Ürünleri Göster</button>
          <button type="button" class="mt-3 w-full cursor-pointer py-2.5 text-xs font-bold uppercase underline" @click="clear">Filtreleri Temizle</button>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: opacity 180ms ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; }
</style>
