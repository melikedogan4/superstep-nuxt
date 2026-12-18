<script setup>
defineProps({
  color: { type: String, required: true },
  label: { type: String, default: '' },
  selected: { type: Boolean, default: false },
})

defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    :aria-label="label || color"
    :aria-pressed="selected"
    class="grid size-8 place-items-center rounded-full"
    @click="$emit('select', color)"
  >
    <span class="size-6 rounded-full border border-black/15" :class="selected ? 'ring-2 ring-black ring-offset-2' : ''" :style="{ backgroundColor: color }"></span>
  </button>
</template>
