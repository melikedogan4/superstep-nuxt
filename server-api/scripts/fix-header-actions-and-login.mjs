import fs from 'node:fs'
import path from 'node:path'

// 1) Yeni bilesen: app/components/organisms/SearchOverlay.vue
const searchOverlayVue = `<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X } from 'lucide-vue-next'
import type { Product } from '~/types'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface PopularSearchItem {
  label: string
  type: 'Marka' | 'Koleksiyon' | 'Kategori'
  to: string
}

const props = defineProps<{
  open: boolean
  channel: HeaderChannel
  products: Product[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const router = useRouter()
const query = ref<string>('')
const inputRef = ref<HTMLInputElement | null>(null)

const popularSearches: PopularSearchItem[] = [
  { label: 'adidas', type: 'Marka', to: '/marka/adidas' },
  { label: 'New Balance 9060', type: 'Marka', to: '/arama?q=New%20Balance%209060' },
  { label: 'Puma Speedcat', type: 'Koleksiyon', to: '/arama?q=Puma%20Speedcat' },
  { label: 'Kadın T-shirt & Polo', type: 'Kategori', to: '/kategori/giyim' },
  { label: 'Erkek T-shirt & Polo', type: 'Kategori', to: '/kategori/giyim' },
  { label: 'Anta', type: 'Marka', to: '/arama?q=Anta' },
]

const logoTo = computed<string>(() => {
  if (props.channel === 'kids') return '/superkids'
  if (props.channel === 'house') return '/house-of-superstep'
  if (props.channel === 'heartbeat') return '/heartbeat'
  return '/'
})

const matchedProducts = computed<Product[]>(() => {
  const q = query.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return []
  return props.products
    .filter((p) => {
      const name = String(p.name ?? '').toLocaleLowerCase('tr-TR')
      const brand = String(p.brand ?? '').toLocaleLowerCase('tr-TR')
      return name.includes(q) || brand.includes(q)
    })
    .slice(0, 6)
})

function productThumb(p: Product): string {
  const raw = p as unknown as {
    image?: string | { url?: string }
    images?: (string | { url?: string })[]
  }
  if (typeof raw.image === 'string' && raw.image) return raw.image
  if (raw.image && typeof raw.image === 'object' && raw.image.url) return raw.image.url
  const first = raw.images?.[0]
  if (typeof first === 'string') return first
  if (first && typeof first === 'object' && first.url) return first.url
  return ''
}

function formatPrice(value: unknown): string {
  const num = Number(value ?? 0)
  return Number.isFinite(num) && num > 0 ? num.toLocaleString('tr-TR') + ' TL' : ''
}

function close(): void {
  emit('close')
}

async function submitSearch(): Promise<void> {
  const q = query.value.trim()
  if (!q) return
  close()
  await router.push({ path: '/arama', query: { q } })
}

async function navigateTo(to: string): Promise<void> {
  close()
  await router.push(to)
}

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) close()
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      await nextTick()
      inputRef.value?.focus()
    } else {
      query.value = ''
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search-overlay">
      <div
        v-if="open"
        class="fixed inset-0 z-[70] bg-black/45"
        role="dialog"
        aria-modal="true"
        aria-label="Arama"
        @click.self="close"
      >
        <div class="w-full bg-white pb-20 pt-7 shadow-2xl">
          <div class="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div class="flex items-center justify-between gap-6">
              <RouterLink :to="logoTo" class="shrink-0" @click="close">
                <img
                  v-if="channel === 'kids'"
                  src="/images/superkids/logo-superkids.png"
                  alt="Super KIDS"
                  class="h-8 w-auto object-contain"
                />
                <img
                  v-else-if="channel === 'house'"
                  src="/images/brands/logo-house-of-superstep.svg"
                  alt="House of SuperStep"
                  class="h-[20px] w-auto object-contain"
                />
                <img
                  v-else-if="channel === 'heartbeat'"
                  src="/images/heartbeat/logo-heartbeat.svg"
                  alt="HeartBeat"
                  class="h-[22px] w-auto object-contain"
                />
                <img
                  v-else
                  src="/images/brands/logo-superstep-main.svg"
                  alt="SuperStep"
                  class="h-[24px] w-auto object-contain"
                />
              </RouterLink>

              <form
                class="relative mx-auto w-full max-w-[760px]"
                @submit.prevent="submitSearch"
              >
                <label
                  for="global-search-overlay-input"
                  class="pointer-events-none absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal leading-none text-neutral-600"
                >
                  Kategori, Ürün, Marka veya Sayfa Ara
                </label>
                <div
                  class="flex h-[48px] w-full items-center gap-3 rounded-lg border border-neutral-800 bg-white px-3.5 transition-colors focus-within:border-black"
                >
                  <Search :size="18" :stroke-width="1.6" class="shrink-0 text-neutral-800" />
                  <input
                    id="global-search-overlay-input"
                    ref="inputRef"
                    v-model="query"
                    type="text"
                    autocomplete="off"
                    class="w-full bg-transparent text-[13.5px] text-neutral-950 outline-none"
                  />
                  <button
                    v-if="query"
                    type="button"
                    aria-label="Aramayı temizle"
                    class="grid size-6 shrink-0 cursor-pointer place-items-center text-neutral-500 hover:text-black"
                    @click="query = ''; inputRef?.focus()"
                  >
                    <X :size="15" />
                  </button>
                </div>
              </form>

              <button
                type="button"
                class="shrink-0 cursor-pointer text-[13px] font-medium text-neutral-900 underline underline-offset-4 transition-colors hover:text-black"
                @click="close"
              >
                Kapat
              </button>
            </div>

            <div class="mx-auto mt-10 w-full max-w-[760px]">
              <template v-if="!query.trim()">
                <h3 class="text-[17px] font-bold tracking-tight text-neutral-950">
                  Popüler Aramalar
                </h3>
                <ul class="mt-5 max-w-[330px] space-y-4">
                  <li v-for="item in popularSearches" :key="item.label">
                    <button
                      type="button"
                      class="flex w-full cursor-pointer items-center justify-between text-left text-[13.5px] text-neutral-900 transition-colors hover:text-black"
                      @click="navigateTo(item.to)"
                    >
                      <span>{{ item.label }}</span>
                      <span class="text-[12px] text-neutral-400">{{ item.type }}</span>
                    </button>
                  </li>
                </ul>
              </template>

              <template v-else>
                <div class="flex items-center justify-between">
                  <h3 class="text-[16px] font-bold text-neutral-950">
                    Arama Sonuçları
                  </h3>
                  <button
                    type="button"
                    class="cursor-pointer text-[12.5px] font-medium text-neutral-800 underline underline-offset-4 hover:text-black"
                    @click="submitSearch"
                  >
                    Tüm sonuçları gör
                  </button>
                </div>

                <div
                  v-if="matchedProducts.length"
                  class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
                >
                  <button
                    v-for="item in matchedProducts"
                    :key="item.id"
                    type="button"
                    class="flex cursor-pointer items-center gap-3 rounded-lg border border-neutral-100 p-2 text-left transition-colors hover:border-neutral-300"
                    @click="navigateTo(\`/urun/\${item.slug}\`)"
                  >
                    <img
                      v-if="productThumb(item)"
                      :src="productThumb(item)"
                      :alt="item.name"
                      class="size-14 shrink-0 rounded bg-[#f6f6f6] object-contain p-1"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-[12px] font-bold text-neutral-950">{{ item.brand }}</p>
                      <p class="line-clamp-2 text-[11.5px] text-neutral-700">{{ item.name }}</p>
                      <p v-if="formatPrice(item.price)" class="mt-0.5 text-[12px] font-semibold text-neutral-950">
                        {{ formatPrice(item.price) }}
                      </p>
                    </div>
                  </button>
                </div>

                <p v-else class="mt-5 text-[13px] text-neutral-500">
                  "{{ query }}" için eşleşen ürün bulunamadı. Enter'a basarak tüm katalogda arayabilirsin.
                </p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-overlay-enter-active,
.search-overlay-leave-active {
  transition: opacity 160ms ease;
}
.search-overlay-enter-from,
.search-overlay-leave-to {
  opacity: 0;
}
</style>
`

