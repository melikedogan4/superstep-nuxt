<script setup>
import { Minus, Plus } from 'lucide-vue-next'

const props = defineProps({
  modelValue: { type: Number, default: 1 },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 99 },
})

const emit = defineEmits(['update:modelValue'])
const decrease = () => emit('update:modelValue', Math.max(props.min, props.modelValue - 1))
const increase = () => emit('update:modelValue', Math.min(props.max, props.modelValue + 1))
</script>

<template>
  <div class="inline-flex h-9 items-center border border-neutral-300">
    <button type="button" class="grid size-9 place-items-center disabled:text-neutral-300" aria-label="Adedi azalt" :disabled="modelValue <= min" @click="decrease"><Minus :size="15" /></button>
    <span class="w-8 text-center text-sm font-semibold" aria-live="polite">{{ modelValue }}</span>
    <button type="button" class="grid size-9 place-items-center disabled:text-neutral-300" aria-label="Adedi artır" :disabled="modelValue >= max" @click="increase"><Plus :size="15" /></button>
  </div>
</template>