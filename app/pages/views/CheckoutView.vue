<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCartStore } from '../../stores/cartStore'
import { useAuthStore, type StoreOrder } from '../../stores/authStore'
import { useOrdersStore } from '../../stores/ordersStore'
import { useStoresStore } from '../../stores/storesStore'
import type { StoreLocation } from '~/types'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseInput from '../../components/atoms/BaseInput.vue'
import { Check, CircleCheck } from 'lucide-vue-next'

interface ConfirmedOrder extends StoreOrder {
  delivery: string
  store: StoreLocation | null
  payment: string
  installments: number | null
}

const cart = useCartStore()
const auth = useAuthStore()
const orders = useOrdersStore()
const storesStore = useStoresStore()

const selectedAddress = ref<string>(auth.addresses[0]?.id || 'new')
const selectedDelivery = ref<'standard' | 'store'>('standard')
const selectedStore = ref('')
const paymentMethod = ref<'card' | 'garantipay'>('card')
const installments = ref(1)
const termsAccepted = ref(false)
const errors = ref<string[]>([])
const confirmation = ref<ConfirmedOrder | null>(null)
const customerEmail = ref(auth.user?.email || '')
const newAddress = ref({ fullName: '', phone: '', city: '', district: '', address: '', invoiceType: 'Bireysel' })
const card = ref({ number: '', name: '', expiry: '', cvv: '' })

const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const payable = computed<number>(() => Math.max(0, cart.total - (selectedDelivery.value === 'store' ? cart.shipping : 0)))
const installmentOptions = computed(() => [1, 2, 3, 4].map((count) => ({ count, amount: Math.ceil(payable.value / count) })))
const finalAddress = computed(() =>
  selectedAddress.value === 'new'
    ? newAddress.value
    : auth.addresses.find((address) => address.id === selectedAddress.value)
)

