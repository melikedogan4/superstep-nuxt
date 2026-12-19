<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { PaymentMethod } from '~/types'
import type { StoreOrderItem } from '../stores/authStore'
import type { StoreCartItem } from '../stores/cartStore'
import type { OrderCreateInput } from '../stores/ordersStore'
import { useFormValidation } from '../composables/useFormValidation'
import { useFormatters } from '../composables/useFormatters'
import { useToast } from '../composables/useToast'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useOrdersStore } from '../stores/ordersStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import BaseButton from '../components/atoms/BaseButton.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import FormField from '../components/molecules/FormField.vue'

definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'] })

type CheckoutStep = 1 | 2 | 3
type ShippingMode = 'standard' | 'express'

interface CheckoutAddress {
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
}

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const validation = useFormValidation()
const formatters = useFormatters()
const toast = useToast()
const step = ref<CheckoutStep>(1)
const address = ref<CheckoutAddress>({ fullName: '', phone: '', city: '', district: '', addressLine: '' })
const addressErrors = ref<Record<keyof CheckoutAddress, string>>({ fullName: '', phone: '', city: '', district: '', addressLine: '' })
const shippingMode = ref<ShippingMode>('standard')
const paymentMethod = ref<PaymentMethod>('credit-card')
const cardNumber = ref<string>('')
const expiryDate = ref<string>('')
const cvv = ref<string>('')
const paymentErrors = ref<Record<'cardNumber' | 'expiryDate' | 'cvv', string>>({ cardNumber: '', expiryDate: '', cvv: '' })
const submitting = ref<boolean>(false)
const steps: Array<{ id: CheckoutStep; label: string }> = [
  { id: 1, label: 'Adres' },
  { id: 2, label: 'Kargo' },
  { id: 3, label: 'Ödeme' },
]
const shippingCost = computed<number>((): number => shippingMode.value === 'express' ? 199.9 : cartStore.shipping)
const total = computed<number>((): number => Math.max(0, cartStore.subtotal - cartStore.discount) + shippingCost.value)

function validateAddress(): boolean {
  const nextErrors: Record<keyof CheckoutAddress, string> = { fullName: '', phone: '', city: '', district: '', addressLine: '' }
  const fields: Array<{ key: keyof CheckoutAddress; label: string }> = [
    { key: 'fullName', label: 'Ad soyad' },
    { key: 'city', label: 'Şehir' },
    { key: 'district', label: 'İlçe' },
    { key: 'addressLine', label: 'Açık adres' },
  ]
  for (const field of fields) {
    const result = validation.required(address.value[field.key], field.label)
    if (!result.valid) nextErrors[field.key] = result.message
  }
  const phoneResult = validation.phone(address.value.phone)
  if (!phoneResult.valid) nextErrors.phone = phoneResult.message
  addressErrors.value = nextErrors
  return Object.values(nextErrors).every((message: string): boolean => message.length === 0)
}

function continueToShipping(): void {
  if (validateAddress()) step.value = 2
}

function validatePayment(): boolean {
  const nextErrors: Record<'cardNumber' | 'expiryDate' | 'cvv', string> = { cardNumber: '', expiryDate: '', cvv: '' }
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
    image: typeof item.image === 'string' ? item.image : item.image?.url,
    color: item.color,
    size: item.size,
    price: item.price,
    quantity: item.quantity,
  }))
}

