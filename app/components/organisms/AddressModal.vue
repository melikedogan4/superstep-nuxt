<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useAuthStore, type AddressInput, type StoreAddress } from '../../stores/authStore'
import { useUiStore } from '../../stores/uiStore'
import { useFormValidation } from '../../composables/useFormValidation'
import { useToast } from '../../composables/useToast'
import BaseButton from '../atoms/BaseButton.vue'
import BaseInput from '../atoms/BaseInput.vue'
import FormField from '../molecules/FormField.vue'

interface AddressForm {
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  address: string
}

type AddressField = keyof AddressForm

const props = withDefaults(defineProps<{
  address?: StoreAddress | null
}>(), {
  address: null,
})

const authStore = useAuthStore()
const uiStore = useUiStore()
const validation = useFormValidation()
const toast = useToast()
const dialogRef = ref<HTMLElement | null>(null)
const previousFocus = ref<HTMLElement | null>(null)
const form = ref<AddressForm>(createEmptyForm())
const errors = ref<Record<AddressField, string>>(createEmptyErrors())
const submitting = ref<boolean>(false)

function createEmptyForm(): AddressForm {
  return { title: '', fullName: '', phone: '', city: '', district: '', address: '' }
}

function createEmptyErrors(): Record<AddressField, string> {
  return { title: '', fullName: '', phone: '', city: '', district: '', address: '' }
}

function populateForm(address: StoreAddress | null): void {
  form.value = address
    ? {
        title: address.title,
        fullName: address.fullName,
        phone: address.phone,
        city: address.city,
        district: address.district,
        address: address.address || address.addressLine,
      }
    : createEmptyForm()
  errors.value = createEmptyErrors()
}

watch((): StoreAddress | null => props.address ?? null, (address: StoreAddress | null): void => {
  if (uiStore.addressModalOpen) populateForm(address)
})

watch((): boolean => uiStore.addressModalOpen, (isOpen: boolean): void => {
  if (!import.meta.client) return
  if (isOpen) {
    populateForm(props.address ?? null)
    const activeElement = document.activeElement
    previousFocus.value = activeElement instanceof HTMLElement ? activeElement : null
    void nextTick(() => dialogRef.value?.focus())
  } else {
    previousFocus.value?.focus()
    previousFocus.value = null
  }
})

function closeModal(): void {
  uiStore.closeAddressModal()
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && uiStore.addressModalOpen) closeModal()
}

function validateForm(): boolean {
  const nextErrors = createEmptyErrors()
  const requiredFields: AddressField[] = ['title', 'fullName', 'city', 'district', 'address']
  for (const field of requiredFields) {
    const result = validation.required(form.value[field], field === 'fullName' ? 'Ad soyad' : field === 'address' ? 'Açık adres' : field === 'title' ? 'Adres başlığı' : field === 'city' ? 'Şehir' : 'İlçe')
    if (!result.valid) nextErrors[field] = result.message
  }

  const phoneRequired = validation.required(form.value.phone, 'Telefon')
  const phoneResult = phoneRequired.valid ? validation.phone(form.value.phone) : phoneRequired
  if (!phoneResult.valid) nextErrors.phone = phoneResult.message

  errors.value = nextErrors
  return Object.values(nextErrors).every((message: string): boolean => message.length === 0)
}

async function saveAddress(): Promise<void> {
  if (!validateForm()) return

  submitting.value = true
  const input: AddressInput = { ...form.value, addressLine: form.value.address }
  try {
    if (props.address) {
      await authStore.updateAddress(props.address.id, input)
      toast.success('Adresin güncellendi.')
    } else {
      await authStore.addAddress(input)
      toast.success('Adresin kaydedildi.')
    }
    closeModal()
  } catch {
    toast.error('Adres kaydedilemedi. Lütfen tekrar dene.')
  } finally {
    submitting.value = false
  }
}

onMounted((): void => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted((): void => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.addressModalOpen" class="fixed inset-0 z-[85] grid place-items-center overflow-y-auto bg-black/55 p-4" @click.self="closeModal">
      <section ref="dialogRef" class="relative my-auto w-full max-w-2xl bg-white p-5 text-black shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="address-modal-title" tabindex="-1">
        <button type="button" class="absolute right-4 top-4 grid size-9 place-items-center" aria-label="Adres penceresini kapat" @click="closeModal"><X :size="20" /></button>
        <p class="text-xs font-bold uppercase text-neutral-500">Hesabım</p>
        <h2 id="address-modal-title" class="mt-2 text-2xl font-black uppercase">{{ props.address ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h2>
        <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="saveAddress">
          <FormField label="Adres Başlığı" html-for="address-title" required :error="errors.title">
            <BaseInput id="address-title" v-model="form.title" label="" autocomplete="off" />
          </FormField>
          <FormField label="Ad Soyad" html-for="address-full-name" required :error="errors.fullName">
            <BaseInput id="address-full-name" v-model="form.fullName" label="" autocomplete="name" />
          </FormField>
          <FormField label="Telefon" html-for="address-phone" required :error="errors.phone">
            <BaseInput id="address-phone" v-model="form.phone" label="" type="tel" autocomplete="tel" />
          </FormField>
          <FormField label="Şehir" html-for="address-city" required :error="errors.city">
            <BaseInput id="address-city" v-model="form.city" label="" autocomplete="address-level1" />
          </FormField>
          <FormField label="İlçe" html-for="address-district" required :error="errors.district">
            <BaseInput id="address-district" v-model="form.district" label="" autocomplete="address-level2" />
          </FormField>
          <FormField label="Açık Adres" html-for="address-line" required :error="errors.address" class="sm:col-span-2">
            <textarea id="address-line" v-model="form.address" rows="3" autocomplete="street-address" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea>
          </FormField>
          <div class="flex justify-end gap-3 sm:col-span-2">
            <BaseButton variant="secondary" :disabled="submitting" @click="closeModal">Vazgeç</BaseButton>
            <BaseButton type="submit" :disabled="submitting">{{ submitting ? 'Kaydediliyor...' : 'Adresi Kaydet' }}</BaseButton>
          </div>
        </form>
      </section>
    </div>
  </Teleport>
</template>