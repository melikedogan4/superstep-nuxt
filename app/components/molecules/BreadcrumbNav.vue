<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import type { BreadcrumbItem } from '~/types'

withDefaults(defineProps<{
  items?: BreadcrumbItem[]
}>(), {
  items: () => [],
})
</script>

<template>
  <nav aria-label="Sayfa yolu" class="flex flex-wrap items-center gap-1 text-xs text-neutral-500">
    <template v-for="(item, index) in items" :key="`${item.label}-${index}`">
      <RouterLink v-if="item.to && index < items.length - 1" :to="item.to" class="hover:text-black">{{ item.label }}</RouterLink>
      <span v-else :aria-current="index === items.length - 1 ? 'page' : undefined" class="text-black">{{ item.label }}</span>
      <ChevronRight v-if="index < items.length - 1" :size="13" aria-hidden="true" />
    </template>
  </nav>
</template>