async function submitOrder(): Promise<void> {
  if (!validatePayment() || !cartStore.items.length) return

  submitting.value = true
  const orderNumber = `SS-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`
  const orderItems = mapOrderItems(cartStore.items)
  const orderInput: OrderCreateInput = {
    id: orderNumber,
    orderNumber,
    total: total.value,
    subtotal: cartStore.subtotal,
    discount: cartStore.discount,
    shipping: shippingCost.value,
    paymentMethod: paymentMethod.value,
    email: authStore.user?.email,
    userId: authStore.user?.id,
    address: {
      fullName: address.value.fullName,
      phone: address.value.phone,
      city: address.value.city,
      district: address.value.district,
      address: address.value.addressLine,
      addressLine: address.value.addressLine,
    },
    items: orderItems,
  }

  try {
    const createdId = await ordersStore.createOrder(orderInput)
    authStore.addOrder({ ...orderInput, id: createdId })
    cartStore.clearCart()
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
  <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
    <section>
      <div class="mb-7 flex items-center gap-3" aria-label="Ödeme adımları">
        <template v-for="(item, index) in steps" :key="item.id">
          <div class="flex items-center gap-2 text-xs font-bold uppercase" :class="step >= item.id ? 'text-black' : 'text-neutral-400'"><span class="grid size-8 place-items-center rounded-full border" :class="step >= item.id ? 'border-black bg-black text-white' : 'border-neutral-300'">{{ item.id }}</span><span class="hidden sm:inline">{{ item.label }}</span></div>
          <span v-if="index < steps.length - 1" class="h-px flex-1 bg-neutral-200" aria-hidden="true"></span>
        </template>
      </div>
      <section v-if="step === 1">
        <h1 class="text-xl font-black uppercase">Teslimat Adresi</h1>
        <form class="mt-5 grid gap-4 sm:grid-cols-2" @submit.prevent="continueToShipping">
          <FormField label="Ad Soyad" html-for="checkout-name" required :error="addressErrors.fullName"><BaseInput id="checkout-name" v-model="address.fullName" label="" autocomplete="name" /></FormField>
          <FormField label="Telefon" html-for="checkout-phone" required :error="addressErrors.phone"><BaseInput id="checkout-phone" v-model="address.phone" label="" type="tel" autocomplete="tel" /></FormField>
          <FormField label="Şehir" html-for="checkout-city" required :error="addressErrors.city"><BaseInput id="checkout-city" v-model="address.city" label="" autocomplete="address-level1" /></FormField>
          <FormField label="İlçe" html-for="checkout-district" required :error="addressErrors.district"><BaseInput id="checkout-district" v-model="address.district" label="" autocomplete="address-level2" /></FormField>
          <FormField label="Açık Adres" html-for="checkout-address" required :error="addressErrors.addressLine" class="sm:col-span-2"><textarea id="checkout-address" v-model="address.addressLine" rows="3" autocomplete="street-address" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea></FormField>
          <div class="sm:col-span-2"><BaseButton type="submit">Kargo Adımına Geç</BaseButton></div>
        </form>
      </section>
      <section v-else-if="step === 2">
        <h1 class="text-xl font-black uppercase">Kargo Seçimi</h1>
        <div class="mt-5 grid gap-3">
          <label class="flex cursor-pointer items-center justify-between border p-4" :class="shippingMode === 'standard' ? 'border-black' : 'border-neutral-300'"><span class="flex items-center gap-3"><input v-model="shippingMode" type="radio" value="standard" /><span><strong class="block text-sm">Standart Kargo</strong><span class="mt-1 block text-xs text-neutral-500">{{ cartStore.shippingEstimate }}</span></span></span><strong class="text-sm">{{ cartStore.shipping ? formatters.formatCurrency(cartStore.shipping) : 'Ücretsiz' }}</strong></label>
          <label class="flex cursor-pointer items-center justify-between border p-4" :class="shippingMode === 'express' ? 'border-black' : 'border-neutral-300'"><span class="flex items-center gap-3"><input v-model="shippingMode" type="radio" value="express" /><span><strong class="block text-sm">Hızlı Kargo</strong><span class="mt-1 block text-xs text-neutral-500">Öncelikli gönderim</span></span></span><strong class="text-sm">{{ formatters.formatCurrency(199.9) }}</strong></label>
        </div>
        <div class="mt-6 flex justify-between"><BaseButton variant="ghost" @click="step = 1">Geri</BaseButton><BaseButton @click="step = 3">Ödeme Adımına Geç</BaseButton></div>
      </section>
      <section v-else>
        <h1 class="text-xl font-black uppercase">Ödeme Yöntemi</h1>
        <div class="mt-5 grid gap-3 sm:grid-cols-3">
          <label v-for="option in [{ value: 'credit-card', label: 'Kredi Kartı' }, { value: 'cash-on-delivery', label: 'Kapıda Ödeme' }, { value: 'bank-transfer', label: 'Havale / EFT' }]" :key="option.value" class="flex cursor-pointer items-center gap-2 border p-3 text-sm font-semibold" :class="paymentMethod === option.value ? 'border-black' : 'border-neutral-300'"><input v-model="paymentMethod" type="radio" :value="option.value" />{{ option.label }}</label>
        </div>
        <div v-if="paymentMethod === 'credit-card'" class="mt-5 grid gap-4 sm:grid-cols-2">
          <FormField label="Kart Numarası" html-for="payment-card-number" required :error="paymentErrors.cardNumber" class="sm:col-span-2"><BaseInput id="payment-card-number" v-model="cardNumber" label="" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" /></FormField>
          <FormField label="Son Kullanma (AA/YY)" html-for="payment-expiry" required :error="paymentErrors.expiryDate"><BaseInput id="payment-expiry" v-model="expiryDate" label="" autocomplete="cc-exp" placeholder="AA/YY" /></FormField>
          <FormField label="CVV" html-for="payment-cvv" required :error="paymentErrors.cvv"><BaseInput id="payment-cvv" v-model="cvv" label="" inputmode="numeric" autocomplete="cc-csc" placeholder="CVV" /></FormField>
        </div>
        <BaseAlert class="mt-5" type="info">Kart bilgileri yalnızca form doğrulaması için kullanılır ve sipariş kaydına eklenmez.</BaseAlert>
        <div class="mt-6 flex justify-between"><BaseButton variant="ghost" @click="step = 2">Geri</BaseButton><BaseButton :disabled="submitting" @click="submitOrder">{{ submitting ? 'Sipariş oluşturuluyor...' : 'Siparişi Onayla' }}</BaseButton></div>
      </section>
    </section>
    <aside class="h-fit border border-neutral-200 p-5">
      <h2 class="text-sm font-black uppercase">Sipariş Özeti</h2>
      <div class="mt-4 grid gap-3 border-b border-neutral-200 pb-4 text-xs">
        <p v-for="item in cartStore.items" :key="item.key" class="flex justify-between gap-3"><span class="min-w-0 truncate">{{ item.name }} × {{ item.quantity }}</span><span class="shrink-0">{{ formatters.formatCurrency(item.price * item.quantity) }}</span></p>
      </div>
      <div class="mt-4 grid gap-3 text-sm"><p class="flex justify-between"><span>Ara toplam</span><span>{{ formatters.formatCurrency(cartStore.subtotal) }}</span></p><p v-if="cartStore.discount" class="flex justify-between text-green-700"><span>İndirim</span><span>-{{ formatters.formatCurrency(cartStore.discount) }}</span></p><p class="flex justify-between"><span>Kargo</span><span>{{ shippingCost ? formatters.formatCurrency(shippingCost) : 'Ücretsiz' }}</span></p><p class="flex justify-between border-t border-neutral-200 pt-3 font-black"><span>Toplam</span><span>{{ formatters.formatCurrency(total) }}</span></p></div>
    </aside>
  </div>
</template>