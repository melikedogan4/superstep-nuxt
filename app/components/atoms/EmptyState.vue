<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
}>(), {
  title: 'Henüz içerik yok',
  description: '',
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <section class="flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
    <div class="mb-5 grid size-14 place-items-center border border-neutral-300 text-xl text-neutral-500" aria-hidden="true">—</div>
    <h2 class="text-lg font-bold uppercase tracking-wider text-black">{{ title }}</h2>
    <p v-if="description" class="mt-2 max-w-md text-sm leading-6 text-neutral-600">{{ description }}</p>
    <button v-if="$slots.action" type="button" class="mt-5 text-sm font-bold underline underline-offset-4" @click="emit('action')">
      <slot name="action" />
    </button>
  </section>
</template>
