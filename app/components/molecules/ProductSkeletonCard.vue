<script setup lang="ts">
import BaseSkeleton from '../atoms/BaseSkeleton.vue'
</script>

<template>
  <div class="min-w-0" aria-label="Ürün yükleniyor" role="status">
    <BaseSkeleton height="aspect-[4/5]" rounded="rounded-none" />
    <div class="grid gap-2 pt-3">
      <BaseSkeleton width="w-1/3" height="h-3" rounded="rounded-none" />
      <BaseSkeleton width="w-4/5" height="h-4" rounded="rounded-none" />
      <BaseSkeleton width="w-1/2" height="h-4" rounded="rounded-none" />
    </div>
    <span class="sr-only">Ürün bilgileri yükleniyor</span>
  </div>
</template>