<script setup lang="ts">
import { ref } from 'vue'
import { applyPageSeo } from '../composables/useSeo'
import { useFormValidation } from '../composables/useFormValidation'
import { useToast } from '../composables/useToast'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import FormField from '../components/molecules/FormField.vue'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

type ContactField = keyof ContactForm

const validation = useFormValidation()
const toast = useToast()
const form = ref<ContactForm>({ name: '', email: '', subject: '', message: '' })
const errors = ref<Record<ContactField, string>>({ name: '', email: '', subject: '', message: '' })

applyPageSeo({
  title: 'İletişim | SuperStep',
  description: 'SuperStep müşteri hizmetlerine telefon veya iletişim formu üzerinden ulaş.',
  ogTitle: 'İletişim | SuperStep',
  ogDescription: 'Soruların ve taleplerin için SuperStep ekibine ulaş.',
})

function submitContact(): void {
  const nextErrors: Record<ContactField, string> = { name: '', email: '', subject: '', message: '' }
  const fields: Array<{ key: Exclude<ContactField, 'email'>; label: string }> = [
    { key: 'name', label: 'Ad soyad' },
    { key: 'subject', label: 'Konu' },
    { key: 'message', label: 'Mesaj' },
  ]
  for (const field of fields) {
    const result = validation.required(form.value[field.key], field.label)
    if (!result.valid) nextErrors[field.key] = result.message
  }
  const emailResult = validation.email(form.value.email)
  if (!emailResult.valid) nextErrors.email = emailResult.message
  errors.value = nextErrors

  if (Object.values(nextErrors).some((message: string): boolean => Boolean(message))) return
  toast.success('Mesajın alındı. Ekibimiz en kısa sürede seninle iletişime geçecek.')
  form.value = { name: '', email: '', subject: '', message: '' }
}
</script>

<template>
  <div class="mx-auto max-w-[1100px] px-5 py-10 sm:px-8 sm:py-14">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">Yardım & Destek</p><h1 class="mt-2 text-3xl font-black uppercase">İletişim</h1><p class="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">Soruların için müşteri hizmetlerimize ulaşabilir veya bize mesaj gönderebilirsin.</p></header>
    <div class="grid gap-10 py-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
      <aside class="space-y-6">
        <div><p class="text-xs font-bold uppercase text-neutral-500">Telefon</p><a href="tel:4443736" class="mt-2 inline-block text-2xl font-black">444 37 36</a><p class="mt-2 text-xs leading-5 text-neutral-500">Hafta içi 09:00-18:00<br />Cumartesi 09:00-15:00</p></div>
        <div class="border-t border-neutral-200 pt-5"><p class="text-xs font-bold uppercase text-neutral-500">Mağazalar</p><NuxtLink to="/magazalar" class="mt-2 inline-block text-sm font-bold underline underline-offset-4">En yakın mağazayı bul</NuxtLink></div>
        <div class="border-t border-neutral-200 pt-5"><p class="text-xs font-bold uppercase text-neutral-500">Yardım Merkezi</p><NuxtLink to="/sss" class="mt-2 inline-block text-sm font-bold underline underline-offset-4">Sıkça Sorulan Sorular</NuxtLink></div>
      </aside>
      <form class="grid gap-4" @submit.prevent="submitContact">
        <FormField label="Ad Soyad" html-for="contact-name" required :error="errors.name"><BaseInput id="contact-name" v-model="form.name" label="" autocomplete="name" /></FormField>
        <FormField label="E-posta" html-for="contact-email" required :error="errors.email"><BaseInput id="contact-email" v-model="form.email" label="" type="email" autocomplete="email" /></FormField>
        <FormField label="Konu" html-for="contact-subject" required :error="errors.subject"><BaseInput id="contact-subject" v-model="form.subject" label="" /></FormField>
        <FormField label="Mesaj" html-for="contact-message" required :error="errors.message"><textarea id="contact-message" v-model="form.message" rows="5" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea></FormField>
        <div><BaseButton type="submit">Mesaj Gönder</BaseButton></div>
      </form>
    </div>
  </div>
</template>