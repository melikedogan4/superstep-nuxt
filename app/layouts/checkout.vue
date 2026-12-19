<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUiStore } from '../stores/uiStore'
import ToastContainer from '../components/organisms/ToastContainer.vue'

interface CheckoutStepItem {
  number: 1 | 2 | 3
  label: string
}

const route = useRoute()
const uiStore = useUiStore()
const checkoutStep = computed<1 | 2 | 3>((): 1 | 2 | 3 => route.path === '/siparis-onayi' ? 3 : uiStore.checkoutStep)
const checkoutSteps: CheckoutStepItem[] = [
  { number: 1, label: 'Adres' },
  { number: 2, label: 'Kargo' },
  { number: 3, label: 'Ödeme' },
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black">
    <header class="border-b border-neutral-200 px-5 sm:px-8">
      <div class="mx-auto flex min-h-16 max-w-[1120px] items-center justify-between gap-5">
        <NuxtLink to="/" class="shrink-0 text-xl font-black uppercase tracking-[0.08em]">SuperStep</NuxtLink>
        <NuxtLink to="/sepet" class="shrink-0 text-xs font-bold uppercase underline underline-offset-4">Sepete Dön</NuxtLink>
      </div>
      <nav class="mx-auto flex max-w-[640px] items-center justify-center pb-5" aria-label="Ödeme adımları">
        <template v-for="(step, index) in checkoutSteps" :key="step.number">
          <div class="flex items-center gap-2 text-xs font-semibold" :class="step.number <= checkoutStep ? 'text-black' : 'text-neutral-400'">
            <span class="grid size-7 place-items-center rounded-full border" :class="step.number <= checkoutStep ? 'border-black bg-black text-white' : 'border-neutral-300'">{{ step.number }}</span>
            <span>{{ step.label }}</span>
          </div>
          <span v-if="index < checkoutSteps.length - 1" class="mx-3 h-px flex-1 bg-neutral-200 sm:mx-5" aria-hidden="true"></span>
        </template>
      </nav>
    </header>
    <main class="mx-auto w-full max-w-[1120px] flex-1 px-5 py-8 sm:px-8 sm:py-10"><slot /></main>
    <footer class="border-t border-neutral-200 px-5 py-5 text-center sm:px-8">
      <p class="text-xs font-bold uppercase">Güvenli Ödeme</p>
      <p class="mt-1 text-[10px] text-neutral-500">Ödeme bilgileriniz güvenli bağlantı üzerinden korunur.</p>
    </footer>
    <ToastContainer />
  </div>
</template>