<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useFormValidation } from '../composables/useFormValidation'
import { useToast } from '../composables/useToast'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import FormField from '../components/molecules/FormField.vue'

definePageMeta({ layout: 'auth', middleware: ['guest'] })

const authStore = useAuthStore()
const validation = useFormValidation()
const toast = useToast()
const route = useRoute()
const router = useRouter()
const email = ref<string>('')
const password = ref<string>('')
const emailError = ref<string>('')
const passwordError = ref<string>('')
const submitting = ref<boolean>(false)

async function submitLogin(): Promise<void> {
  const emailResult = validation.email(email.value)
  const passwordRequired = validation.required(password.value, 'Şifre')
  emailError.value = emailResult.valid ? '' : emailResult.message
  passwordError.value = passwordRequired.valid ? '' : passwordRequired.message
  if (!emailResult.valid || !passwordRequired.valid) return

  submitting.value = true
  try {
    const result = await authStore.login({ email: email.value, password: password.value })
    if (!result.success) {
      toast.error(result.message || 'Giriş yapılamadı.')
      return
    }
    toast.success('Giriş başarılı.')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    await router.replace(redirect)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="w-full max-w-md border border-neutral-200 p-6 sm:p-8">
    <p class="text-xs font-bold uppercase text-neutral-500">SuperMember</p>
    <h1 class="mt-2 text-2xl font-black uppercase">Giriş Yap</h1>
    <form class="mt-6 grid gap-4" @submit.prevent="submitLogin">
      <FormField label="E-posta" html-for="login-email" required><BaseInput id="login-email" v-model="email" label="" type="email" autocomplete="email" :error="emailError" /></FormField>
      <FormField label="Şifre" html-for="login-password" required><BaseInput id="login-password" v-model="password" label="" type="password" autocomplete="current-password" :error="passwordError" /></FormField>
      <NuxtLink to="/sifre-sifirla" class="justify-self-end text-xs font-semibold underline underline-offset-4">Şifremi unuttum</NuxtLink>
      <BaseButton class="w-full" type="submit" :disabled="submitting">{{ submitting ? 'Giriş yapılıyor...' : 'Giriş Yap' }}</BaseButton>
    </form>
    <p class="mt-6 border-t border-neutral-200 pt-5 text-center text-sm text-neutral-600">Hesabın yok mu? <NuxtLink to="/kayit" class="font-bold text-black underline underline-offset-4">Üye Ol</NuxtLink></p>
  </section>
</template>