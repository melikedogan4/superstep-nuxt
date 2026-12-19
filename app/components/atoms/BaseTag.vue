<script setup lang="ts">
withDefaults(defineProps<{
  text: string
  variant?: 'default' | 'dark' | 'danger' | 'success'
  removable?: boolean
}>(), {
  variant: 'default',
  removable: false,
})

const emit = defineEmits<{
  remove: []
}>()

const variantClasses = {
  default: 'bg-neutral-100 text-neutral-800',
  dark: 'bg-black text-white',
  danger: 'bg-red-100 text-red-800',
  success: 'bg-green-100 text-green-800',
} as const
</script>

<template>
  <span class="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold" :class="variantClasses[variant]">
    {{ text }}
    <button v-if="removable" type="button" class="grid size-4 place-items-center" :aria-label="`${text} etiketini kaldır`" @click="emit('remove')">×</button>
  </span>
</template>