<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const props = withDefaults(defineProps<{
  title: string
  initiallyOpen?: boolean
}>(), {
  initiallyOpen: false,
})
const isOpen = ref<boolean>(props.initiallyOpen)
</script>

<template>
  <section class="border-b border-neutral-200">
    <button type="button" class="flex min-h-12 w-full items-center justify-between text-left text-sm font-bold" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      {{ title }}<ChevronDown :size="17" class="transition-transform" :class="isOpen ? 'rotate-180' : ''" />
    </button>
    <div v-if="isOpen" class="pb-4"><slot /></div>
  </section>
</template>