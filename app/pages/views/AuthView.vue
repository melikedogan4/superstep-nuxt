<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseInput from '../../components/atoms/BaseInput.vue'
import { BadgePercent, Clock3, PackageCheck } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const isRegister = computed<boolean>(() => route.path === '/uye-ol')
const form = ref({ firstName: '', lastName: '', email: '', password: '' })
const error = ref('')
const modeLabel = computed<string>(() => (isRegister.value ? 'Üye Ol' : 'Giriş Yap'))
const redirectTarget = computed<string>(() => {
  const raw = route.query.redirect
  return typeof raw === 'string' && raw.startsWith('/') ? raw : '/hesabim'
})

async function submit(): Promise<void> {
  error.value = ''
  if (!/^\S+@\S+\.\S+$/.test(form.value.email.trim())) {
    error.value = 'Geçerli bir e-posta adresi gir.'
    return
  }
  if (form.value.password.length < 6) {
    error.value = 'Şifren en az 6 karakter olmalı.'
    return
  }

  const result = isRegister.value
    ? await auth.register({
        ...form.value,
        name: `${form.value.firstName} ${form.value.lastName}`.trim(),
      })
    : await auth.login({
        email: form.value.email,
        password: form.value.password,
      })

  if (!result.success) {
    error.value = result.message || 'İşlem tamamlanamadı.'
    return
  }

  await router.push(redirectTarget.value)
}

async function demoLogin(): Promise<void> {
  auth.loginDemo()
  await router.push(redirectTarget.value)
}
</script>

<template>
  <div class="mx-auto max-w-[1080px] px-5 py-10 sm:px-8 sm:py-16">
    <header class="text-center"><p class="text-xs font-bold uppercase tracking-wider text-neutral-500">SuperStep üyelik programı</p><h1 class="mt-2 text-3xl font-black uppercase sm:text-4xl">SuperMember</h1></header>
    <div class="mt-8 grid overflow-hidden border border-neutral-200 lg:grid-cols-[1fr_0.8fr]">
      <section class="p-5 sm:p-9">
        <div class="grid grid-cols-2 border-b border-neutral-200"><RouterLink to="/giris" class="border-b-2 py-3 text-center text-xs font-bold uppercase" :class="!isRegister ? 'border-black' : 'border-transparent text-neutral-500'">Giriş Yap</RouterLink><RouterLink to="/uye-ol" class="border-b-2 py-3 text-center text-xs font-bold uppercase" :class="isRegister ? 'border-black' : 'border-transparent text-neutral-500'">Üye Ol</RouterLink></div>
        <h2 class="mt-7 text-xl font-black uppercase">{{ modeLabel }}</h2><p class="mt-2 text-sm text-neutral-600">{{ isRegister ? 'SuperMember dünyasına katıl, stilini ve avantajlarını keşfet.' : 'Hesabına giriş yaparak alışverişine kaldığın yerden devam et.' }}</p>
        <form class="mt-6 grid gap-4" @submit.prevent="submit">
          <template v-if="isRegister"><BaseInput v-model="form.firstName" label="Ad" autocomplete="given-name" /><BaseInput v-model="form.lastName" label="Soyad" autocomplete="family-name" /></template>
          <BaseInput v-model="form.email" label="E-posta" type="email" autocomplete="email" placeholder="ornek@email.com" />
          <BaseInput v-model="form.password" label="Şifre" type="password" autocomplete="current-password" placeholder="En az 6 karakter" />
          <p v-if="error" class="text-sm text-rose-600" role="alert">{{ error }}</p>
          <BaseButton type="submit" size="lg" class="w-full" :disabled="auth.loading">{{ auth.loading ? 'İşleniyor...' : modeLabel }}</BaseButton>
        </form>
        <div class="my-5 flex items-center gap-3 text-[10px] uppercase text-neutral-400"><span class="h-px flex-1 bg-neutral-200"></span>veya<span class="h-px flex-1 bg-neutral-200"></span></div>
        <BaseButton variant="secondary" class="w-full" :disabled="auth.loading" @click="demoLogin">Demo SuperMember Hesabı ile Giriş Yap</BaseButton>
        <p class="mt-3 text-center text-[11px] text-neutral-500">Demo: demo@superstep.com.tr</p>
      </section>
      <aside class="flex flex-col justify-center bg-black p-6 text-white sm:p-9"><p class="text-xs font-bold uppercase text-white/60">Üyelik avantajları</p><h2 class="mt-2 text-2xl font-black uppercase">Stiline özel dünya</h2><ul class="mt-7 space-y-6"><li class="flex gap-4"><BadgePercent :size="21" /><span><strong class="block text-sm uppercase">Özel indirimler</strong><span class="mt-1 block text-xs text-white/65">Üyelere özel kampanya ve fırsatlar.</span></span></li><li class="flex gap-4"><Clock3 :size="21" /><span><strong class="block text-sm uppercase">Erken erişim</strong><span class="mt-1 block text-xs text-white/65">Yeni koleksiyonları ilk sen keşfet.</span></span></li><li class="flex gap-4"><PackageCheck :size="21" /><span><strong class="block text-sm uppercase">Hızlı sipariş takibi</strong><span class="mt-1 block text-xs text-white/65">Sipariş ve teslimat adımlarını hesabından izle.</span></span></li></ul></aside>
    </div>
  </div>
</template>