fs.writeFileSync(
  path.resolve('app/components/organisms/SearchOverlay.vue'),
  searchOverlayVue,
  'utf8'
)
console.log('OK: app/components/organisms/SearchOverlay.vue olusturuldu.')

// 2) AppHeader.vue -> Yalnizca sag ikonlar ve SearchOverlay
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

if (!hSrc.includes("import SearchOverlay from './SearchOverlay.vue'")) {
  hSrc = hSrc.replace(
    "import SearchBar from '../molecules/SearchBar.vue'",
    "import SearchOverlay from './SearchOverlay.vue'"
  )
}
if (!hSrc.includes("from '../../stores/authStore'")) {
  hSrc = hSrc.replace(
    "import { useProductStore } from '../../stores/productsStore'",
    "import { useProductStore } from '../../stores/productsStore'\nimport { useAuthStore } from '../../stores/authStore'"
  )
}

if (!hSrc.includes('const accountMenuOpen = ref')) {
  const accountScript = `
const authStore = useAuthStore()
const accountMenuOpen = ref<boolean>(false)
let accountCloseTimer: ReturnType<typeof setTimeout> | null = null

function openAccountMenu(): void {
  if (accountCloseTimer) {
    clearTimeout(accountCloseTimer)
    accountCloseTimer = null
  }
  closeMegaNow()
  closeHbMegaNow()
  accountMenuOpen.value = true
}

function scheduleCloseAccountMenu(): void {
  if (accountCloseTimer) clearTimeout(accountCloseTimer)
  accountCloseTimer = setTimeout(() => {
    accountMenuOpen.value = false
  }, 140)
}

function closeAccountMenuNow(): void {
  if (accountCloseTimer) {
    clearTimeout(accountCloseTimer)
    accountCloseTimer = null
  }
  accountMenuOpen.value = false
}

watch(() => route.fullPath, () => {
  closeAccountMenuNow()
  searchOpen.value = false
})
`
  const scriptCloseIdx = hSrc.indexOf('</script>')
  if (scriptCloseIdx === -1) throw new Error('AppHeader.vue icinde </script> bulunamadi.')
  hSrc = hSrc.slice(0, scriptCloseIdx) + accountScript + hSrc.slice(scriptCloseIdx)
}

