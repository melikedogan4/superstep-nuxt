<script setup lang="ts">
import { ref } from 'vue'
import { sendPasswordResetEmail } from 'firebase/auth'
import { firebaseAuth } from '../utils/firebase'
import { useFormValidation } from '../composables/useFormValidation'
import { useToast } from '../composables/useToast'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import FormField from '../components/molecules/FormField.vue'

definePageMeta({ layout: 'auth', middleware: ['guest'] })

const validation = useFormValidation()
const toast = useToast()
const email = ref<string>('')
const emailError = ref<string>('')
const submitting = ref<boolean>(false)
const sent = ref<boolean>(false)

async function submitReset(): Promise<void> {
  const result = validation.email(email.value)
  emailError.value = result.valid ? '' : result.message
  if (!result.valid) return

  submitting.value = true
  try {
    if (firebaseAuth) await sendPasswordResetEmail(firebaseAuth, email.value.trim())
    sent.value = true
    toast.success('Bu e-posta kayıtlıysa şifre sıfırlama bağlantısı gönderildi.')
  } catch {
    sent.value = true
    toast.success('Bu e-posta kayıtlıysa şifre sıfırlama bağlantısı gönderildi.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="w-full max-w-md border border-neutral-200 p-6 sm:p-8">
    <p class="text-xs font-bold uppercase text-neutral-500">Hesap Güvenliği</p>
    <h1 class="mt-2 text-2xl font-black uppercase">Şifremi Sıfırla</h1>
    <p class="mt-3 text-sm leading-6 text-neutral-600">Hesabına bağlı e-posta adresini gir. Sıfırlama bağlantısı gönderilebiliyorsa e-posta ile iletilecek.</p>
    <form v-if="!sent" class="mt-6 grid gap-4" @submit.prevent="submitReset">
      <FormField label="E-posta" html-for="reset-email" required><BaseInput id="reset-email" v-model="email" label="" type="email" autocomplete="email" :error="emailError" /></FormField>
      <BaseButton class="w-full" type="submit" :disabled="submitting">{{ submitting ? 'Gönderiliyor...' : 'Bağlantı Gönder' }}</BaseButton>
    </form>
    <p v-else class="mt-6 border-l-4 border-black bg-neutral-50 p-4 text-sm" role="status">İstek alındı. E-posta adresini kontrol et.</p>
    <NuxtLink to="/giris" class="mt-6 inline-block text-xs font-bold underline underline-offset-4">Giriş sayfasına dön</NuxtLink>
  </section>
</template>