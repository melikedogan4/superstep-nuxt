<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import BaseIconButton from '../atoms/BaseIconButton.vue'

const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  'update:currentPage': [page: number]
}>()

const visiblePages = computed<number[]>(() => {
  const total = Math.max(0, Math.floor(props.totalPages))
  if (total === 0) return []

  const windowSize = Math.min(total, 5)
  const start = Math.max(1, Math.min(props.currentPage - 2, total - windowSize + 1))
  return Array.from({ length: windowSize }, (_, index) => start + index)
})

function selectPage(page: number): void {
  if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
    emit('update:currentPage', page)
  }
}
</script>

<template>
  <nav v-if="totalPages > 0" class="flex items-center justify-center gap-1" aria-label="Sayfalandırma">
    <BaseIconButton aria-label="Önceki sayfa" :disabled="currentPage <= 1" @click="selectPage(currentPage - 1)">
      <ChevronLeft :size="18" aria-hidden="true" />
    </BaseIconButton>
    <button
      v-for="page in visiblePages"
      :key="page"
      type="button"
      class="grid size-10 place-items-center text-sm"
      :class="page === currentPage ? 'bg-black font-bold text-white' : 'text-black hover:bg-neutral-100'"
      :aria-current="page === currentPage ? 'page' : undefined"
      :aria-label="`Sayfa ${page}`"
      @click="selectPage(page)"
    >
      {{ page }}
    </button>
    <BaseIconButton aria-label="Sonraki sayfa" :disabled="currentPage >= totalPages" @click="selectPage(currentPage + 1)">
      <ChevronRight :size="18" aria-hidden="true" />
    </BaseIconButton>
  </nav>
</template>