<script setup>
defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
  type: { type: String, default: 'text' },
  id: { type: String, default: undefined },
})

defineEmits(['update:modelValue'])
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
      @input="$emit('update:modelValue', type === 'number' ? Number($event.target.value) : $event.target.value)"
    />
    <span v-if="error" :id="`${id || 'input'}-error`" class="text-xs font-medium text-rose-600">{{ error }}</span>
  </label>
</template>
