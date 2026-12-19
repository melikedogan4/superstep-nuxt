<script setup lang="ts">
withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
  label?: string
}>(), {
  size: 'md',
  label: 'Yükleniyor',
})

const sizeClasses = {
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-10 border-[3px]',
} as const
</script>

<template>
  <span class="inline-flex items-center" role="status">
    <span class="animate-spin rounded-full border-neutral-300 border-t-black" :class="sizeClasses[size]" aria-hidden="true" />
    <span class="sr-only">{{ label }}</span>
  </span>
</template>