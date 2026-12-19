<script setup lang="ts">
withDefaults(defineProps<{
  ariaLabel: string
  variant?: 'ghost' | 'outline' | 'solid'
  size?: 'sm' | 'md'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'ghost',
  size: 'md',
  disabled: false,
  type: 'button',
})

const variantClasses = {
  ghost: 'text-black hover:bg-neutral-100',
  outline: 'border border-neutral-300 text-black hover:border-black',
  solid: 'bg-black text-white hover:bg-neutral-800',
} as const

const sizeClasses = {
  sm: 'size-8',
  md: 'size-10',
} as const
</script>

<template>
  <button
    :type="type"
    :aria-label="ariaLabel"
    :disabled="disabled"
    class="inline-grid shrink-0 place-items-center transition-colors disabled:cursor-not-allowed disabled:opacity-40"
    :class="[variantClasses[variant], sizeClasses[size]]"
  >
    <slot />
  </button>
</template>