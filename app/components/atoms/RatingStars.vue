<script setup lang="ts">
import { computed } from 'vue'

withDefaults(defineProps<{
  rating: number
  count?: number
}>(), {
  count: 0,
})

const stars = computed<number[]>(() => [1, 2, 3, 4, 5])
</script>

<template>
  <span class="inline-flex items-center gap-1.5" :aria-label="`${rating} üzerinden 5 yıldız`">
    <span class="flex text-base leading-none" aria-hidden="true">
      <span v-for="star in stars" :key="star" :class="star <= Math.round(rating) ? 'text-amber-500' : 'text-neutral-300'">★</span>
    </span>
    <span class="text-xs text-neutral-500">{{ rating.toFixed(1) }}<template v-if="count"> ({{ count }})</template></span>
  </span>
</template>
