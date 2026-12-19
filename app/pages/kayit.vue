<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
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
const router = useRouter()
const firstName = ref<string>('')
const lastName = ref<string>('')
const email = ref<string>('')
const password = ref<string>('')
const confirmPassword = ref<string>('')
const errors = ref<Record<'firstName' | 'lastName' | 'email' | 'password' | 'confirmPassword', string>>({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
})
const submitting = ref<boolean>(false)

function validateForm(): boolean {
  const nextErrors: typeof errors.value = { firstName: '', lastName: '', email: '', password: '', confirmPassword: '' }
  const firstNameResult = validation.required(firstName.value, 'Ad')
  const lastNameResult = validation.required(lastName.value, 'Soyad')
  const emailResult = validation.email(email.value)
  const passwordResult = validation.password(password.value)
  const confirmResult = validation.required(confirmPassword.value, 'Şifre tekrarı')
  if (!firstNameResult.valid) nextErrors.firstName = firstNameResult.message
  if (!lastNameResult.valid) nextErrors.lastName = lastNameResult.message
  if (!emailResult.valid) nextErrors.email = emailResult.message
  if (!passwordResult.valid) nextErrors.password = passwordResult.message
  if (!confirmResult.valid) nextErrors.confirmPassword = confirmResult.message
  else if (confirmPassword.value !== password.value) nextErrors.confirmPassword = 'Şifreler eşleşmiyor.'
  errors.value = nextErrors
  return Object.values(nextErrors).every((message: string): boolean => message.length === 0)
}

async function submitRegistration(): Promise<void> {
  if (!validateForm()) return

  submitting.value = true
  try {
    const result = await authStore.register({
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      name: `${firstName.value} ${lastName.value}`.trim(),
      email: email.value,
      password: password.value,
    })
    if (!result.success) {
      toast.error(result.message || 'Kayıt oluşturulamadı.')
      return
    }
    toast.success('Hesabın oluşturuldu.')
    await router.replace('/hesabim')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="w-full max-w-lg border border-neutral-200 p-6 sm:p-8">
    <p class="text-xs font-bold uppercase text-neutral-500">SuperMember</p>
    <h1 class="mt-2 text-2xl font-black uppercase">Üye Ol</h1>
    <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="submitRegistration">
      <FormField label="Ad" html-for="register-first-name" required :error="errors.firstName"><BaseInput id="register-first-name" v-model="firstName" label="" autocomplete="given-name" /></FormField>
      <FormField label="Soyad" html-for="register-last-name" required :error="errors.lastName"><BaseInput id="register-last-name" v-model="lastName" label="" autocomplete="family-name" /></FormField>
      <FormField label="E-posta" html-for="register-email" required :error="errors.email" class="sm:col-span-2"><BaseInput id="register-email" v-model="email" label="" type="email" autocomplete="email" /></FormField>
      <FormField label="Şifre" html-for="register-password" required :error="errors.password"><BaseInput id="register-password" v-model="password" label="" type="password" autocomplete="new-password" /></FormField>
      <FormField label="Şifre Tekrarı" html-for="register-confirm-password" required :error="errors.confirmPassword"><BaseInput id="register-confirm-password" v-model="confirmPassword" label="" type="password" autocomplete="new-password" /></FormField>
      <BaseButton class="w-full sm:col-span-2" type="submit" :disabled="submitting">{{ submitting ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur' }}</BaseButton>
    </form>
    <p class="mt-6 border-t border-neutral-200 pt-5 text-center text-sm text-neutral-600">Zaten üye misin? <NuxtLink to="/giris" class="font-bold text-black underline underline-offset-4">Giriş Yap</NuxtLink></p>
  </section>
</template>