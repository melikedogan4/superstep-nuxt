<script setup lang="ts">
import type { ProductSize } from '~/types'
import SizeChip from '../atoms/SizeChip.vue'

withDefaults(defineProps<{
  modelValue?: ProductSize['size'] | null
  sizes?: ProductSize[]
}>(), {
  modelValue: null,
  sizes: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [size: ProductSize['size']]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <SizeChip v-for="entry in sizes" :key="entry.size" :label="entry.size" :selected="modelValue === entry.size" :disabled="entry.stock <= 0" @select="emit('update:modelValue', $event)" />
  </div>
</template>