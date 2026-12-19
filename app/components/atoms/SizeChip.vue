<script setup lang="ts">
withDefaults(defineProps<{
  label: string | number
  selected?: boolean
  disabled?: boolean
}>(), {
  selected: false,
  disabled: false,
})

const emit = defineEmits<{
  select: [label: string | number]
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :aria-pressed="selected"
    class="relative grid size-11 place-items-center border text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:text-neutral-400"
    :class="selected ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black disabled:border-neutral-200'"
    @click="emit('select', label)"
  >
    {{ label }}
    <span v-if="disabled" class="absolute h-px w-8 rotate-45 bg-neutral-400" aria-hidden="true"></span>
  </button>
</template>
