<script setup>
import { computed } from 'vue'

defineProps({
  rating: { type: Number, required: true, validator: (value) => value >= 0 && value <= 5 },
  count: { type: Number, default: 0 },
})

const stars = computed(() => [1, 2, 3, 4, 5])
</script>

<template>
  <span class="inline-flex items-center gap-1.5" :aria-label="`${rating} üzerinden 5 yıldız`">
    <span class="flex text-base leading-none" aria-hidden="true">
      <span v-for="star in stars" :key="star" :class="star <= Math.round(rating) ? 'text-amber-500' : 'text-neutral-300'">★</span>
    </span>
    <span class="text-xs text-neutral-500">{{ rating.toFixed(1) }}<template v-if="count"> ({{ count }})</template></span>
  </span>
</template>
