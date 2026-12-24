<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { RotateCcw, ShieldCheck, Truck, X } from 'lucide-vue-next'
import { applyPageSeo } from '../composables/useSeo'
import { useToast } from '../composables/useToast'

applyPageSeo({
  title: 'Üye Olmadan Devam Et | SuperStep',
  description: 'SuperStep üzerinden üye olmadan hızlı sipariş oluştur.',
})

const router = useRouter()
const toast = useToast()

const email = ref<string>('')
const emailError = ref<string>('')
const kvkkModalOpen = ref<boolean>(false)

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

async function handleContinue(): Promise<void> {
  emailError.value = ''
  const clean = email.value.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    emailError.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }

  if (import.meta.client) {
    sessionStorage.setItem('superstep_guest_email', clean)
  }

  toast.success('E-posta doğrulandı, adres adımına geçiliyor.')
  await router.push({ path: '/odeme', query: { guest: '1' } })
}
</script>

<template>
  <div class="bg-white">
    <section class="mx-auto max-w-[500px] px-5 pb-20 pt-14 sm:pt-16">
      <h1 class="text-center text-[25px] font-semibold tracking-tight text-neutral-950 sm:text-[27px]">
        Üye olmadan devam et
      </h1>

      <form class="mt-9" novalidate @submit.prevent="handleContinue">
        <div class="relative">
          <label
            for="guest-email-input"
            class="pointer-events-none absolute -top-2.5 left-3.5 bg-white px-1.5 text-[12px] text-neutral-600"
          >
            E-posta
          </label>
          <input
            id="guest-email-input"
            v-model="email"
            type="email"
            autocomplete="email"
            class="h-[52px] w-full rounded-lg border px-4 text-[14px] text-neutral-950 outline-none transition-colors"
            :class="emailError ? 'border-[#c8102e] focus:border-[#c8102e]' : 'border-neutral-500 focus:border-black'"
          />
        </div>

        <p v-if="emailError" class="mt-2 text-[12px] text-[#c8102e]">
          {{ emailError }}
        </p>

        <p class="mt-6 text-[12.5px] leading-[1.6] text-neutral-800">
          Üyelik oluşturmadan gerçekleştireceğin siparişe ilişkin kişisel verilerinin nasıl işlendiğine dair detaylı bilgiye
          <button
            type="button"
            class="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-75"
            @click="kvkkModalOpen = true"
          >
            Aydınlatma Metni
          </button>'nden ulaşabilirsin.
        </p>

        <button
          type="submit"
          class="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          Devam et
        </button>
      </form>
    </section>

    <!-- 3'lu Guven Ikonlari -->
    <section class="mx-auto max-w-[1220px] px-6 pb-16 pt-4 sm:px-10">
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

    <!-- 4'lu Marka Aciklama Seridi -->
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

    <Teleport to="body">
      <div
        v-if="kvkkModalOpen"
        class="fixed inset-0 z-[80] grid place-items-center bg-black/50 p-4"
        @click.self="kvkkModalOpen = false"
      >
        <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
          <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
            <h3 class="text-[16px] font-bold text-neutral-950">KVKK Aydınlatma Metni</h3>
            <button
              type="button"
              aria-label="Kapat"
              class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
              @click="kvkkModalOpen = false"
            >
              <X :size="18" />
            </button>
          </div>
          <p class="mt-4 text-[13px] leading-relaxed text-neutral-700">
            Üyelik oluşturmadan vereceğiniz siparişlerde paylaştığınız e-posta, teslimat adresi ve iletişim bilgileri yalnızca siparişinizin hazırlanması, kargolanması ve bilgilendirme süreçlerinin yürütülmesi amacıyla 6698 sayılı KVKK kapsamında işlenmektedir.
          </p>
          <div class="mt-6 flex justify-end">
            <button
              type="button"
              class="h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white hover:bg-black"
              @click="kvkkModalOpen = false"
            >
              Anladım
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
