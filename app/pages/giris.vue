<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { RotateCcw, ShieldCheck, Truck } from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import { applyPageSeo } from '../composables/useSeo'

definePageMeta({ layout: 'default', middleware: ['guest'] })

applyPageSeo({
  title: 'Giriş Yap veya Üye Ol | SuperStep',
  description: "SuperStep'e hoş geldin! Üye ol veya giriş yap.",
})

const authStore = useAuthStore()
const toast = useToast()
const route = useRoute()
const router = useRouter()

const step = ref<'identifier' | 'auth'>('identifier')
const authMode = ref<'login' | 'register'>('login')
const identifier = ref<string>('')
const fullName = ref<string>('')
const password = ref<string>('')
const formError = ref<string>('')
const submitting = ref<boolean>(false)

function normalizeEmailFromIdentifier(raw: string): string {
  const clean = raw.trim()
  if (clean.includes('@')) return clean
  const digits = clean.replace(/\D/g, '')
  return digits ? `${digits}@superstep-member.tr` : clean
}

function continueStep(): void {
  formError.value = ''
  const val = identifier.value.trim()
  if (!val) {
    formError.value = 'Lütfen e-posta adresini veya cep telefonu numaranı gir.'
    return
  }
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  const digits = val.replace(/\D/g, '')
  const isPhone = digits.length >= 10 && digits.length <= 13
  if (!isEmail && !isPhone) {
    formError.value = 'Geçerli bir e-posta adresi veya cep telefonu numarası gir.'
    return
  }
  step.value = 'auth'
}

async function submitAuth(): Promise<void> {
  formError.value = ''
  if (authMode.value === 'register' && !fullName.value.trim()) {
    formError.value = 'Lütfen ad ve soyadını gir.'
    return
  }
  if (!password.value || password.value.length < 6) {
    formError.value = 'Şifre en az 6 karakter olmalıdır.'
    return
  }

  submitting.value = true
  try {
    const email = normalizeEmailFromIdentifier(identifier.value)
    const result =
      authMode.value === 'login'
        ? await authStore.login({ email, password: password.value })
        : await authStore.register({ name: fullName.value.trim(), email, password: password.value })

    if (!result.success) {
      formError.value = result.message || 'İşlem tamamlanamadı.'
      toast.error(formError.value)
      return
    }

    toast.success(authMode.value === 'login' ? 'Giriş başarılı.' : 'Üyeliğin oluşturuldu.')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    await router.replace(redirect)
  } finally {
    submitting.value = false
  }
}

const brandStrip = [
  {
    to: '/',
    logo: '/images/brands/logo-superstep.svg',
    alt: 'SuperStep',
    logoClass: 'h-[20px]',
    text: 'Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!',
  },
  {
    to: '/superkids',
    logo: '/images/superkids/logo-superkids.png',
    alt: 'SuperKids',
    logoClass: 'h-[24px]',
    text: 'Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!',
  },
  {
    to: '/house-of-superstep',
    logo: '/images/brands/logo-house-of-superstep.svg',
    alt: 'House of SuperStep',
    logoClass: 'h-[20px]',
    text: 'Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!',
  },
  {
    to: '/heartbeat',
    logo: '/images/heartbeat/logo-heartbeat.svg',
    alt: 'HeartBeat',
    logoClass: 'h-[22px]',
    text: 'Performansın kalbi burada atıyor!',
  },
]
</script>

