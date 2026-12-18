<script setup>
import SizeChip from '../atoms/SizeChip.vue'

defineProps({
  modelValue: { type: [String, Number], default: null },
  sizes: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <SizeChip v-for="entry in sizes" :key="entry.size" :label="entry.size" :selected="modelValue === entry.size" :disabled="entry.stock <= 0" @select="emit('update:modelValue', $event)" />
  </div>
</template>