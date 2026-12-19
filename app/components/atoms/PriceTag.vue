<script setup lang="ts">
withDefaults(defineProps<{
  price: number
  originalPrice?: number
  discountRate?: number
}>(), {
  originalPrice: 0,
  discountRate: 0,
})

const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const formatPrice = (value: number): string => currency.format(value)
</script>

<template>
  <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
    <span class="font-bold text-black">{{ formatPrice(price) }}</span>
    <span v-if="originalPrice > price" class="text-sm text-neutral-500 line-through">{{ formatPrice(originalPrice) }}</span>
    <span v-if="originalPrice > price && discountRate" class="text-sm font-bold text-rose-600">%{{ discountRate }} indirim</span>
  </div>
</template>
