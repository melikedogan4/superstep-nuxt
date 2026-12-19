<script setup lang="ts">
export interface SelectOption {
  label: string
  value: string | number
}

const props = withDefaults(defineProps<{
  modelValue: string | number
  options: SelectOption[]
  label?: string
  placeholder?: string
  error?: string
  id?: string
}>(), {
  label: '',
  placeholder: 'Seçiniz',
  error: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const selectId = props.id ?? useId()
const errorId = `${selectId}-error`

function updateValue(event: Event): void {
  const selectedValue = (event.target as HTMLSelectElement).value
  const option = props.options.find((item) => String(item.value) === selectedValue)
  emit('update:modelValue', option?.value ?? selectedValue)
}
</script>

<template>
  <div class="grid gap-1.5">
    <label v-if="label" :for="selectId" class="text-sm font-semibold">{{ label }}</label>
    <select
      :id="selectId"
      :value="modelValue"
      class="min-h-11 w-full border bg-white px-3 text-sm text-black outline-none focus:border-black"
      :class="error ? 'border-red-600' : 'border-neutral-300'"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? errorId : undefined"
      @change="updateValue"
    >
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="option in options" :key="String(option.value)" :value="option.value">{{ option.label }}</option>
    </select>
    <p v-if="error" :id="errorId" class="text-xs text-red-700" role="alert">{{ error }}</p>
  </div>
</template>