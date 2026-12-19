<script setup lang="ts">
withDefaults(defineProps<{
  width?: string
  height?: string
  rounded?: string
}>(), {
  width: 'w-full',
  height: 'h-4',
  rounded: 'rounded',
})
</script>

<template>
  <div class="animate-pulse bg-neutral-200" :class="[width, height, rounded]" aria-hidden="true">
    <slot />
  </div>
</template>