<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  dismissible?: boolean
}>(), {
  type: 'info',
  title: '',
  dismissible: false,
})

const emit = defineEmits<{
  dismiss: []
}>()

const typeClasses = {
  info: 'border-neutral-400 bg-neutral-50 text-neutral-900',
  success: 'border-green-700 bg-green-50 text-green-950',
  warning: 'border-amber-600 bg-amber-50 text-amber-950',
  error: 'border-red-700 bg-red-50 text-red-950',
} as const
</script>

<template>
  <div class="flex items-start justify-between gap-4 border-l-4 p-4 text-sm" :class="typeClasses[type]" :role="type === 'error' ? 'alert' : 'status'">
    <div class="min-w-0">
      <p v-if="title" class="mb-1 font-bold">{{ title }}</p>
      <div><slot /></div>
    </div>
    <button v-if="dismissible" type="button" class="grid size-6 shrink-0 place-items-center text-lg leading-none" aria-label="Bildirimi kapat" @click="emit('dismiss')">×</button>
  </div>
</template>