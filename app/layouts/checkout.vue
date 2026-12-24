<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'
import ToastContainer from '../components/organisms/ToastContainer.vue'

const authStore = useAuthStore()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-neutral-950">
    <!-- Ust Kirmizi SuperMember Bandi -->
    <div class="bg-[#c8102e] px-4 py-2 text-center text-[11.5px] text-white sm:text-[12px]">
      <div class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-3">
        <template v-if="authStore.isAuthenticated">
          <span>
            SuperMember Statün: <strong class="font-bold">Silver</strong>
            <span class="mx-1.5 opacity-60">|</span>
            Kullanılabilir Puan: <strong class="font-bold">1000</strong>
          </span>
          <NuxtLink
            to="/hesabim"
            class="inline-flex h-[24px] items-center rounded-full bg-[#111111] px-3.5 text-[11px] font-medium text-white transition-colors hover:bg-black"
          >
            Puanlarını Kullan
          </NuxtLink>
        </template>
        <template v-else>
          <span>SuperMember'a Katıl, Puanlarını Biriktir, Hediye Çeki Kazan!</span>
          <NuxtLink
            to="/giris"
            class="inline-flex h-[24px] items-center rounded-full bg-[#111111] px-3.5 text-[11px] font-medium text-white transition-colors hover:bg-black"
          >
            Üye Ol
          </NuxtLink>
        </template>
      </div>
    </div>

    <!-- Minimal Guvenli Odeme Ust Bar -->
    <header class="border-b border-neutral-100 bg-white">
      <div class="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="flex shrink-0 items-center" aria-label="SuperStep Anasayfa">
            <img
              src="/images/brands/logo-superstep.svg"
              alt="SuperStep"
              class="h-[21px] w-auto object-contain sm:h-[23px]"
            />
          </NuxtLink>
          <span class="inline-flex items-center gap-1.5 text-[14px] font-medium text-neutral-900">
            <ShieldCheck :size="16" :stroke-width="1.6" class="text-neutral-700" />
            <span>Güvenli Ödeme</span>
          </span>
        </div>

        <a
          href="tel:4443736"
          class="text-[19px] font-medium tracking-tight text-neutral-950 transition-opacity hover:opacity-75 sm:text-[22px]"
        >
          444 37 36
        </a>
      </div>
    </header>

    <main class="mx-auto w-full max-w-[1180px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
      <slot />
    </main>

    <!-- Alt Odeme Logolari ve Telif -->
    <footer class="bg-white py-8">
      <div class="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-2 px-5 sm:px-8">
        <div class="flex items-center gap-3 select-none" aria-label="Güvenli ödeme sistemleri">
          <span class="text-[16px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>

          <span class="inline-flex items-center" aria-hidden="true">
            <span class="size-[14px] rounded-full bg-[#eb001b]" />
            <span class="-ml-[6px] size-[14px] rounded-full bg-[#f79e1b]/90" />
          </span>

          <span class="text-[9px] font-semibold leading-[1.05] text-neutral-500">
            Verified by<br />
            <strong class="text-[10.5px] font-extrabold italic text-neutral-600">VISA</strong>
          </span>

          <span class="text-[9px] font-semibold leading-[1.05] text-neutral-500">
            MasterCard.<br />
            <strong class="text-[9.5px] font-bold text-neutral-600">SecureCode.</strong>
          </span>

          <span
            class="grid size-[16px] place-items-center rounded-full bg-[#d4a017] text-[8px] font-black text-white"
            title="SSL Güvenlik Sertifikası"
          >
            SSL
          </span>
        </div>

        <p class="text-[11px] text-neutral-700">
          Copyright ® 2026 Akinon. All Rights Reserved.
        </p>
      </div>
    </footer>

    <ToastContainer />
  </div>
</template>
