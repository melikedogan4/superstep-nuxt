<script setup lang="ts">
defineProps<{
  text?: string
}>()
</script>

<template>
  <div class="flex items-center gap-3 text-neutral-400" role="separator">
    <span class="h-px flex-1 bg-neutral-200" />
    <span v-if="text" class="shrink-0 text-xs">{{ text }}</span>
    <span class="h-px flex-1 bg-neutral-200" />
  </div>
</template>