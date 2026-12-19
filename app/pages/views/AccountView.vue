<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, type AddressInput, type StoreOrder, type StoreOrderItem } from '../../stores/authStore'
import BaseInput from '../../components/atoms/BaseInput.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseBadge from '../../components/atoms/BaseBadge.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'

type AccountTabId = 'profile' | 'orders' | 'addresses'
type AccountOrder = Omit<StoreOrder, 'items'> & {
  items: Array<StoreOrderItem | string>
  delivery?: string
  payment?: string
}

interface ProfileForm {
  firstName: string
  lastName: string
  email: string
  phone: string
}

type AddressDraft = Required<Pick<AddressInput, 'title' | 'fullName' | 'phone' | 'city' | 'district' | 'address' | 'invoiceType'>>

interface AccountTab {
  id: AccountTabId
  label: string
}

const auth = useAuthStore()
const router = useRouter()
const activeTab = ref<AccountTabId>('profile')
const selectedOrder = ref<string | null>(null)
const profile = ref<ProfileForm>({ firstName: auth.user?.firstName || auth.user?.name?.split(' ')[0] || '', lastName: auth.user?.lastName || '', email: auth.user?.email || '', phone: auth.user?.phone || '' })
const addressDraft = ref<AddressDraft>({ title: '', fullName: '', phone: '', city: '', district: '', address: '', invoiceType: 'Bireysel' })
const addressFormOpen = ref<boolean>(false)
const saved = ref<boolean>(false)
const currency = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
const tabs: AccountTab[] = [{ id: 'profile', label: 'Profil Bilgilerim' }, { id: 'orders', label: 'Siparişlerim' }, { id: 'addresses', label: 'Adreslerim' }]
const userOrders = computed<AccountOrder[]>((): AccountOrder[] => auth.orders.filter((order: StoreOrder): boolean => order.userId === auth.user?.id || (!order.userId && order.email?.toLocaleLowerCase('tr-TR') === auth.user?.email?.toLocaleLowerCase('tr-TR'))))

watch((): boolean => auth.isAuthenticated, (authenticated: boolean): void => { if (!authenticated) router.replace({ path: '/giris', query: { redirect: '/hesabim' } }) }, { immediate: true })

function saveProfile(): void {
  auth.updateProfile({ ...profile.value, name: `${profile.value.firstName} ${profile.value.lastName}`.trim() })
  saved.value = true
}

function logout(): void {
  auth.logout()
  router.push('/')
}

