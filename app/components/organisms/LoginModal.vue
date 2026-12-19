<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'
import { useFormValidation } from '../../composables/useFormValidation'
import { useToast } from '../../composables/useToast'
import BaseButton from '../atoms/BaseButton.vue'
import BaseInput from '../atoms/BaseInput.vue'
import FormField from '../molecules/FormField.vue'

const authStore = useAuthStore()
const uiStore = useUiStore()
const validation = useFormValidation()
const toast = useToast()
const dialogRef = ref<HTMLElement | null>(null)
const previousFocus = ref<HTMLElement | null>(null)
const email = ref<string>('')
const password = ref<string>('')
const emailError = ref<string>('')
const passwordError = ref<string>('')
const submitting = ref<boolean>(false)

watch((): boolean => uiStore.loginModalOpen, (isOpen: boolean): void => {
  if (!import.meta.client) return
  if (isOpen) {
    const activeElement = document.activeElement
    previousFocus.value = activeElement instanceof HTMLElement ? activeElement : null
    void nextTick(() => dialogRef.value?.focus())
  } else {
    previousFocus.value?.focus()
    previousFocus.value = null
  }
})

function closeModal(): void {
  uiStore.closeLoginModal()
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && uiStore.loginModalOpen) closeModal()
}

function validateForm(): boolean {
  const emailResult = validation.email(email.value)
  const passwordResult = validation.password(password.value)
  emailError.value = emailResult.valid ? '' : emailResult.message
  passwordError.value = passwordResult.valid ? '' : passwordResult.message
  return emailResult.valid && passwordResult.valid
}

async function submitLogin(): Promise<void> {
  if (!validateForm()) return

  submitting.value = true
  try {
    const result = await authStore.login({ email: email.value, password: password.value })
    if (result.success) {
      toast.success('Giriş başarılı.')
      closeModal()
    } else {
      toast.error(result.message || 'Giriş yapılamadı.')
    }
  } finally {
    submitting.value = false
  }
}

onMounted((): void => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted((): void => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.loginModalOpen" class="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-black/55 p-4" @click.self="closeModal">
      <section ref="dialogRef" class="relative my-auto w-full max-w-md bg-white p-6 text-black shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="login-modal-title" tabindex="-1">
        <button type="button" class="absolute right-4 top-4 grid size-9 place-items-center" aria-label="Giriş penceresini kapat" @click="closeModal"><X :size="20" /></button>
        <p class="text-xs font-bold uppercase text-neutral-500">SuperMember</p>
        <h2 id="login-modal-title" class="mt-2 text-2xl font-black uppercase">Giriş Yap</h2>
        <form class="mt-6 grid gap-4" @submit.prevent="submitLogin">
          <FormField label="E-posta" html-for="login-modal-email">
            <BaseInput id="login-modal-email" v-model="email" label="" type="email" autocomplete="email" :error="emailError" />
          </FormField>
          <FormField label="Şifre" html-for="login-modal-password">
            <BaseInput id="login-modal-password" v-model="password" label="" type="password" autocomplete="current-password" :error="passwordError" />
          </FormField>
          <RouterLink to="/sifre-sifirla" class="justify-self-end text-xs font-semibold underline underline-offset-4" @click="closeModal">Şifremi unuttum</RouterLink>
          <BaseButton class="w-full" type="submit" :disabled="submitting">{{ submitting ? 'Giriş yapılıyor...' : 'Giriş Yap' }}</BaseButton>
        </form>
        <p class="mt-6 border-t border-neutral-200 pt-5 text-center text-sm text-neutral-600">Henüz hesabın yok mu? <RouterLink to="/uye-ol" class="font-bold text-black underline underline-offset-4" @click="closeModal">Üye Ol</RouterLink></p>
      </section>
    </div>
  </Teleport>
</template>