<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  placeholder?: string
  error?: string
  type?: string
  id?: string
}>(), {
  modelValue: '',
  label: '',
  placeholder: '',
  error: '',
  type: 'text',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

function updateValue(event: Event): void {
  const target = event.currentTarget
  if (!(target instanceof HTMLInputElement)) return
  emit('update:modelValue', props.type === 'number' ? Number(target.value) : target.value)
}
</script>

<template>
  <label class="grid gap-2 text-sm font-semibold text-neutral-800">
    <span v-if="label">{{ label }}</span>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id || 'input'}-error` : undefined"
      class="h-12 w-full border bg-white px-3 text-sm text-black outline-none transition focus:border-black placeholder:text-neutral-400"
      :class="error ? 'border-rose-600' : 'border-neutral-300'"
      @input="updateValue"
    />
    <span v-if="error" :id="`${id || 'input'}-error`" class="text-xs font-medium text-rose-600">{{ error }}</span>
  </label>
</template>
