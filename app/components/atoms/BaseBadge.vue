<script setup>
defineProps({
  variant: { type: String, default: 'new', validator: (value) => ['new', 'discount', 'soldout'].includes(value) },
  label: { type: String, default: '' },
})
</script>

<template>
  <span
    class="inline-flex min-h-6 items-center px-2 text-[10px] font-bold uppercase tracking-wider"
    :class="{ new: 'bg-black text-white', discount: 'bg-rose-600 text-white', soldout: 'bg-neutral-200 text-neutral-600' }[variant]"
  >
    {{ label || { new: 'Yeni', discount: 'İndirim', soldout: 'Tükendi' }[variant] }}
  </span>
</template>
