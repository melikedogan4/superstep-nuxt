<script setup lang="ts">
import { useAuthStore, type StoreAddress } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'
import { useToast } from '../../composables/useToast'
import EmptyState from '../../components/atoms/EmptyState.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'

const authStore = useAuthStore()
const uiStore = useUiStore()
const toast = useToast()

function addAddress(): void {
  uiStore.openAddressModal()
}

async function removeAddress(address: StoreAddress): Promise<void> {
  await authStore.removeAddress(address.id)
  toast.success('Adres silindi.')
}
</script>

<template>
  <section>
    <header class="flex flex-wrap items-end justify-between gap-3 border-b border-neutral-200 pb-5"><div><p class="text-xs font-bold uppercase text-neutral-500">Hesabım</p><h2 class="mt-2 text-2xl font-black uppercase">Adreslerim</h2></div><BaseButton size="sm" @click="addAddress">Yeni Adres Ekle</BaseButton></header>
    <EmptyState v-if="!authStore.addresses.length" class="mt-5" title="Kayıtlı adresin yok" description="Teslimat adımlarını hızlandırmak için yeni adres ekle."><template #action><button type="button" @click="addAddress">Adres Ekle</button></template></EmptyState>
    <div v-else class="mt-5 grid gap-3 md:grid-cols-2">
      <article v-for="address in authStore.addresses" :key="address.id" class="border border-neutral-200 p-4">
        <div class="flex items-start justify-between gap-3"><div><h3 class="text-sm font-bold uppercase">{{ address.title || 'Adres' }}</h3><p class="mt-2 text-sm">{{ address.fullName }}</p></div><span v-if="address.isDefault" class="text-[10px] font-bold uppercase text-neutral-500">Varsayılan</span></div>
        <p class="mt-2 text-xs leading-5 text-neutral-600">{{ address.phone }}<br />{{ address.city }} / {{ address.district }}<br />{{ address.address || address.addressLine }}</p>
        <div class="mt-4 flex gap-3"><button type="button" class="text-xs font-bold text-red-700 underline" @click="removeAddress(address)">Sil</button></div>
      </article>
    </div>
  </section>
</template>