<script setup lang="ts">
import BaseTag from '../atoms/BaseTag.vue'
import RatingStars from '../atoms/RatingStars.vue'

defineProps<{
  username: string
  date: string
  verified: boolean
  text: string
  rating: number
}>()
</script>

<template>
  <article class="border-b border-neutral-200 py-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 class="text-sm font-bold">{{ username }}</h3>
        <BaseTag v-if="verified" text="Doğrulanmış Alıcı" variant="success" />
      </div>
      <time class="text-xs text-neutral-500">{{ date }}</time>
    </div>
    <RatingStars :rating="rating" class="mt-2" />
    <p class="mt-3 whitespace-pre-line text-sm leading-6 text-neutral-800">{{ text }}</p>
  </article>
</template>