<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  htmlFor: string
  required?: boolean
  hint?: string
  error?: string
}>(), {
  required: false,
  hint: '',
  error: '',
})
</script>

<template>
  <div class="grid gap-1.5">
    <label :for="htmlFor" class="text-sm font-semibold">
      {{ label }}<span v-if="required" class="ml-1" aria-hidden="true">*</span>
      <span v-if="required" class="sr-only"> zorunlu</span>
    </label>
    <slot />
    <p v-if="error" class="text-xs text-red-700" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-neutral-500">{{ hint }}</p>
  </div>
</template>