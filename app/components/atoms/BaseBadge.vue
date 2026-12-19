<script setup lang="ts">
type BadgeVariant = 'new' | 'discount' | 'soldout'

withDefaults(defineProps<{
  variant?: BadgeVariant
  label?: string
}>(), {
  variant: 'new',
  label: '',
})

const variantClasses: Record<BadgeVariant, string> = {
  new: 'bg-black text-white',
  discount: 'bg-rose-600 text-white',
  soldout: 'bg-neutral-200 text-neutral-600',
}

const variantLabels: Record<BadgeVariant, string> = {
  new: 'Yeni',
  discount: 'İndirim',
  soldout: 'Tükendi',
}
</script>

<template>
  <span
    class="inline-flex min-h-6 items-center px-2 text-[10px] font-bold uppercase tracking-wider"
    :class="variantClasses[variant]"
  >
    {{ label || variantLabels[variant] }}
  </span>
</template>
