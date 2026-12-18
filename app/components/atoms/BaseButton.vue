<script setup>
defineProps({
  variant: { type: String, default: 'primary', validator: (value) => ['primary', 'secondary', 'danger', 'ghost'].includes(value) },
  size: { type: String, default: 'md', validator: (value) => ['sm', 'md', 'lg'].includes(value) },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

defineEmits(['click'])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center font-bold uppercase tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-45"
    :class="[
      { sm: 'min-h-9 px-3 text-xs', md: 'min-h-11 px-5 text-sm', lg: 'min-h-13 px-7 text-sm' }[size],
      { primary: 'bg-black text-white hover:bg-neutral-800', secondary: 'border border-black bg-white text-black hover:bg-neutral-100', danger: 'bg-rose-600 text-white hover:bg-rose-700', ghost: 'text-black hover:bg-neutral-100' }[variant],
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>
