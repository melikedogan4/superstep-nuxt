<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-xs',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-13 px-7 text-sm',
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-black text-white hover:bg-neutral-800',
  secondary: 'border border-black bg-white text-black hover:bg-neutral-100',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
  ghost: 'text-black hover:bg-neutral-100',
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center font-bold uppercase tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-45"
    :class="[
      sizeClasses[size],
      variantClasses[variant],
    ]"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>
