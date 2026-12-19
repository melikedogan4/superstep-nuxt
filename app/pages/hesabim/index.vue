<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, type StoreUser } from '../../stores/authStore'
import { useOrdersStore } from '../../stores/ordersStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useToast } from '../../composables/useToast'
import BaseButton from '../../components/atoms/BaseButton.vue'
import BaseInput from '../../components/atoms/BaseInput.vue'
import FormField from '../../components/molecules/FormField.vue'

const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const favoritesStore = useFavoritesStore()
const router = useRouter()
const toast = useToast()
const profile = ref({ firstName: '', lastName: '', email: '', phone: '' })
const saving = ref<boolean>(false)

watch((): StoreUser | null => authStore.user, (user: StoreUser | null): void => {
  if (!user) return
  profile.value = { firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone }
}, { immediate: true })

async function saveProfile(): Promise<void> {
  saving.value = true
  try {
    const updated = await authStore.updateProfile({
      ...profile.value,
      name: `${profile.value.firstName} ${profile.value.lastName}`.trim(),
    })
    if (updated) toast.success('Profil bilgilerin güncellendi.')
    else toast.error('Profil güncellenemedi.')
  } finally {
    saving.value = false
  }
}

async function logout(): Promise<void> {
  await authStore.logout()
  toast.info('Oturumun kapatıldı.')
  await router.replace('/')
}
</script>

<template>
  <div v-if="authStore.user">
    <header class="border-b border-neutral-200 pb-5">
      <p class="text-xs font-bold uppercase text-neutral-500">Merhaba, {{ authStore.user.firstName || authStore.user.name }}</p>
      <h2 class="mt-2 text-2xl font-black uppercase">Profilim</h2>
    </header>
    <div class="mt-5 grid gap-3 sm:grid-cols-3">
      <NuxtLink to="/hesabim/siparislerim" class="border border-neutral-200 p-4 hover:border-black"><span class="block text-xs text-neutral-500">Siparişler</span><strong class="mt-1 block text-xl">{{ authStore.orders.length || ordersStore.orders.length }}</strong></NuxtLink>
      <NuxtLink to="/hesabim/adreslerim" class="border border-neutral-200 p-4 hover:border-black"><span class="block text-xs text-neutral-500">Kayıtlı adresler</span><strong class="mt-1 block text-xl">{{ authStore.addresses.length }}</strong></NuxtLink>
      <NuxtLink to="/hesabim/favorilerim" class="border border-neutral-200 p-4 hover:border-black"><span class="block text-xs text-neutral-500">Favoriler</span><strong class="mt-1 block text-xl">{{ favoritesStore.favoriteCount }}</strong></NuxtLink>
    </div>
    <form class="mt-7 grid gap-4 sm:grid-cols-2" @submit.prevent="saveProfile">
      <FormField label="Ad" html-for="account-first-name" required><BaseInput id="account-first-name" v-model="profile.firstName" label="" autocomplete="given-name" /></FormField>
      <FormField label="Soyad" html-for="account-last-name" required><BaseInput id="account-last-name" v-model="profile.lastName" label="" autocomplete="family-name" /></FormField>
      <FormField label="E-posta" html-for="account-email"><BaseInput id="account-email" v-model="profile.email" label="" type="email" autocomplete="email" /></FormField>
      <FormField label="Telefon" html-for="account-phone"><BaseInput id="account-phone" v-model="profile.phone" label="" type="tel" autocomplete="tel" /></FormField>
      <div class="flex flex-wrap gap-3 sm:col-span-2"><BaseButton type="submit" :disabled="saving">{{ saving ? 'Kaydediliyor...' : 'Profili Kaydet' }}</BaseButton><BaseButton variant="ghost" @click="logout">Çıkış Yap</BaseButton></div>
    </form>
  </div>
</template>