import fs from 'node:fs'
import path from 'node:path'

// 1) app/layouts/checkout.vue -> Gercek sitedeki minimal "Guvenli Odeme" ust ve alt seridi
const checkoutLayoutVue = `<script setup lang="ts">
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
`

fs.writeFileSync(path.resolve('app/layouts/checkout.vue'), checkoutLayoutVue, 'utf8')
console.log('OK: app/layouts/checkout.vue guncellendi.')

// 2) app/pages/odeme-misafir.vue -> "Uye olmadan devam et" ekrani (default layout ile)
const guestCheckoutVue = `<script setup lang="ts">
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
`

fs.writeFileSync(path.resolve('app/pages/odeme-misafir.vue'), guestCheckoutVue, 'utf8')
console.log('OK: app/pages/odeme-misafir.vue olusturuldu.')

// 3) app/pages/odeme.vue -> Giris gecidi + 1. Adres & Kargo Bilgileri + 2. Odeme Secenekleri
const odemeVue = `<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, Check, Plus, Store, X } from 'lucide-vue-next'
import type { PaymentMethod } from '~/types'
import type { StoreOrderItem } from '../stores/authStore'
import type { StoreCartItem } from '../stores/cartStore'
import type { OrderCreateInput } from '../stores/ordersStore'
import { useFormValidation } from '../composables/useFormValidation'
import { useToast } from '../composables/useToast'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useOrdersStore } from '../stores/ordersStore'
import { useUiStore } from '../stores/uiStore'
import { applyPageSeo } from '../composables/useSeo'

definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'] })

applyPageSeo({
  title: 'Güvenli Ödeme | SuperStep',
  description: 'SuperStep güvenli ödeme ve teslimat adımları.',
})

type CheckoutStep = 1 | 2 | 3
type ShippingMode = 'standard' | 'express'
type AddressTarget = 'delivery' | 'billing'

interface SavedCheckoutAddress {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
}

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const uiStore = useUiStore()
const validation = useFormValidation()
const toast = useToast()

// Adim 0 (Odeme adimina gecmeden once) durumu
const guestEmail = ref<string>('')
const authGatePassed = ref<boolean>(false)
const authContactInput = ref<string>('')
const authContactError = ref<string>('')
const kvkkModalOpen = ref<boolean>(false)

// Adim 1 / 2 / 3 durumu
const step = ref<CheckoutStep>(1)
const billingSameAsDelivery = ref<boolean>(false)
const deliveryAddresses = ref<SavedCheckoutAddress[]>([])
const billingAddresses = ref<SavedCheckoutAddress[]>([])
const selectedDeliveryId = ref<string>('')
const selectedBillingId = ref<string>('')
const pickupInStore = ref<boolean>(false)
const selectedStore = ref<string>('SuperStep İstinyePark')
const shippingMode = ref<ShippingMode>('standard')

// Yeni Adres Ekle Modali
const addressModalOpen = ref<boolean>(false)
const addressModalTarget = ref<AddressTarget>('delivery')
const addressForm = ref({
  title: 'Ev Adresim',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  addressLine: '',
})
const addressErrors = ref({
  title: '',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  addressLine: '',
})

// Odeme Yontemi (Adim 2)
const paymentMethod = ref<PaymentMethod>('credit-card')
const cardHolder = ref<string>('')
const cardNumber = ref<string>('')
const expiryDate = ref<string>('')
const cvv = ref<string>('')
const paymentErrors = ref<Record<'cardNumber' | 'expiryDate' | 'cvv', string>>({
  cardNumber: '',
  expiryDate: '',
  cvv: '',
})
const submitting = ref<boolean>(false)

const storeList = [
  'SuperStep İstinyePark',
  'SuperStep Akasya AVM',
  'SuperStep Zorlu Center',
  'SuperStep Vega AVM Yalova',
]

onMounted(() => {
  if (import.meta.client) {
    const saved = sessionStorage.getItem('superstep_guest_email') || ''
    if (saved) guestEmail.value = saved
    if (route.query.guest === '1' || saved) {
      authGatePassed.value = true
    }
  }
})

watch(
  () => route.query.guest,
  (val) => {
    if (val === '1') authGatePassed.value = true
  }
)

watch(
  step,
  (currentStep: CheckoutStep): void => {
    uiStore.setCheckoutStep(currentStep)
  },
  { immediate: true }
)

const showAuthGate = computed<boolean>(
  () => !authStore.isAuthenticated && !authGatePassed.value
)

const activeDeliveryAddress = computed<SavedCheckoutAddress | null>(
  () => deliveryAddresses.value.find((a) => a.id === selectedDeliveryId.value) ?? null
)

const extraCartDiscount = computed<number>(() => {
  const eligibleTotal = cartStore.items.reduce(
    (sum, item) => sum + (item.app15Eligible ? item.price * item.quantity : 0),
    0
  )
  return Math.round(eligibleTotal * 0.15 * 100) / 100
})

const totalDiscounts = computed<number>(
  () => Math.round((extraCartDiscount.value + cartStore.discount) * 100) / 100
)

const shippingCost = computed<number>(() => {
  if (pickupInStore.value) return 0
  return shippingMode.value === 'express' ? 199.9 : cartStore.shipping
})

const total = computed<number>(() =>
  Math.max(0, cartStore.subtotal - totalDiscounts.value) + shippingCost.value
)

function formatTLFull(val: number): string {
  return (
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' TL'
  )
}

function itemImageUrl(item: StoreCartItem): string {
  if (typeof item.image === 'string') return item.image
  return item.image?.url || ''
}

function handleAuthGateContinue(): void {
  authContactError.value = ''
  const raw = authContactInput.value.trim()
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)
  const digits = raw.replace(/\D/g, '')
  const isPhone = digits.length >= 10 && digits.length <= 12

  if (!isEmail && !isPhone) {
    authContactError.value = 'Lütfen geçerli bir e-posta adresi veya cep telefonu numarası girin.'
    return
  }

  if (isEmail) {
    guestEmail.value = raw
    if (import.meta.client) sessionStorage.setItem('superstep_guest_email', raw)
  }

  authGatePassed.value = true
  toast.success('Bilgiler doğrulandı, teslimat adımına geçiliyor.')
}

function openAddressModal(target: AddressTarget): void {
  addressModalTarget.value = target
  addressForm.value = {
    title: target === 'delivery' ? 'Ev Adresim' : 'Fatura Adresim',
    fullName: authStore.user?.name || '',
    phone: '',
    city: '',
    district: '',
    addressLine: '',
  }
  addressErrors.value = {
    title: '',
    fullName: '',
    phone: '',
    city: '',
    district: '',
    addressLine: '',
  }
  addressModalOpen.value = true
}

function saveNewAddress(): void {
  const errs = {
    title: '',
    fullName: '',
    phone: '',
    city: '',
    district: '',
    addressLine: '',
  }

  const reqChecks: Array<{ key: keyof typeof errs; label: string }> = [
    { key: 'title', label: 'Adres başlığı' },
    { key: 'fullName', label: 'Ad soyad' },
    { key: 'city', label: 'İl' },
    { key: 'district', label: 'İlçe' },
    { key: 'addressLine', label: 'Açık adres' },
  ]

  for (const field of reqChecks) {
    const res = validation.required(addressForm.value[field.key], field.label)
    if (!res.valid) errs[field.key] = res.message
  }

  const phoneRes = validation.phone(addressForm.value.phone)
  if (!phoneRes.valid) errs.phone = phoneRes.message

  addressErrors.value = errs
  if (Object.values(errs).some((m) => m.length > 0)) return

  const created: SavedCheckoutAddress = {
    id: 'addr-' + Date.now(),
    title: addressForm.value.title.trim(),
    fullName: addressForm.value.fullName.trim(),
    phone: addressForm.value.phone.trim(),
    city: addressForm.value.city.trim(),
    district: addressForm.value.district.trim(),
    addressLine: addressForm.value.addressLine.trim(),
  }

  if (addressModalTarget.value === 'delivery') {
    deliveryAddresses.value.push(created)
    selectedDeliveryId.value = created.id
    if (billingSameAsDelivery.value && !billingAddresses.value.length) {
      billingAddresses.value.push(created)
      selectedBillingId.value = created.id
    }
  } else {
    billingAddresses.value.push(created)
    selectedBillingId.value = created.id
  }

  addressModalOpen.value = false
  toast.success('Adres kaydedildi.')
}

function handleStorePickupClick(): void {
  if (!activeDeliveryAddress.value) {
    toast.info('Mağazadan teslim alabilmek için önce bir adres eklemelisiniz.')
    return
  }
  pickupInStore.value = !pickupInStore.value
}

function goToPaymentStep(): void {
  if (!activeDeliveryAddress.value) {
    toast.error('Devam etmek için önce bir teslimat adresi eklemelisiniz.')
    openAddressModal('delivery')
    return
  }
  if (!billingSameAsDelivery.value && !selectedBillingId.value) {
    billingSameAsDelivery.value = true
  }
  step.value = 2
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}

function validatePayment(): boolean {
  const nextErrors: Record<'cardNumber' | 'expiryDate' | 'cvv', string> = {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  }
  if (paymentMethod.value === 'credit-card') {
    const cardResult = validation.cardNumber(cardNumber.value)
    const expiryResult = validation.expiryDate(expiryDate.value)
    const cvvResult = validation.cvv(cvv.value)
    if (!cardResult.valid) nextErrors.cardNumber = cardResult.message
    if (!expiryResult.valid) nextErrors.expiryDate = expiryResult.message
    if (!cvvResult.valid) nextErrors.cvv = cvvResult.message
  }
  paymentErrors.value = nextErrors
  return Object.values(nextErrors).every((message: string): boolean => message.length === 0)
}

function mapOrderItems(items: StoreCartItem[]): StoreOrderItem[] {
  return items.map((item: StoreCartItem): StoreOrderItem => ({
    productId: item.productId,
    slug: item.slug,
    brand: item.brand,
    name: item.name,
    image: itemImageUrl(item),
    color: item.color,
    size: item.size,
    price: item.price,
    quantity: item.quantity,
  }))
}

async function submitOrder(): Promise<void> {
  if (!activeDeliveryAddress.value) {
    step.value = 1
    toast.error('Lütfen teslimat adresi seçin.')
    return
  }
  if (!validatePayment() || !cartStore.items.length) return

  submitting.value = true
  const orderNumber = 'SS-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-6)
  const orderItems = mapOrderItems(cartStore.items)
  const addr = activeDeliveryAddress.value
  const orderInput: OrderCreateInput = {
    id: orderNumber,
    orderNumber,
    total: total.value,
    subtotal: cartStore.subtotal,
    discount: totalDiscounts.value,
    shipping: shippingCost.value,
    paymentMethod: paymentMethod.value,
    email: authStore.user?.email || guestEmail.value || undefined,
    userId: authStore.user?.id,
    address: {
      fullName: addr.fullName,
      phone: addr.phone,
      city: addr.city,
      district: addr.district,
      address: pickupInStore.value ? 'Mağazadan Teslim: ' + selectedStore.value : addr.addressLine,
      addressLine: pickupInStore.value ? 'Mağazadan Teslim: ' + selectedStore.value : addr.addressLine,
    },
    items: orderItems,
  }

  try {
    const createdId = await ordersStore.createOrder(orderInput)
    authStore.addOrder({ ...orderInput, id: createdId })
    cartStore.clearCart()
    if (import.meta.client) sessionStorage.removeItem('superstep_guest_email')
    toast.success('Siparişin oluşturuldu.')
    await router.push({ path: '/siparis-onayi', query: { order: orderNumber } })
  } catch {
    toast.error('Sipariş oluşturulamadı. Lütfen tekrar dene.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <!-- ADIM 0: ODEME ADIMINA GECMEDEN ONCE (Uye Girisi / Misafir Secimi) -->
  <section
    v-if="showAuthGate"
    class="mx-auto flex max-w-[490px] flex-col items-center pb-16 pt-6 text-center sm:pt-10"
  >
    <h1 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
      Ödeme adımına geçmeden önce
    </h1>
    <p class="mt-2.5 text-[15px] text-neutral-800">
      Üye ol veya giriş yap
    </p>

    <form class="mt-7 w-full" novalidate @submit.prevent="handleAuthGateContinue">
      <input
        v-model="authContactInput"
        type="text"
        autocomplete="email"
        placeholder="E-posta veya cep telefonu numarası"
        class="h-[48px] w-full rounded-md border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
        :class="authContactError ? 'border-[#c8102e] focus:border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
      />
      <p v-if="authContactError" class="mt-2 text-left text-[12px] text-[#c8102e]">
        {{ authContactError }}
      </p>

      <p class="mx-auto mt-5 max-w-[380px] text-[12px] leading-[1.6] text-neutral-800">
        Doğrulama süreçleri kapsamındaki kişisel veri işleme faaliyetine ilişkin
        <button
          type="button"
          class="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-75"
          @click="kvkkModalOpen = true"
        >
          Aydınlatma Metni
        </button>'ni inceleyebilirsin.
      </p>

      <button
        type="submit"
        class="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
      >
        Devam Et
      </button>
    </form>

    <NuxtLink
      to="/odeme-misafir"
      class="mt-8 inline-block border-b border-neutral-900 pb-0.5 text-[14px] font-medium text-neutral-950 transition-opacity hover:opacity-70"
    >
      Üye Olmadan Devam Et
    </NuxtLink>
  </section>

  <!-- ADIM 1 & 2: ADRES & KARGO BILGILERI -> ODEME SECENEKLERI -->
  <div v-else>
    <!-- Ust Yatay Adim Cubugu -->
    <nav
      aria-label="Ödeme adımları"
      class="mb-7 flex flex-wrap items-center gap-3 text-[12.5px] sm:gap-4"
    >
      <button
        type="button"
        class="cursor-pointer transition-colors"
        :class="step === 1 ? 'font-medium text-neutral-950' : 'text-neutral-400 hover:text-neutral-700'"
        @click="step = 1"
      >
        1. Adres &amp; Kargo Bilgileri
      </button>
      <ArrowRight :size="13" :stroke-width="1.5" class="text-neutral-300" aria-hidden="true" />
      <button
        type="button"
        class="transition-colors"
        :class="step === 2 ? 'font-medium text-neutral-950' : 'text-neutral-400'"
        :disabled="!activeDeliveryAddress"
        @click="activeDeliveryAddress && (step = 2)"
      >
        2. Ödeme Seçenekleri
      </button>
      <ArrowRight :size="13" :stroke-width="1.5" class="text-neutral-300" aria-hidden="true" />
      <span class="text-neutral-400">3. Onay</span>
    </nav>

    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
      <!-- SOL ANA ALAN -->
      <div>
        <!-- ADIM 1: TESLIMAT / FATURA / MAGAZADAN TESLIMAT / KARGO -->
        <template v-if="step === 1">
          <div class="overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <!-- Teslimat Adresi -->
            <div class="flex flex-wrap items-center justify-between gap-3 bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Teslimat Adresi
              </h2>
              <label class="inline-flex cursor-pointer items-center gap-2 text-[12.5px] text-neutral-800 select-none">
                <input
                  v-model="billingSameAsDelivery"
                  type="checkbox"
                  class="size-[18px] cursor-pointer rounded border-neutral-300 accent-black"
                />
                <span>Fatura adresim aynı</span>
              </label>
            </div>

            <div class="px-6 py-6">
              <p v-if="!deliveryAddresses.length" class="text-[13px] text-neutral-700">
                Lütfen bir teslimat adresi seç
              </p>

              <div v-else class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  v-for="addr in deliveryAddresses"
                  :key="addr.id"
                  type="button"
                  class="flex cursor-pointer flex-col items-start rounded-lg border p-4 text-left transition-colors"
                  :class="selectedDeliveryId === addr.id ? 'border-neutral-950 bg-neutral-50/70' : 'border-neutral-200 hover:border-neutral-400'"
                  @click="selectedDeliveryId = addr.id"
                >
                  <div class="flex w-full items-center justify-between gap-2">
                    <span class="text-[13px] font-bold text-neutral-950">{{ addr.title }}</span>
                    <span
                      v-if="selectedDeliveryId === addr.id"
                      class="grid size-5 place-items-center rounded-full bg-black text-white"
                    >
                      <Check :size="12" :stroke-width="2.5" />
                    </span>
                  </div>
                  <p class="mt-1.5 text-[12.5px] font-medium text-neutral-900">{{ addr.fullName }}</p>
                  <p class="mt-1 text-[12px] leading-snug text-neutral-600">
                    {{ addr.addressLine }}, {{ addr.district }} / {{ addr.city }}
                  </p>
                  <p class="mt-1 text-[11.5px] text-neutral-500">{{ addr.phone }}</p>
                </button>
              </div>

              <button
                type="button"
                class="mt-4 inline-flex h-[46px] min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 text-[13px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                @click="openAddressModal('delivery')"
              >
                <Plus :size="14" :stroke-width="2" />
                <span>Yeni Adres Ekle</span>
              </button>
            </div>

            <!-- Fatura Adresi (Fatura adresim ayni secili degilse gorunur) -->
            <template v-if="!billingSameAsDelivery">
              <div class="border-t border-neutral-200 bg-[#f4f4f4] px-6 py-4">
                <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                  Fatura Adresi
                </h2>
              </div>

              <div class="px-6 py-6">
                <p v-if="!billingAddresses.length" class="text-[13px] text-neutral-700">
                  Lütfen bir fatura adresi seç
                </p>

                <div v-else class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    v-for="addr in billingAddresses"
                    :key="addr.id"
                    type="button"
                    class="flex cursor-pointer flex-col items-start rounded-lg border p-4 text-left transition-colors"
                    :class="selectedBillingId === addr.id ? 'border-neutral-950 bg-neutral-50/70' : 'border-neutral-200 hover:border-neutral-400'"
                    @click="selectedBillingId = addr.id"
                  >
                    <div class="flex w-full items-center justify-between gap-2">
                      <span class="text-[13px] font-bold text-neutral-950">{{ addr.title }}</span>
                      <span
                        v-if="selectedBillingId === addr.id"
                        class="grid size-5 place-items-center rounded-full bg-black text-white"
                      >
                        <Check :size="12" :stroke-width="2.5" />
                      </span>
                    </div>
                    <p class="mt-1.5 text-[12.5px] font-medium text-neutral-900">{{ addr.fullName }}</p>
                    <p class="mt-1 text-[12px] leading-snug text-neutral-600">
                      {{ addr.addressLine }}, {{ addr.district }} / {{ addr.city }}
                    </p>
                  </button>
                </div>

                <button
                  type="button"
                  class="mt-4 inline-flex h-[46px] min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 text-[13px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                  @click="openAddressModal('billing')"
                >
                  <Plus :size="14" :stroke-width="2" />
                  <span>Yeni Adres Ekle</span>
                </button>
              </div>
            </template>

            <!-- Magazadan Teslimat -->
            <div class="border-t border-neutral-200 bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Mağazadan Teslimat
              </h2>
            </div>

            <div class="px-6 py-6">
              <button
                type="button"
                class="flex h-[156px] w-[156px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border p-4 text-center transition-colors"
                :class="pickupInStore ? 'border-neutral-950 bg-neutral-50 text-neutral-950' : 'border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400'"
                @click="handleStorePickupClick"
              >
                <Store :size="20" :stroke-width="1.6" />
                <span class="text-[12.5px] font-semibold text-neutral-600">Mağazadan Teslim Al</span>
              </button>

              <p v-if="!activeDeliveryAddress" class="mt-4 text-[12.5px] text-neutral-700">
                Mağazadan teslim alabilmek için önce bir adres eklemelisiniz.
              </p>

              <div v-else-if="pickupInStore" class="mt-4 max-w-sm">
                <label class="block text-[12px] font-semibold text-neutral-800">Teslim Alınacak Mağaza</label>
                <select
                  v-model="selectedStore"
                  class="mt-1.5 h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-[13px] outline-none focus:border-black"
                >
                  <option v-for="st in storeList" :key="st" :value="st">{{ st }}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Kargo Secenekleri (ayri alt kutu) -->
          <div class="mt-4 overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <div class="bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Kargo Seçenekleri
              </h2>
            </div>

            <div class="px-6 py-5">
              <p v-if="!activeDeliveryAddress" class="text-[12.5px] text-neutral-700">
                Devam etmek için bir teslimat adresi seçin.
              </p>

              <div v-else-if="pickupInStore" class="text-[13px] text-neutral-800">
                Mağazadan teslimat seçildi (<strong class="font-semibold">{{ selectedStore }}</strong>) — <strong class="text-[#4c9f62]">Ücretsiz</strong>
              </div>

              <div v-else class="grid gap-3">
                <label
                  class="flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors"
                  :class="shippingMode === 'standard' ? 'border-neutral-950 bg-neutral-50/60' : 'border-neutral-200 hover:border-neutral-400'"
                >
                  <span class="flex items-center gap-3">
                    <input v-model="shippingMode" type="radio" value="standard" class="accent-black" />
                    <span>
                      <strong class="block text-[13.5px] font-semibold text-neutral-950">Standart Kargo (Yurtiçi Kargo)</strong>
                      <span class="mt-0.5 block text-[12px] text-neutral-500">{{ cartStore.shippingEstimate }}</span>
                    </span>
                  </span>
                  <strong class="text-[13.5px] font-bold text-neutral-950">
                    {{ cartStore.shipping ? formatTLFull(cartStore.shipping) : 'Ücretsiz' }}
                  </strong>
                </label>

                <label
                  class="flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors"
                  :class="shippingMode === 'express' ? 'border-neutral-950 bg-neutral-50/60' : 'border-neutral-200 hover:border-neutral-400'"
                >
                  <span class="flex items-center gap-3">
                    <input v-model="shippingMode" type="radio" value="express" class="accent-black" />
                    <span>
                      <strong class="block text-[13.5px] font-semibold text-neutral-950">Hızlı Kargo</strong>
                      <span class="mt-0.5 block text-[12px] text-neutral-500">Öncelikli ertesi iş günü gönderim</span>
                    </span>
                  </span>
                  <strong class="text-[13.5px] font-bold text-neutral-950">199,90 TL</strong>
                </label>
              </div>
            </div>
          </div>
        </template>

        <!-- ADIM 2: ODEME SECENEKLERI -->
        <div v-else class="overflow-hidden rounded-lg border border-neutral-200 bg-white">
          <div class="flex items-center justify-between bg-[#f4f4f4] px-6 py-4">
            <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
              Ödeme Seçenekleri
            </h2>
            <button
              type="button"
              class="cursor-pointer text-[12.5px] font-medium text-neutral-700 underline underline-offset-4 hover:text-black"
              @click="step = 1"
            >
              Adres Bilgilerine Dön
            </button>
          </div>

          <div class="space-y-6 p-6">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label
                v-for="opt in [
                  { value: 'credit-card', label: 'Kredi / Banka Kartı' },
                  { value: 'cash-on-delivery', label: 'Kapıda Ödeme' },
                  { value: 'bank-transfer', label: 'Havale / EFT' },
                ]"
                :key="opt.value"
                class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3 text-[13px] font-semibold transition-colors"
                :class="paymentMethod === opt.value ? 'border-neutral-950 bg-neutral-50 text-neutral-950' : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'"
              >
                <input v-model="paymentMethod" type="radio" :value="opt.value" class="accent-black" />
                <span>{{ opt.label }}</span>
              </label>
            </div>

            <div v-if="paymentMethod === 'credit-card'" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label class="block text-[12px] font-semibold text-neutral-800">Kart Üzerindeki İsim</label>
                <input
                  v-model="cardHolder"
                  type="text"
                  autocomplete="cc-name"
                  placeholder="Ad Soyad"
                  class="mt-1.5 h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-[13.5px] outline-none focus:border-black"
                />
              </div>

              <div class="sm:col-span-2">
                <label class="block text-[12px] font-semibold text-neutral-800">Kart Numarası</label>
                <input
                  v-model="cardNumber"
                  type="text"
                  inputmode="numeric"
                  autocomplete="cc-number"
                  placeholder="0000 0000 0000 0000"
                  class="mt-1.5 h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-[13.5px] outline-none focus:border-black"
                />
                <p v-if="paymentErrors.cardNumber" class="mt-1 text-[11.5px] text-[#c8102e]">
                  {{ paymentErrors.cardNumber }}
                </p>
              </div>

              <div>
                <label class="block text-[12px] font-semibold text-neutral-800">Son Kullanma Tarihi (AA/YY)</label>
                <input
                  v-model="expiryDate"
                  type="text"
                  autocomplete="cc-exp"
                  placeholder="AA/YY"
                  class="mt-1.5 h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-[13.5px] outline-none focus:border-black"
                />
                <p v-if="paymentErrors.expiryDate" class="mt-1 text-[11.5px] text-[#c8102e]">
                  {{ paymentErrors.expiryDate }}
                </p>
              </div>

              <div>
                <label class="block text-[12px] font-semibold text-neutral-800">Güvenlik Kodu (CVV)</label>
                <input
                  v-model="cvv"
                  type="text"
                  inputmode="numeric"
                  autocomplete="cc-csc"
                  placeholder="CVV"
                  class="mt-1.5 h-[44px] w-full rounded-lg border border-neutral-300 px-3.5 text-[13.5px] outline-none focus:border-black"
                />
                <p v-if="paymentErrors.cvv" class="mt-1 text-[11.5px] text-[#c8102e]">
                  {{ paymentErrors.cvv }}
                </p>
              </div>
            </div>

            <p class="rounded-lg bg-[#f7f7f7] px-4 py-3 text-[12px] text-neutral-600">
              Ödeme bilgileriniz 256-Bit SSL şifreleme ile korunur ve sipariş kaydında kart numaranız saklanmaz.
            </p>
          </div>
        </div>
      </div>

      <!-- SAG SIPARIS OZETI -->
      <aside class="lg:sticky lg:top-6">
        <div class="flex items-baseline gap-2 border-b border-neutral-200 pb-3.5">
          <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
            Sipariş Özeti:
          </h2>
          <span class="text-[12.5px] text-neutral-500">{{ cartStore.itemCount }} Ürün</span>
        </div>

        <!-- Sepet Urun Listesi -->
        <div class="divide-y divide-neutral-100 border-b border-neutral-200 py-4">
          <div
            v-for="item in cartStore.items"
            :key="item.key"
            class="flex items-start gap-3.5 py-2 first:pt-0 last:pb-0"
          >
            <div class="flex size-[64px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-1">
              <img
                v-if="itemImageUrl(item)"
                :src="itemImageUrl(item)"
                :alt="item.name"
                class="max-h-full max-w-full object-contain"
              />
            </div>

            <div class="min-w-0 flex-1">
              <p class="text-[12px] leading-[1.4] text-neutral-900">
                {{ item.name }}
              </p>
              <p class="mt-2 text-[11.5px] text-neutral-700">
                Beden: <strong class="font-bold text-neutral-950">{{ item.size }},</strong>
                <span class="ml-1.5">Adet: <strong class="font-bold text-neutral-950">{{ item.quantity }}</strong></span>
              </p>
              <p class="mt-2 text-right text-[12.5px] font-bold text-neutral-950">
                {{ formatTLFull(item.price * item.quantity) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Tutar Dokumu -->
        <div class="space-y-2.5 border-b border-neutral-200 py-4 text-[12.5px]">
          <div class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Ürünlerin Toplamı ({{ cartStore.itemCount }} Ürün)</span>
            <span class="font-bold text-neutral-950">{{ formatTLFull(cartStore.subtotal) }}</span>
          </div>

          <div v-if="extraCartDiscount > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">SEPETTE EK %15 İNDİRİM</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(extraCartDiscount) }}</span>
          </div>

          <div v-if="cartStore.discount > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Kupon İndirimi</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(cartStore.discount) }}</span>
          </div>

          <div v-if="totalDiscounts > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">İndirimler Toplamı</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(totalDiscounts) }}</span>
          </div>

          <div v-if="shippingCost > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Kargo</span>
            <span class="font-bold text-neutral-950">{{ formatTLFull(shippingCost) }}</span>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 border-b border-neutral-200 py-4">
          <span class="text-[13.5px] font-medium text-neutral-900">Toplam</span>
          <span class="text-[15px] font-bold text-[#c8102e]">{{ formatTLFull(total) }}</span>
        </div>

        <button
          v-if="step === 1"
          type="button"
          class="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
          @click="goToPaymentStep"
        >
          Kaydet ve Devam Et
        </button>

        <button
          v-else
          type="button"
          :disabled="submitting"
          class="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
          @click="submitOrder"
        >
          {{ submitting ? 'Sipariş oluşturuluyor...' : 'Siparişi Onayla' }}
        </button>
      </aside>
    </div>
  </div>

  <!-- MODALLAR: Yeni Adres Ekle + Aydinlatma Metni -->
  <Teleport to="body">
    <div
      v-if="addressModalOpen"
      class="fixed inset-0 z-[80] grid place-items-center bg-black/50 p-4"
      @click.self="addressModalOpen = false"
    >
      <div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 class="text-[16px] font-bold text-neutral-950">
            {{ addressModalTarget === 'delivery' ? 'Yeni Teslimat Adresi Ekle' : 'Yeni Fatura Adresi Ekle' }}
          </h3>
          <button
            type="button"
            aria-label="Kapat"
            class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
            @click="addressModalOpen = false"
          >
            <X :size="18" />
          </button>
        </div>

        <form class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2" @submit.prevent="saveNewAddress">
          <div class="sm:col-span-2">
            <label class="block text-[12px] font-semibold text-neutral-800">Adres Başlığı</label>
            <input
              v-model="addressForm.title"
              type="text"
              placeholder="Örn: Ev, İş"
              class="mt-1 h-10 w-full rounded-lg border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.title" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.title }}</p>
          </div>

          <div>
            <label class="block text-[12px] font-semibold text-neutral-800">Ad Soyad</label>
            <input
              v-model="addressForm.fullName"
              type="text"
              autocomplete="name"
              class="mt-1 h-10 w-full rounded-lg border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.fullName" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.fullName }}</p>
          </div>

          <div>
            <label class="block text-[12px] font-semibold text-neutral-800">Telefon</label>
            <input
              v-model="addressForm.phone"
              type="tel"
              autocomplete="tel"
              placeholder="05XX XXX XX XX"
              class="mt-1 h-10 w-full rounded-lg border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.phone" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.phone }}</p>
          </div>

          <div>
            <label class="block text-[12px] font-semibold text-neutral-800">İl</label>
            <input
              v-model="addressForm.city"
              type="text"
              autocomplete="address-level1"
              class="mt-1 h-10 w-full rounded-lg border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.city" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.city }}</p>
          </div>

          <div>
            <label class="block text-[12px] font-semibold text-neutral-800">İlçe</label>
            <input
              v-model="addressForm.district"
              type="text"
              autocomplete="address-level2"
              class="mt-1 h-10 w-full rounded-lg border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.district" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.district }}</p>
          </div>

          <div class="sm:col-span-2">
            <label class="block text-[12px] font-semibold text-neutral-800">Açık Adres</label>
            <textarea
              v-model="addressForm.addressLine"
              rows="3"
              autocomplete="street-address"
              class="mt-1 w-full rounded-lg border border-neutral-300 p-3 text-[13px] outline-none focus:border-black"
            />
            <p v-if="addressErrors.addressLine" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.addressLine }}</p>
          </div>

          <div class="mt-2 flex justify-end gap-3 sm:col-span-2">
            <button
              type="button"
              class="h-10 cursor-pointer rounded-full border border-neutral-300 px-5 text-[13px] font-medium text-neutral-800 hover:border-black"
              @click="addressModalOpen = false"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              class="h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white hover:bg-black"
            >
              Adresi Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>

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
          Doğrulama ve sipariş süreçleri kapsamında paylaşılan kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca yalnızca kimlik doğrulama, teslimat ve sipariş bilgilendirme amaçlarıyla işlenir.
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
</template>
`

fs.writeFileSync(path.resolve('app/pages/odeme.vue'), odemeVue, 'utf8')
console.log('TAMAM: app/pages/odeme.vue gercek siteyle birebir guncellendi.')