const rightBlockRe =
  /<div[^>]*>\s*<img v-if="channel === 'kids'" src="\/images\/superkids\/logo-supermember\.svg"[\s\S]*?aria-label="Sepeti aç"[\s\S]*?<\/button>\s*<\/div>/

if (rightBlockRe.test(hSrc)) {
  const newRightBlock = `<div class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
        <RouterLink
          :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
          class="mr-1.5 hidden shrink-0 items-center lg:inline-flex"
          aria-label="Super Members"
          @click="closeMegaNow(); closeHbMegaNow()"
        >
          <img
            src="/images/superkids/logo-supermember.svg"
            alt="super members"
            class="h-[27px] w-auto object-contain"
          />
        </RouterLink>

        <button
          type="button"
          class="grid size-9 cursor-pointer place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Aramayı aç"
          :aria-expanded="searchOpen"
          @click="closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow(); searchOpen = true"
        >
          <Search :size="21" :stroke-width="1.5" />
        </button>

        <div
          class="relative"
          @mouseenter="openAccountMenu"
          @mouseleave="scheduleCloseAccountMenu"
        >
          <RouterLink
            :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
            class="grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
            aria-label="Hesabım"
            @click="closeAccountMenuNow(); closeMegaNow(); closeHbMegaNow()"
          >
            <UserRound :size="21" :stroke-width="1.5" />
          </RouterLink>

          <Transition name="mega-panel">
            <div
              v-if="accountMenuOpen"
              class="absolute right-[-76px] top-full z-50 pt-2.5"
              @mouseenter="openAccountMenu"
              @mouseleave="scheduleCloseAccountMenu"
            >
              <div class="w-[310px] rounded-2xl border border-neutral-100 bg-white p-5 shadow-[0_10px_34px_rgba(0,0,0,0.12)]">
                <template v-if="!authStore.isAuthenticated">
                  <RouterLink
                    to="/giris"
                    class="flex h-[46px] w-full items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeAccountMenuNow"
                  >
                    Üye Ol / Giriş Yap
                  </RouterLink>
                </template>
                <template v-else>
                  <RouterLink
                    to="/hesabim"
                    class="flex h-[46px] w-full items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeAccountMenuNow"
                  >
                    Hesabım ({{ authStore.user?.firstName || 'Üye' }})
                  </RouterLink>
                </template>

                <div class="my-4 border-t border-neutral-100" />

                <RouterLink
                  to="/sss"
                  class="flex items-center gap-3 py-1 text-[14px] font-medium text-neutral-900 transition-colors hover:text-black"
                  @click="closeAccountMenuNow"
                >
                  <svg
                    class="size-[21px] shrink-0 text-neutral-900"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7.5v5" />
                    <circle cx="12" cy="16.2" r="0.6" fill="currentColor" stroke="none" />
                  </svg>
                  <span>Yardım &amp; Destek</span>
                </RouterLink>

                <button
                  v-if="authStore.isAuthenticated"
                  type="button"
                  class="mt-3 flex w-full cursor-pointer items-center justify-start border-t border-neutral-100 pt-3 text-[13px] font-medium text-neutral-600 transition-colors hover:text-black"
                  @click="authStore.logout(); closeAccountMenuNow()"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <RouterLink
          to="/hesabim/favorilerim"
          class="relative grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Favorilerim"
        >
          <Heart :size="21" :stroke-width="1.5" />
          <span
            v-if="favoriteCount"
            class="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white"
          >
            {{ favoriteCount }}
          </span>
        </RouterLink>

        <button
          type="button"
          class="grid size-9 cursor-pointer place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Sepeti aç"
          @click="emit('open-cart')"
        >
          <span class="relative grid size-9 place-items-center">
            <ShoppingBag :size="20" :stroke-width="1.5" />
            <span
              v-if="cartCount"
              class="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white"
            >
              {{ cartCount }}
            </span>
          </span>
        </button>
      </div>`
  hSrc = hSrc.replace(rightBlockRe, newRightBlock)
} else if (!hSrc.includes('aria-label="Super Members"')) {
  throw new Error('AppHeader.vue icinde sag aksiyon ikonlari blogu bulunamadi.')
}