<template>
  <div class="bg-white">
    <section class="mx-auto max-w-[520px] px-5 pb-16 pt-14 text-center sm:pt-16">
      <h1 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
        Superstep'e hoş geldin!
      </h1>
      <p class="mt-2.5 text-[14px] text-neutral-800">
        Üye ol veya giriş yap
      </p>

      <form v-if="step === 'identifier'" class="mt-8" @submit.prevent="continueStep">
        <input
          v-model="identifier"
          type="text"
          autocomplete="username"
          placeholder="E-posta veya cep telefonu numarası"
          class="h-[50px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 transition-colors focus:border-black focus:outline-none"
        />

        <p v-if="formError" class="mt-2.5 text-left text-[12px] font-medium text-[#c8102e]">
          {{ formError }}
        </p>

        <p class="mt-4 text-[12px] leading-[1.6] text-neutral-800">
          Doğrulama süreçleri kapsamındaki kişisel veri işleme faaliyetine ilişkin
          <br class="hidden sm:inline" />
          <RouterLink
            to="/gizlilik-politikasi"
            class="underline underline-offset-4 transition-colors hover:text-black"
          >
            Aydınlatma Metni
          </RouterLink>'ni inceleyebilirsin.
        </p>

        <button
          type="submit"
          class="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          Devam Et
        </button>
      </form>

      <form v-else class="mt-8 space-y-4 text-left" @submit.prevent="submitAuth">
        <div class="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-[13px]">
          <span class="truncate font-medium text-neutral-900">{{ identifier }}</span>
          <button
            type="button"
            class="ml-3 shrink-0 cursor-pointer text-[12px] font-medium text-neutral-600 underline underline-offset-4 hover:text-black"
            @click="step = 'identifier'; formError = ''"
          >
            Değiştir
          </button>
        </div>

        <div class="grid grid-cols-2 rounded-full bg-neutral-100 p-1 text-[12.5px] font-semibold">
          <button
            type="button"
            class="cursor-pointer rounded-full py-2 transition-colors"
            :class="authMode === 'login' ? 'bg-white text-black shadow-xs' : 'text-neutral-600'"
            @click="authMode = 'login'; formError = ''"
          >
            Giriş Yap
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-full py-2 transition-colors"
            :class="authMode === 'register' ? 'bg-white text-black shadow-xs' : 'text-neutral-600'"
            @click="authMode = 'register'; formError = ''"
          >
            Üye Ol
          </button>
        </div>

        <input
          v-if="authMode === 'register'"
          v-model="fullName"
          type="text"
          autocomplete="name"
          placeholder="Ad Soyad"
          class="h-[48px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 focus:border-black focus:outline-none"
        />

        <input
          v-model="password"
          type="password"
          :autocomplete="authMode === 'login' ? 'current-password' : 'new-password'"
          placeholder="Şifre"
          class="h-[48px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 focus:border-black focus:outline-none"
        />

        <p v-if="formError" class="text-[12px] font-medium text-[#c8102e]">
          {{ formError }}
        </p>

        <div v-if="authMode === 'login'" class="text-right">
          <RouterLink
            to="/sifre-sifirla"
            class="text-[12px] font-medium text-neutral-700 underline underline-offset-4 hover:text-black"
          >
            Şifremi unuttum
          </RouterLink>
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
        >
          {{ submitting ? 'İşleniyor...' : authMode === 'login' ? 'Giriş Yap' : 'Üye Ol' }}
        </button>
      </form>
    </section>

    <section class="mx-auto max-w-[1220px] px-6 pb-16 pt-6 sm:px-10">
      <div class="grid grid-cols-1 gap-10 text-center md:grid-cols-3">
        <div class="flex flex-col items-center">
          <div class="flex items-center justify-center gap-2 text-neutral-950">
            <RotateCcw :size="19" :stroke-width="1.6" />
            <h2 class="text-[17px] font-semibold tracking-tight">Kolay İade</h2>
          </div>
          <p class="mt-2.5 max-w-[240px] text-[13px] leading-relaxed text-neutral-700">
            Yurtiçi Kargo ile ücretsiz iade imkanı.
          </p>
        </div>

        <div class="flex flex-col items-center">
          <div class="flex items-center justify-center gap-2 text-neutral-950">
            <Truck :size="20" :stroke-width="1.6" />
            <h2 class="text-[17px] font-semibold tracking-tight">Teslimat</h2>
          </div>
          <p class="mt-2.5 max-w-[240px] text-[13px] leading-relaxed text-neutral-700">
            Siparişin 2-5 iş günü içerisinde kargoya verilecektir.
          </p>
        </div>

        <div class="flex flex-col items-center">
          <div class="flex items-center justify-center gap-2 text-neutral-950">
            <ShieldCheck :size="20" :stroke-width="1.6" />
            <h2 class="text-[17px] font-semibold tracking-tight">Güvenli Ödeme</h2>
          </div>
          <p class="mt-2.5 max-w-[240px] text-[13px] leading-relaxed text-neutral-700">
            SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.
          </p>
        </div>
      </div>
    </section>

    <section class="border-t border-neutral-100 bg-[#fafafa] py-14">
      <div class="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div class="grid grid-cols-1 gap-8 divide-y divide-neutral-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <RouterLink
            v-for="item in brandStrip"
            :key="item.alt"
            :to="item.to"
            class="flex flex-col items-center px-6 pt-6 text-center first:pt-0 sm:pt-0"
          >
            <img
              :src="item.logo"
              :alt="item.alt"
              class="w-auto object-contain"
              :class="item.logoClass"
            />
            <p class="mt-5 max-w-[250px] text-[12.5px] leading-relaxed text-neutral-800">
              {{ item.text }}
            </p>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