async function submitOrder(): Promise<void> {
  errors.value = []
  if (!cart.items.length) errors.value.push('Sepetinde sipariş oluşturulabilecek ürün bulunmuyor.')
  if (!customerEmail.value.trim() || !/^\S+@\S+\.\S+$/.test(customerEmail.value)) errors.value.push('Sipariş takibi için geçerli bir e-posta adresi gir.')
  if (!finalAddress.value?.fullName || !finalAddress.value?.phone || !finalAddress.value?.city || !finalAddress.value?.district || !finalAddress.value?.address) errors.value.push('Teslimat adresindeki tüm alanları doldur.')
  if (selectedDelivery.value === 'store' && !selectedStore.value) errors.value.push('Teslim alacağın mağazayı seç.')
  if (selectedAddress.value === 'new' && newAddress.value.phone && !/^\+?[0-9\s()-]{10,18}$/.test(newAddress.value.phone)) errors.value.push('Telefon numarasını kontrol et.')
  if (paymentMethod.value === 'card' && (!card.value.number || !card.value.name || !card.value.expiry || !card.value.cvv)) errors.value.push('Kart bilgilerini eksiksiz doldur.')
  if (paymentMethod.value === 'card' && card.value.number && !/^[0-9\s-]{12,23}$/.test(card.value.number)) errors.value.push('Kart numarası geçerli görünmüyor.')
  if (paymentMethod.value === 'card' && card.value.cvv && !/^\d{3,4}$/.test(card.value.cvv)) errors.value.push('Güvenlik kodu 3 veya 4 haneli olmalı.')
  if (paymentMethod.value === 'card' && card.value.expiry && !/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/.test(card.value.expiry)) errors.value.push('Son kullanma tarihini AA/YY biçiminde gir.')
  if (!termsAccepted.value) errors.value.push('Ön bilgilendirme ve satış sözleşmesini onayla.')
  if (errors.value.length) return

  if (selectedAddress.value === 'new') {
    await auth.addAddress({ ...newAddress.value, title: 'Teslimat Adresi' })
  }

  const id = `SS-${new Date().getFullYear()}${String(Math.floor(1000 + Math.random() * 9000))}`
  const order: ConfirmedOrder = {
    id,
    orderNumber: id,
    date: new Date().toLocaleDateString('tr-TR'),
    subtotal: cart.subtotal,
    discount: cart.discount,
    shipping: selectedDelivery.value === 'store' ? 0 : cart.shipping,
    total: payable.value,
    status: 'Sipariş Alındı',
    stage: 0,
    email: customerEmail.value.trim(),
    userId: auth.user?.uid,
    couponCode: cart.couponCode || undefined,
    address: finalAddress.value,
    delivery: selectedDelivery.value === 'store' ? 'Mağazadan Teslim Al' : 'Standart Kargo',
    store: storesStore.stores.find((store) => store.id === selectedStore.value) || null,
    payment: paymentMethod.value === 'card' ? 'Kredi/Banka Kartı' : 'GarantiPay',
    paymentMethod: paymentMethod.value,
    installments: paymentMethod.value === 'card' ? installments.value : null,
    items: cart.items.map((item) => ({ ...item })),
  }

  try {
    order.id = await orders.createOrder(order)
    auth.addOrder(order)
    confirmation.value = order
    cart.clearCart()
  } catch {
    errors.value.push('Sipariş kaydedilemedi. Lütfen tekrar dene.')
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-10">
    <section v-if="confirmation" class="mx-auto max-w-2xl py-12 text-center"><CircleCheck :size="52" class="mx-auto" /><p class="mt-5 text-xs font-bold uppercase text-neutral-500">Siparişin alındı</p><h1 class="mt-2 text-3xl font-black uppercase">Teşekkürler!</h1><p class="mt-3 text-sm text-neutral-600">Sipariş numaran: <strong>{{ confirmation.id }}</strong></p><p class="mt-2 text-sm text-neutral-600">{{ currency.format(confirmation.total) }} · {{ confirmation.delivery }}</p><RouterLink to="/siparis-takip" class="mt-7 inline-flex"><BaseButton>Siparişimi Takip Et</BaseButton></RouterLink></section>
    <template v-else>
      <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep / Güvenli Ödeme</p><h1 class="mt-2 text-3xl font-black uppercase">Ödeme</h1></header>
      <div class="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form class="space-y-6" @submit.prevent="submitOrder">
          <section class="border border-neutral-200 p-5 sm:p-6"><h2 class="text-lg font-black uppercase">Sipariş İletişim Bilgisi</h2><p class="mt-1 text-xs text-neutral-500">Sipariş onayı ve takip bilgisi bu adrese gönderilir.</p><div class="mt-4 max-w-md"><BaseInput v-model="customerEmail" label="E-posta" type="email" autocomplete="email" /></div></section>
          <section class="border border-neutral-200 p-5 sm:p-6"><h2 class="text-lg font-black uppercase">1. Teslimat Adresi</h2>
            <div v-if="auth.addresses.length" class="mt-4 grid gap-3 sm:grid-cols-2"><label v-for="address in auth.addresses" :key="address.id" class="cursor-pointer border p-4" :class="selectedAddress === address.id ? 'border-black' : 'border-neutral-200'"><span class="flex items-start gap-3"><input v-model="selectedAddress" type="radio" :value="address.id" /><span><strong class="text-sm">{{ address.title || 'Adres' }} / {{ address.fullName }}</strong><span class="mt-1 block text-xs leading-5 text-neutral-600">{{ address.city }}, {{ address.district }} · {{ address.address }}</span></span></span></label></div>
            <label class="mt-4 flex items-center gap-3 text-sm"><input v-model="selectedAddress" type="radio" value="new" />Yeni Adres Ekle</label>
            <div v-if="selectedAddress === 'new'" class="mt-4 grid gap-4 sm:grid-cols-2"><BaseInput v-model="newAddress.fullName" label="Ad Soyad" autocomplete="name" /><BaseInput v-model="newAddress.phone" label="Telefon" type="tel" autocomplete="tel" /><BaseInput v-model="newAddress.city" label="İl" autocomplete="address-level1" /><BaseInput v-model="newAddress.district" label="İlçe" autocomplete="address-level2" /><label class="grid gap-2 text-sm font-semibold text-neutral-800 sm:col-span-2">Açık Adres<textarea v-model="newAddress.address" rows="3" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea></label><label class="grid gap-2 text-sm font-semibold">Fatura Tipi<select v-model="newAddress.invoiceType" class="h-12 border border-neutral-300 bg-white px-3 text-sm"><option>Bireysel</option><option>Kurumsal</option></select></label></div>
          </section>
          <section class="border border-neutral-200 p-5 sm:p-6"><h2 class="text-lg font-black uppercase">2. Kargo & Teslimat</h2><div class="mt-4 grid gap-3 sm:grid-cols-2"><label class="flex cursor-pointer gap-3 border p-4" :class="selectedDelivery === 'standard' ? 'border-black' : 'border-neutral-200'"><input v-model="selectedDelivery" type="radio" value="standard" /><span><strong class="text-sm">Standart Kargo</strong><span class="mt-1 block text-xs text-neutral-600">2-5 iş günü · {{ cart.shipping ? currency.format(cart.shipping) : 'Ücretsiz' }}</span></span></label><label class="flex cursor-pointer gap-3 border p-4" :class="selectedDelivery === 'store' ? 'border-black' : 'border-neutral-200'"><input v-model="selectedDelivery" type="radio" value="store" /><span><strong class="text-sm">Mağazadan Teslim Al</strong><span class="mt-1 block text-xs text-neutral-600">Sana uygun mağazayı seç</span></span></label></div><select v-if="selectedDelivery === 'store'" v-model="selectedStore" class="mt-4 h-12 w-full border border-neutral-300 bg-white px-3 text-sm"><option value="">Mağaza seç</option><option v-for="store in storesStore.stores" :key="store.id" :value="store.id">{{ store.name }} · {{ store.city }} / {{ store.district }}</option></select></section>
          <section class="border border-neutral-200 p-5 sm:p-6"><h2 class="text-lg font-black uppercase">3. Ödeme</h2><div class="mt-4 grid gap-3 sm:grid-cols-2"><label class="flex cursor-pointer gap-3 border p-4" :class="paymentMethod === 'card' ? 'border-black' : 'border-neutral-200'"><input v-model="paymentMethod" type="radio" value="card" /><span><strong class="text-sm">Kredi / Banka Kartı</strong><span class="mt-1 block text-xs text-neutral-600">Güvenli kart ödemesi</span></span></label><label class="flex cursor-pointer gap-3 border p-4" :class="paymentMethod === 'garantipay' ? 'border-black' : 'border-neutral-200'"><input v-model="paymentMethod" type="radio" value="garantipay" /><span><strong class="text-sm">GarantiPay</strong><span class="mt-1 block text-xs text-emerald-700">8.000 TL ve üzeri alışverişe 1.000 TL bonus!</span></span></label></div>
            <div v-if="paymentMethod === 'card'" class="mt-4 grid gap-4 sm:grid-cols-2"><BaseInput v-model="card.number" label="Kart Numarası" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" /><BaseInput v-model="card.name" label="Kart Üzerindeki Ad Soyad" autocomplete="cc-name" /><BaseInput v-model="card.expiry" label="Son Kullanma Tarihi" autocomplete="cc-exp" placeholder="AA/YY" /><BaseInput v-model="card.cvv" label="Güvenlik Kodu" type="password" autocomplete="cc-csc" /><fieldset class="sm:col-span-2"><legend class="mb-2 text-xs font-bold uppercase">Bonus karta özel vade farksız taksit</legend><div class="grid grid-cols-2 gap-2 sm:grid-cols-4"><label v-for="option in installmentOptions" :key="option.count" class="flex cursor-pointer items-center gap-2 border p-3 text-xs"><input v-model="installments" type="radio" :value="option.count" />{{ option.count }} taksit · {{ currency.format(option.amount) }}</label></div></fieldset></div>
            <p v-else class="mt-4 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">GarantiPay ile 8.000 TL ve üzeri alışverişe 1.000 TL bonus kampanyası.</p>
          </section>
          <div v-if="errors.length" class="border border-rose-300 bg-rose-50 p-4 text-sm text-rose-700" role="alert"><p v-for="error in errors" :key="error">{{ error }}</p></div>
          <label class="flex items-start gap-3 text-xs leading-5 text-neutral-700"><input v-model="termsAccepted" type="checkbox" class="mt-1" /><span><RouterLink to="/yardim" class="underline">Ön Bilgilendirme Koşulları</RouterLink> ve <RouterLink to="/yardim" class="underline">Mesafeli Satış Sözleşmesi</RouterLink>'ni okudum, onaylıyorum.</span></label>
          <BaseButton type="submit" size="lg" class="w-full sm:w-auto" :disabled="orders.saving"><Check :size="17" class="mr-2" />{{ orders.saving ? 'Sipariş Kaydediliyor...' : 'Siparişi Onayla' }}</BaseButton>
        </form>
        <aside class="border border-neutral-200 p-5 lg:sticky lg:top-6"><h2 class="text-lg font-black uppercase">Sipariş Özeti</h2><div class="mt-4 divide-y divide-neutral-200"> <div v-for="item in cart.items" :key="`${item.productId}-${item.size}`" class="flex justify-between gap-3 py-3 text-sm"><span>{{ item.brand }} {{ item.name }} × {{ item.quantity }} <span class="block text-xs text-neutral-500">Numara {{ item.size }}</span></span><strong class="shrink-0">{{ currency.format(item.price * item.quantity) }}</strong></div></div><dl class="space-y-3 border-t border-neutral-200 pt-4 text-sm"><div class="flex justify-between"><dt>Ara toplam</dt><dd>{{ currency.format(cart.subtotal) }}</dd></div><div v-if="cart.discount" class="flex justify-between text-emerald-700"><dt>İndirim</dt><dd>-{{ currency.format(cart.discount) }}</dd></div><div class="flex justify-between"><dt>Kargo</dt><dd>{{ selectedDelivery === 'store' || !cart.shipping ? 'Ücretsiz' : currency.format(cart.shipping) }}</dd></div><div class="flex justify-between border-t border-neutral-200 pt-3 text-base font-black"><dt>Toplam</dt><dd>{{ currency.format(payable) }}</dd></div></dl><RouterLink to="/sepet" class="mt-5 block text-center text-xs underline">Sepete dön</RouterLink></aside>
      </div>
    </template>
  </div>
</template>