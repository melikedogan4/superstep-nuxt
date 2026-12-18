<script setup>
import { Heart, Trash2 } from 'lucide-vue-next'
import QuantityStepper from './QuantityStepper.vue'

defineProps({
  item: { type: Object, required: true },
})

defineEmits(['update-quantity', 'remove', 'move-to-favorites'])
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"%3E%3Crect width="640" height="480" fill="%23f5f5f5"/%3E%3Cpath d="M150 290h340l-40 65H190z" fill="%23111"/%3E%3C/svg%3E'
</script>

<template>
  <article class="flex gap-3 border-b border-neutral-200 py-4">
    <img :src="item.image?.url || item.image" :alt="`${item.brand} ${item.name}`" class="size-24 shrink-0 bg-neutral-100 object-cover" @error="$event.target.src = item.image?.fallback || fallbackImage" />
    <div class="min-w-0 flex-1">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0"><p class="text-xs font-bold uppercase tracking-wider">{{ item.brand }}</p><p class="mt-1 line-clamp-2 text-sm">{{ item.name }}</p></div>
        <button type="button" class="grid size-8 shrink-0 place-items-center text-neutral-500 hover:text-rose-600" aria-label="Ürünü sepetten sil" @click="$emit('remove', item)"><Trash2 :size="17" /></button>
      </div>
      <p class="mt-1 text-xs text-neutral-500">Numara: {{ item.size }}</p>
      <div class="mt-3 flex items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-3"><QuantityStepper :model-value="item.quantity" @update:model-value="$emit('update-quantity', item, $event)" /><button type="button" class="inline-flex items-center gap-1 text-[10px] font-bold uppercase underline underline-offset-2" @click="$emit('move-to-favorites', item)"><Heart :size="13" /> Favorilere Taşı</button></div>
        <span class="shrink-0 text-sm font-bold">{{ currency.format(item.price * item.quantity) }}</span>
      </div>
    </div>
  </article>
</template>