const oldSearchRe = /<Transition name="search-panel">[\s\S]*?<\/Transition>/
if (oldSearchRe.test(hSrc)) {
  hSrc = hSrc.replace(
    oldSearchRe,
    `<SearchOverlay :open="searchOpen" :channel="channel" :products="productStore.products" @close="searchOpen = false" />`
  )
}

fs.writeFileSync(headerPath, hSrc, 'utf8')
console.log('OK: AppHeader.vue guncellendi.')

// 3) app/pages/giris.vue (duzeltilmis regex kacislariyla)
const girisVue = `<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { RotateCcw, ShieldCheck, Truck } from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import { applyPageSeo } from '../composables/useSeo'

definePageMeta({ layout: 'default', middleware: ['guest'] })

applyPageSeo({
  title: 'Giriş Yap veya Üye Ol | SuperStep',
  description: "SuperStep'e hoş geldin! Üye ol veya giriş yap.",
})

const authStore = useAuthStore()
const toast = useToast()
const route = useRoute()
const router = useRouter()

const step = ref<'identifier' | 'auth'>('identifier')
const authMode = ref<'login' | 'register'>('login')
const identifier = ref<string>('')
const fullName = ref<string>('')
const password = ref<string>('')
const formError = ref<string>('')
const submitting = ref<boolean>(false)

function normalizeEmailFromIdentifier(raw: string): string {
  const clean = raw.trim()
  if (clean.includes('@')) return clean
  const digits = clean.replace(/\\D/g, '')
  return digits ? \`\${digits}@superstep-member.tr\` : clean
}

function continueStep(): void {
  formError.value = ''
  const val = identifier.value.trim()
  if (!val) {
    formError.value = 'Lütfen e-posta adresini veya cep telefonu numaranı gir.'
    return
  }
  const isEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(val)
  const digits = val.replace(/\\D/g, '')
  const isPhone = digits.length >= 10 && digits.length <= 13
  if (!isEmail && !isPhone) {
    formError.value = 'Geçerli bir e-posta adresi veya cep telefonu numarası gir.'
    return
  }
  step.value = 'auth'
}

async function submitAuth(): Promise<void> {
  formError.value = ''
  if (authMode.value === 'register' && !fullName.value.trim()) {
    formError.value = 'Lütfen ad ve soyadını gir.'
    return
  }
  if (!password.value || password.value.length < 6) {
    formError.value = 'Şifre en az 6 karakter olmalıdır.'
    return
  }

  submitting.value = true
  try {
    const email = normalizeEmailFromIdentifier(identifier.value)
    const result =
      authMode.value === 'login'
        ? await authStore.login({ email, password: password.value })
        : await authStore.register({ name: fullName.value.trim(), email, password: password.value })

    if (!result.success) {
      formError.value = result.message || 'İşlem tamamlanamadı.'
      toast.error(formError.value)
      return
    }

    toast.success(authMode.value === 'login' ? 'Giriş başarılı.' : 'Üyeliğin oluşturuldu.')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    await router.replace(redirect)
  } finally {
    submitting.value = false
  }
}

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
</script>

<template>
  <div class="bg-white">
    <section class="mx-auto max-w-[520px] px-5 pb-16 pt-14 text-center sm:pt-16">
      <h1 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
        Superstep'e hoş geldin!
      </h1>
      <p class="mt-2.5 text-[14px] text-neutral-800">
        Üye ol veya giriş yap
      </p>

      <form v-if="step === 'identifier'" class="mt-8" @submit.prevent="continueStep">
        <input
          v-model="identifier"
          type="text"
          autocomplete="username"
          placeholder="E-posta veya cep telefonu numarası"
          class="h-[50px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 transition-colors focus:border-black focus:outline-none"
        />

        <p v-if="formError" class="mt-2.5 text-left text-[12px] font-medium text-[#c8102e]">
          {{ formError }}
        </p>

        <p class="mt-4 text-[12px] leading-[1.6] text-neutral-800">
          Doğrulama süreçleri kapsamındaki kişisel veri işleme faaliyetine ilişkin
          <br class="hidden sm:inline" />
          <RouterLink
            to="/gizlilik-politikasi"
            class="underline underline-offset-4 transition-colors hover:text-black"
          >
            Aydınlatma Metni
          </RouterLink>'ni inceleyebilirsin.
        </p>

        <button
          type="submit"
          class="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          Devam Et
        </button>
      </form>

      <form v-else class="mt-8 space-y-4 text-left" @submit.prevent="submitAuth">
        <div class="flex items-center justify-between rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-[13px]">
          <span class="truncate font-medium text-neutral-900">{{ identifier }}</span>
          <button
            type="button"
            class="ml-3 shrink-0 cursor-pointer text-[12px] font-medium text-neutral-600 underline underline-offset-4 hover:text-black"
            @click="step = 'identifier'; formError = ''"
          >
            Değiştir
          </button>
        </div>

        <div class="grid grid-cols-2 rounded-full bg-neutral-100 p-1 text-[12.5px] font-semibold">
          <button
            type="button"
            class="cursor-pointer rounded-full py-2 transition-colors"
            :class="authMode === 'login' ? 'bg-white text-black shadow-xs' : 'text-neutral-600'"
            @click="authMode = 'login'; formError = ''"
          >
            Giriş Yap
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-full py-2 transition-colors"
            :class="authMode === 'register' ? 'bg-white text-black shadow-xs' : 'text-neutral-600'"
            @click="authMode = 'register'; formError = ''"
          >
            Üye Ol
          </button>
        </div>

        <input
          v-if="authMode === 'register'"
          v-model="fullName"
          type="text"
          autocomplete="name"
          placeholder="Ad Soyad"
          class="h-[48px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 focus:border-black focus:outline-none"
        />

        <input
          v-model="password"
          type="password"
          :autocomplete="authMode === 'login' ? 'current-password' : 'new-password'"
          placeholder="Şifre"
          class="h-[48px] w-full rounded-lg border border-neutral-400 bg-white px-4 text-[14px] text-neutral-950 placeholder:text-neutral-400 focus:border-black focus:outline-none"
        />

        <p v-if="formError" class="text-[12px] font-medium text-[#c8102e]">
          {{ formError }}
        </p>

        <div v-if="authMode === 'login'" class="text-right">
          <RouterLink
            to="/sifre-sifirla"
            class="text-[12px] font-medium text-neutral-700 underline underline-offset-4 hover:text-black"
          >
            Şifremi unuttum
          </RouterLink>
        </div>

        <button
          type="submit"
          :disabled="submitting"
          class="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
        >
          {{ submitting ? 'İşleniyor...' : authMode === 'login' ? 'Giriş Yap' : 'Üye Ol' }}
        </button>
      </form>
    </section>

    <section class="mx-auto max-w-[1220px] px-6 pb-16 pt-6 sm:px-10">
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
  </div>
</template>
`

fs.writeFileSync(path.resolve('app/pages/giris.vue'), girisVue, 'utf8')
console.log('TAMAM: app/pages/giris.vue guncellendi.')
