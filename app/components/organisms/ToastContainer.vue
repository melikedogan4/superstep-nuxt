<script setup lang="ts">
import { useUiStore } from '../../stores/uiStore'
import ToastItem from '../molecules/ToastItem.vue'

const uiStore = useUiStore()

function dismissToast(id: string): void {
  uiStore.dismissToast(id)
}
</script>

<template>
  <div class="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2 sm:bottom-6 sm:right-6" role="region" aria-label="Bildirimler" aria-live="polite" aria-relevant="additions removals">
    <ToastItem
      v-for="toast in uiStore.toasts"
      :key="toast.id"
      class="pointer-events-auto shadow-lg"
      :toast="toast"
      @dismiss="dismissToast"
    />
  </div>
</template>