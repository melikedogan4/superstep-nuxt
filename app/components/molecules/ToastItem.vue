<script setup lang="ts">
import BaseAlert from '../atoms/BaseAlert.vue'

export interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
}

defineProps<{
  toast: ToastMessage
}>()

const emit = defineEmits<{
  dismiss: [id: string]
}>()
</script>

<template>
  <BaseAlert :type="toast.type" dismissible @dismiss="emit('dismiss', toast.id)">
    {{ toast.message }}
  </BaseAlert>
</template>