function saveAddress(): void {
  auth.addAddress(addressDraft.value)
  addressDraft.value = { title: '', fullName: '', phone: '', city: '', district: '', address: '', invoiceType: 'Bireysel' }
  addressFormOpen.value = false
}
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12">
    <p class="text-xs font-bold uppercase text-neutral-500">SuperMember hesabı</p><h1 class="mt-2 text-3xl font-black uppercase">Hesabım</h1>
    <div v-if="auth.isAuthenticated" class="mt-7 grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside class="border-y border-neutral-200 lg:border"><div class="border-b border-neutral-200 p-4"><p class="text-sm font-bold">{{ auth.user?.name }}</p><p class="mt-1 text-xs text-neutral-500">{{ auth.user?.email }}</p></div><nav class="grid sm:grid-cols-3 lg:grid-cols-1" aria-label="Hesap menüsü"><button v-for="tab in tabs" :key="tab.id" type="button" class="border-b border-neutral-100 px-4 py-3 text-left text-xs font-bold uppercase" :class="activeTab === tab.id ? 'bg-neutral-100' : ''" @click="activeTab = tab.id">{{ tab.label }}</button><RouterLink to="/favoriler" class="border-b border-neutral-100 px-4 py-3 text-xs font-bold uppercase">Favorilerim</RouterLink><button type="button" class="px-4 py-3 text-left text-xs font-bold uppercase text-rose-700" @click="logout">Çıkış Yap</button></nav></aside>
      <section v-if="activeTab === 'profile'"><h2 class="text-xl font-black uppercase">Profil Bilgilerim</h2><form class="mt-5 grid gap-4 sm:grid-cols-2" @submit.prevent="saveProfile"><BaseInput v-model="profile.firstName" label="Ad" autocomplete="given-name" /><BaseInput v-model="profile.lastName" label="Soyad" autocomplete="family-name" /><BaseInput v-model="profile.email" label="E-posta" type="email" autocomplete="email" /><BaseInput v-model="profile.phone" label="Telefon" type="tel" autocomplete="tel" /><div class="sm:col-span-2"><BaseButton type="submit">Bilgilerimi Kaydet</BaseButton><span v-if="saved" class="ml-3 text-xs text-emerald-700">Bilgilerin güncellendi.</span></div></form></section>
      <section v-else-if="activeTab === 'orders'"><h2 class="text-xl font-black uppercase">Siparişlerim</h2><div v-if="userOrders.length" class="mt-5 divide-y divide-neutral-200 border-y border-neutral-200"><article v-for="order in userOrders" :key="order.id" class="py-4"><div class="flex flex-wrap items-center justify-between gap-3"><div><p class="text-sm font-bold">{{ order.id }}</p><p class="mt-1 text-xs text-neutral-500">{{ order.date }} · {{ currency.format(order.total) }}</p></div><div class="flex items-center gap-3"><BaseBadge :label="order.status" /><button type="button" class="text-xs font-bold underline" @click="selectedOrder = selectedOrder === order.id ? null : order.id">{{ selectedOrder === order.id ? 'Detayı Kapat' : 'Sipariş Detayı' }}</button><RouterLink to="/siparis-takip" class="text-xs font-bold underline">Kargo Takip</RouterLink></div></div><div v-if="selectedOrder === order.id" class="mt-4 border-t border-neutral-100 pt-4"><p v-for="(item, index) in order.items" :key="index" class="text-sm">{{ typeof item === 'string' ? item : `${item.name} × ${item.quantity}` }}</p><p class="mt-2 text-xs text-neutral-500">{{ order.delivery || 'Standart Kargo' }} · {{ order.payment || 'Ödeme tamamlandı' }}</p></div></article></div><EmptyState v-else title="Henüz siparişin yok" description="İlk favori ürünlerini keşfet." /></section>
      <section v-else><div class="flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-xl font-black uppercase">Adreslerim</h2><p class="mt-1 text-sm text-neutral-500">{{ auth.addresses.length }} kayıtlı adres</p></div><BaseButton size="sm" @click="addressFormOpen = !addressFormOpen">{{ addressFormOpen ? 'Vazgeç' : 'Yeni Adres Ekle' }}</BaseButton></div>
        <form v-if="addressFormOpen" class="mt-5 grid gap-4 border border-neutral-200 p-4 sm:grid-cols-2" @submit.prevent="saveAddress"><BaseInput v-model="addressDraft.title" label="Adres Başlığı" placeholder="Ev, İş" /><BaseInput v-model="addressDraft.fullName" label="Ad Soyad" /><BaseInput v-model="addressDraft.phone" label="Telefon" type="tel" /><BaseInput v-model="addressDraft.city" label="İl" /><BaseInput v-model="addressDraft.district" label="İlçe" /><label class="grid gap-2 text-sm font-semibold sm:col-span-2">Açık Adres<textarea v-model="addressDraft.address" required rows="3" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea></label><label class="grid gap-2 text-sm font-semibold">Fatura Tipi<select v-model="addressDraft.invoiceType" class="h-12 border border-neutral-300 bg-white px-3 text-sm"><option>Bireysel</option><option>Kurumsal</option></select></label><div class="flex items-end"><BaseButton type="submit">Adresi Kaydet</BaseButton></div></form>
        <div class="mt-5 grid gap-3 md:grid-cols-2"><article v-for="address in auth.addresses" :key="address.id" class="border border-neutral-200 p-4"><div class="flex justify-between gap-3"><h3 class="text-sm font-bold">{{ address.title || 'Adres' }} · {{ address.fullName }}</h3><button type="button" class="text-xs underline" @click="auth.removeAddress(address.id)">Sil</button></div><p class="mt-2 text-xs leading-5 text-neutral-600">{{ address.phone }}<br />{{ address.city }} / {{ address.district }}<br />{{ address.address }}</p></article></div><p v-if="!auth.addresses.length && !addressFormOpen" class="mt-5 text-sm text-neutral-500">Henüz kayıtlı adresin bulunmuyor.</p></section>
    </div>
  </div>
</template>