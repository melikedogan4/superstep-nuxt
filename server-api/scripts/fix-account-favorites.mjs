import fs from 'node:fs'
import path from 'node:path'

// 1) app/components/organisms/AccountSimilarProducts.vue -> "Favorilerine benzer urunler" kaydirmali vitrini
const similarVue = `<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Heart, Plus } from 'lucide-vue-next'
import type { Product } from '~/types'
import { useProductStore } from '../../stores/productsStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useUiStore } from '../../stores/uiStore'
import { useToast } from '../../composables/useToast'

const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

const similarProducts = computed<Product[]>(() => {
  const favIdSet = new Set(favoritesStore.favoriteIds)
  const pool = productStore.products.filter((p) => !favIdSet.has(p.id))
  const source = pool.length >= 6 ? pool : productStore.products

  return [...source]
    .sort((a, b) => {
      const aScore = (a.isBestseller ? 2 : 0) + (a.isFeatured ? 1 : 0)
      const bScore = (b.isBestseller ? 2 : 0) + (b.isFeatured ? 1 : 0)
      return bScore - aScore
    })
    .slice(0, 14)
})

function updateScrollButtons(): void {
  const el = trackRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollTrack(direction: -1 | 1): void {
  const el = trackRef.value
  if (!el) return
  const step = Math.max(280, Math.floor(el.clientWidth * 0.72))
  el.scrollBy({ left: direction * step, behavior: 'smooth' })
  setTimeout(updateScrollButtons, 320)
}

function productBadge(product: Product): string {
  const lowerName = product.name.toLocaleLowerCase('tr-TR')
  const lowerTags = (product.tags || []).join(' ').toLocaleLowerCase('tr-TR')
  if (
    lowerName.includes('gore-tex') ||
    lowerName.includes('gore tex') ||
    lowerTags.includes('su geçirmez') ||
    lowerTags.includes('gore-tex')
  ) {
    return 'SU GEÇİRMEZ'
  }
  if (product.isBestseller) return 'BESTSELLER'
  if (product.isNew) return 'YENİ'
  return ''
}

function productImage(product: Product): string {
  const first = product.images?.[0]
  return first?.url || first?.fallback || ''
}

function formatPriceTL(price: number): string {
  return Math.round(price).toLocaleString('tr-TR') + ' TL'
}

function handleToggleFavorite(product: Product): void {
  const wasFav = favoritesStore.isFavorite(product.id)
  favoritesStore.toggleFavorite(product)
  if (wasFav) {
    toast.info('Ürün favorilerinden çıkarıldı.')
  } else {
    toast.success('Ürün favorilerine eklendi.')
  }
}

function handleQuickAdd(product: Product): void {
  uiStore.openQuickView(product)
}

onMounted(async () => {
  if (!productStore.products.length) {
    await productStore.loadProducts()
  }
  setTimeout(updateScrollButtons, 80)
  if (import.meta.client) {
    window.addEventListener('resize', updateScrollButtons)
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('resize', updateScrollButtons)
  }
})
</script>

<template>
  <section v-if="similarProducts.length" class="mx-auto mt-16 w-full max-w-[1440px] px-5 sm:px-8">
    <h2 class="text-[23px] font-bold tracking-tight text-neutral-950 sm:text-[25px]">
      Favorilerine benzer ürünler
    </h2>

    <div class="relative mt-6">
      <!-- Sol Kaydirma Oku -->
      <button
        v-if="canScrollLeft"
        type="button"
        aria-label="Önceki ürünler"
        class="absolute left-3 top-[128px] z-20 hidden size-9 cursor-pointer place-items-center rounded-[4px] bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollTrack(-1)"
      >
        <ArrowLeft :size="16" :stroke-width="2" />
      </button>

      <!-- Sag Kaydirma Oku -->
      <button
        v-if="canScrollRight"
        type="button"
        aria-label="Sonraki ürünler"
        class="absolute right-3 top-[128px] z-20 hidden size-9 cursor-pointer place-items-center rounded-[4px] bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollTrack(1)"
      >
        <ArrowRight :size="16" :stroke-width="2" />
      </button>

      <!-- Yatay Urun Seridi -->
      <div
        ref="trackRef"
        class="no-scrollbar flex gap-4 overflow-x-auto pb-2 scroll-smooth"
        @scroll="updateScrollButtons"
      >
        <article
          v-for="product in similarProducts"
          :key="product.id"
          class="group w-[235px] shrink-0 sm:w-[252px] lg:w-[264px]"
        >
          <div class="relative flex aspect-[1/1.05] w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-5">
            <!-- Kirmizi Rozet -->
            <span
              v-if="productBadge(product)"
              class="absolute left-3 top-3 z-10 bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            >
              {{ productBadge(product) }}
            </span>

            <!-- Kalp Butonu -->
            <button
              type="button"
              :aria-label="favoritesStore.isFavorite(product.id) ? 'Favoriden çıkar' : 'Favoriye ekle'"
              class="absolute right-3 top-3 z-10 grid size-8 cursor-pointer place-items-center text-neutral-900 transition-transform hover:scale-110"
              @click="handleToggleFavorite(product)"
            >
              <Heart
                :size="18"
                :stroke-width="1.6"
                :class="favoritesStore.isFavorite(product.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-900'"
              />
            </button>

            <!-- Urun Gorseli -->
            <NuxtLink
              :to="'/urun/' + product.slug"
              class="flex h-full w-full items-center justify-center"
            >
              <img
                v-if="productImage(product)"
                :src="productImage(product)"
                :alt="product.name"
                loading="lazy"
                class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </NuxtLink>

            <!-- Sol Alt Renk Sayisi -->
            <div
              v-if="product.colors && product.colors.length > 1"
              class="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-medium text-neutral-700 shadow-xs"
            >
              <span
                class="size-3 rounded-full"
                style="background: conic-gradient(#ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ef4444)"
              />
              <span>{{ product.colors.length }}</span>
            </div>

            <!-- Sag Alt Hizli Ekle (+) -->
            <button
              type="button"
              aria-label="Hızlı sepete ekle"
              class="absolute bottom-3 right-3 z-10 grid size-[28px] cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-colors hover:bg-black"
              @click="handleQuickAdd(product)"
            >
              <Plus :size="15" :stroke-width="2.2" />
            </button>
          </div>

          <NuxtLink :to="'/urun/' + product.slug" class="mt-3 block">
            <p class="text-[13px] font-bold text-neutral-950">
              {{ product.brand }}
            </p>
            <p class="mt-0.5 line-clamp-2 min-h-[34px] text-[12px] leading-[1.4] text-neutral-600">
              {{ product.name }}
            </p>
            <p class="mt-2 text-[13.5px] font-bold text-neutral-950">
              {{ formatPriceTL(product.price) }}
            </p>
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
`

fs.writeFileSync(path.resolve('app/components/organisms/AccountSimilarProducts.vue'), similarVue, 'utf8')
console.log('OK: app/components/organisms/AccountSimilarProducts.vue olusturuldu.')

// 2) app/layouts/account.vue -> SuperMember Silver karti + ikonlu sol menu + alt seritler
const accountLayoutVue = `<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  AlertCircle,
  Bell,
  BellRing,
  BookOpen,
  ChevronUp,
  Heart,
  Lock,
  LogOut,
  Package,
  RotateCcw,
  ShieldCheck,
  Ticket,
  Truck,
  UserPen,
  X,
} from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import { useToast } from '../composables/useToast'
import AppHeader from '../components/organisms/AppHeader.vue'
import AppFooter from '../components/organisms/AppFooter.vue'
import CartDrawer from '../components/organisms/CartDrawer.vue'
import ToastContainer from '../components/organisms/ToastContainer.vue'
import AddressModal from '../components/organisms/AddressModal.vue'
import QuickViewModal from '../components/organisms/QuickViewModal.vue'
import AccountSimilarProducts from '../components/organisms/AccountSimilarProducts.vue'

type AccountModalType = 'convert-points' | 'supermember-info' | 'stock-alerts' | 'coupons' | 'notifications' | null

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()

provide<() => void>('openCartDrawer', (): void => uiStore.openCartDrawer())

const activeModal = ref<AccountModalType>(null)
const notifEmail = ref<boolean>(true)
const notifSms = ref<boolean>(true)
const notifCampaign = ref<boolean>(false)

const memberName = computed<string>(() => {
  const u = authStore.user
  if (!u) return 'SuperStep Üyesi'
  const combined = [u.firstName, u.lastName].filter(Boolean).join(' ').trim()
  return combined || u.name || u.displayName || u.email || 'SuperStep Üyesi'
})

const currentBreadcrumb = computed<string>(() => {
  if (route.path.startsWith('/hesabim/favorilerim')) return 'Favorilerim'
  if (route.path.startsWith('/hesabim/siparislerim')) return 'Siparişlerim'
  if (route.path.startsWith('/hesabim/adreslerim')) return 'Adres Defterim'
  if (route.path.startsWith('/hesabim/yorumlarim')) return 'Yorumlarım'
  return 'Profil Bilgilerim'
})

const isFavoritesPage = computed<boolean>(() => route.path.startsWith('/hesabim/favorilerim'))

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

function isNavActive(pathPrefix: string, exact = false): boolean {
  if (exact) return route.path === pathPrefix || route.path === pathPrefix + '/'
  return route.path.startsWith(pathPrefix)
}

async function handleLogout(): Promise<void> {
  await authStore.logout()
  toast.info('Hesabından çıkış yapıldı.')
  await router.push('/')
}

function saveNotificationPrefs(): void {
  activeModal.value = null
  toast.success('Bildirim tercihlerin güncellendi.')
}

function scrollToTop(): void {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-neutral-950">
    <!-- Ust Kirmizi SuperMember Bandi (sadece Hesabim duzeninde) -->
    <div class="bg-[#c8102e] px-4 py-2 text-center text-[11.5px] text-white sm:text-[12px]">
      <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-3">
        <span>
          SuperMember Statün: <strong class="font-bold">Silver</strong>
          <span class="mx-1.5 opacity-60">|</span>
          Kullanılabilir Puan: <strong class="font-bold">1000</strong>
        </span>
        <button
          type="button"
          class="inline-flex h-[24px] cursor-pointer items-center rounded-full bg-[#111111] px-3.5 text-[11px] font-medium text-white transition-colors hover:bg-black"
          @click="activeModal = 'convert-points'"
        >
          Puanlarını Kullan
        </button>
      </div>
    </div>

    <AppHeader
      :cart-count="cart.itemCount"
      :favorite-count="favorites.favorites.length"
      @open-cart="uiStore.openCartDrawer()"
    />

    <main class="flex-1">
      <div class="mx-auto w-full max-w-[1440px] px-5 pt-4 sm:px-8">
        <!-- Breadcrumb -->
        <nav aria-label="Sayfa konumu" class="flex items-center gap-2 text-[11.5px] text-neutral-400">
          <NuxtLink to="/" class="transition-colors hover:text-neutral-700">Anasayfa</NuxtLink>
          <span>/</span>
          <NuxtLink to="/hesabim" class="transition-colors hover:text-neutral-700">Hesabım</NuxtLink>
          <span>/</span>
          <span class="font-bold text-neutral-700">{{ currentBreadcrumb }}</span>
        </nav>

        <!-- SuperMember Silver Puan Karti -->
        <section class="relative mt-3.5 rounded-lg bg-[#f5f5f5] px-6 py-8 sm:px-8 sm:py-9">
          <!-- Sag Ust Silver Etiketi -->
          <div class="absolute -right-1 top-6 z-10 flex items-center">
            <span class="rounded-l-full rounded-tr-sm bg-[#161616] px-6 py-1 text-[13px] font-bold tracking-wide text-white shadow-sm">
              Silver
            </span>
          </div>

          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            <!-- Sol Puan Ozeti -->
            <div>
              <p class="text-[15.5px] font-semibold text-neutral-950">
                {{ memberName }}
              </p>

              <p class="mt-4 text-[14.5px] text-[#c8102e]">
                Kullanılabilir puan: <strong class="font-bold">1.000</strong>
              </p>

              <p class="mt-1.5 text-[14.5px] text-neutral-900">
                Yüklenecek puan: <strong class="font-bold">0</strong>
              </p>

              <button
                type="button"
                class="mt-5 inline-flex h-[40px] cursor-pointer items-center justify-center rounded-full border border-neutral-800 bg-transparent px-5 text-[12px] font-medium text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white"
                @click="activeModal = 'convert-points'"
              >
                Puanları hediye çekine çevir
              </button>
            </div>

            <!-- Sag Statu Ilerleme Cizelgesi -->
            <div class="lg:pr-8">
              <div class="relative pt-8">
                <!-- Statu Puanin Etiketi -->
                <div class="absolute left-[18px] top-0">
                  <p class="text-[13px] font-semibold italic text-neutral-950">
                    Statü Puanın: 1.000
                  </p>
                  <div class="ml-0.5 mt-1 h-5 w-0 border-l-2 border-dotted border-neutral-900" />
                </div>

                <!-- Yatay Ilerleme Cubugu -->
                <div class="relative mt-2 flex items-center">
                  <div class="h-[2px] w-full bg-neutral-300" />
                  <div class="absolute left-0 h-[2px] w-[20px] bg-neutral-950" />

                  <!-- 4 Statu Noktasi -->
                  <span class="absolute left-0 size-[11px] rounded-full bg-neutral-950" />
                  <span class="absolute left-1/3 size-[10px] -translate-x-1/2 rounded-full bg-neutral-300" />
                  <span class="absolute left-2/3 size-[10px] -translate-x-1/2 rounded-full bg-neutral-300" />
                  <span class="absolute right-0 size-[10px] rounded-full bg-neutral-300" />
                </div>

                <!-- Statu Etiketleri -->
                <div class="relative mt-3 grid grid-cols-4 text-[12px]">
                  <div class="text-left">
                    <span class="font-bold text-neutral-950">Silver</span>
                  </div>
                  <div class="text-center pr-6">
                    <span class="block font-bold text-neutral-900">Gold</span>
                    <span class="text-[11px] italic text-neutral-500">20.000</span>
                  </div>
                  <div class="text-center pl-6">
                    <span class="block font-bold text-neutral-900">Platinum</span>
                    <span class="text-[11px] italic text-neutral-500">50.000</span>
                  </div>
                  <div class="text-right">
                    <span class="block font-bold text-neutral-900">Exclusive</span>
                    <span class="text-[11px] italic text-neutral-500">100.000</span>
                  </div>
                </div>
              </div>

              <div class="mt-6 flex justify-end">
                <button
                  type="button"
                  class="cursor-pointer text-[12px] font-semibold text-neutral-900 underline underline-offset-2 transition-opacity hover:opacity-70"
                  @click="activeModal = 'supermember-info'"
                >
                  Supermember detaylı bilgi
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 2 Kolonlu Ana Hesap Alani: Sol Ikonlu Menu + Sag Sayfa Icerigi -->
        <div class="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[235px_minmax(0,1fr)] lg:gap-12">
          <aside class="lg:sticky lg:top-6">
            <nav aria-label="Hesap menüsü" class="flex flex-col space-y-1">
              <NuxtLink
                to="/hesabim/siparislerim"
                class="group flex items-center gap-3.5 py-2.5 text-[14px] transition-colors"
                :class="isNavActive('/hesabim/siparislerim') ? 'font-bold text-neutral-950' : 'font-medium text-neutral-800 hover:text-black'"
              >
                <Package :size="19" :stroke-width="1.6" class="shrink-0" />
                <span :class="isNavActive('/hesabim/siparislerim') ? 'border-b-[1.5px] border-neutral-950 pb-1' : ''">
                  Siparişlerim
                </span>
              </NuxtLink>

              <NuxtLink
                to="/hesabim/favorilerim"
                class="group flex items-center gap-3.5 py-2.5 text-[14px] transition-colors"
                :class="isNavActive('/hesabim/favorilerim') ? 'font-bold text-neutral-950' : 'font-medium text-neutral-800 hover:text-black'"
              >
                <Heart :size="19" :stroke-width="1.6" class="shrink-0" />
                <span :class="isNavActive('/hesabim/favorilerim') ? 'border-b-[1.5px] border-neutral-950 pb-1' : ''">
                  Favorilerim
                </span>
              </NuxtLink>

              <button
                type="button"
                class="flex cursor-pointer items-center gap-3.5 py-2.5 text-left text-[14px] font-medium text-neutral-800 transition-colors hover:text-black"
                @click="activeModal = 'stock-alerts'"
              >
                <BellRing :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Stok Beklenen Ürünler</span>
              </button>

              <button
                type="button"
                class="flex cursor-pointer items-center gap-3.5 py-2.5 text-left text-[14px] font-medium text-neutral-800 transition-colors hover:text-black"
                @click="activeModal = 'coupons'"
              >
                <Ticket :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Kuponlarım</span>
              </button>

              <NuxtLink
                to="/hesabim"
                class="group flex items-center gap-3.5 py-2.5 text-[14px] transition-colors"
                :class="isNavActive('/hesabim', true) ? 'font-bold text-neutral-950' : 'font-medium text-neutral-800 hover:text-black'"
              >
                <UserPen :size="19" :stroke-width="1.6" class="shrink-0" />
                <span :class="isNavActive('/hesabim', true) ? 'border-b-[1.5px] border-neutral-950 pb-1' : ''">
                  Profil Bilgilerim
                </span>
              </NuxtLink>

              <NuxtLink
                to="/hesabim/adreslerim"
                class="group flex items-center gap-3.5 py-2.5 text-[14px] transition-colors"
                :class="isNavActive('/hesabim/adreslerim') ? 'font-bold text-neutral-950' : 'font-medium text-neutral-800 hover:text-black'"
              >
                <BookOpen :size="19" :stroke-width="1.6" class="shrink-0" />
                <span :class="isNavActive('/hesabim/adreslerim') ? 'border-b-[1.5px] border-neutral-950 pb-1' : ''">
                  Adres Defterim
                </span>
              </NuxtLink>

              <button
                type="button"
                class="flex cursor-pointer items-center gap-3.5 py-2.5 text-left text-[14px] font-medium text-neutral-800 transition-colors hover:text-black"
                @click="activeModal = 'notifications'"
              >
                <Bell :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Bildirim Ayarlarım</span>
              </button>

              <NuxtLink
                to="/sifre-sifirla"
                class="flex items-center gap-3.5 py-2.5 text-[14px] font-medium text-neutral-800 transition-colors hover:text-black"
              >
                <Lock :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Şifre Değiştir</span>
              </NuxtLink>

              <hr class="my-4 border-neutral-200" />

              <NuxtLink
                to="/sss"
                class="flex items-center gap-3.5 py-2.5 text-[14px] font-medium text-neutral-800 transition-colors hover:text-black"
              >
                <AlertCircle :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Yardım &amp; Destek</span>
              </NuxtLink>

              <button
                type="button"
                class="flex cursor-pointer items-center gap-3.5 py-2.5 text-left text-[14px] font-medium text-neutral-800 transition-colors hover:text-[#c8102e]"
                @click="handleLogout"
              >
                <LogOut :size="19" :stroke-width="1.6" class="shrink-0" />
                <span>Çıkış Yap</span>
              </button>
            </nav>
          </aside>

          <section class="min-w-0">
            <slot />
          </section>
        </div>
      </div>

      <!-- Favorilerim sayfasinda tam genislikte "Favorilerine benzer urunler" -->
      <AccountSimilarProducts v-if="isFavoritesPage" />

      <!-- 3'lu Guven Ikonlari -->
      <section class="mx-auto max-w-[1220px] px-6 pb-16 pt-20 sm:px-10">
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
            <NuxtLink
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
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>

    <!-- Sag Alt Yukari Cik Butonu -->
    <button
      type="button"
      aria-label="Yukarı çık"
      class="fixed bottom-6 right-6 z-30 grid size-9 cursor-pointer place-items-center rounded bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black"
      @click="scrollToTop"
    >
      <ChevronUp :size="16" :stroke-width="2" />
    </button>

    <AppFooter />
    <CartDrawer v-model="uiStore.cartDrawerOpen" :cart="cart" :favorites="favorites" />
    <ToastContainer />
    <AddressModal />
    <QuickViewModal />

    <!-- Hesap Bilgi / Tercih Modallari -->
    <Teleport to="body">
      <div
        v-if="activeModal"
        class="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4"
        @click.self="activeModal = null"
      >
        <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
            <h3 class="text-[16px] font-bold text-neutral-950">
              {{
                activeModal === 'convert-points'
                  ? 'Puanları Hediye Çekine Çevir'
                  : activeModal === 'supermember-info'
                    ? 'SuperMember Programı'
                    : activeModal === 'stock-alerts'
                      ? 'Stok Beklenen Ürünler'
                      : activeModal === 'coupons'
                        ? 'Kuponlarım'
                        : 'Bildirim Ayarlarım'
              }}
            </h3>
            <button
              type="button"
              aria-label="Kapat"
              class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
              @click="activeModal = null"
            >
              <X :size="18" />
            </button>
          </div>

          <div class="mt-4 text-[13px] leading-relaxed text-neutral-700">
            <template v-if="activeModal === 'convert-points'">
              <p>Mevcut kullanılabilir puanın: <strong class="text-[#c8102e]">1.000 Puan</strong> (100 TL değerinde).</p>
              <p class="mt-2">Hediye çeki oluşturmak için puan bakiyenizin en az 2.000 puana ulaşması gerekmektedir.</p>
            </template>

            <template v-else-if="activeModal === 'supermember-info'">
              <p>SuperMember ile yaptığın her alışverişten puan kazanır, Silver (0+), Gold (20.000+), Platinum (50.000+) ve Exclusive (100.000+) statü ayrıcalıklarından faydalanırsın.</p>
            </template>

            <template v-else-if="activeModal === 'stock-alerts'">
              <p>Şu anda stok bildirimi bekleyen bir ürünün bulunmuyor. Tükenen bedenlerde bildirim açtığında bu listede görüntülenir.</p>
            </template>

            <template v-else-if="activeModal === 'coupons'">
              <div class="rounded-xl border border-dashed border-neutral-300 bg-[#fafafa] p-4">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#c8102e]">Aktif Kupon Kodu</p>
                <p class="mt-1 text-[16px] font-black text-neutral-950">APP15</p>
                <p class="mt-1 text-[12px] text-neutral-600">Seçili ürünlerde sepette ek %15 indirim sağlar.</p>
              </div>
            </template>

            <template v-else>
              <div class="space-y-3">
                <label class="flex cursor-pointer items-center justify-between">
                  <span>E-posta bilgilendirmeleri</span>
                  <input v-model="notifEmail" type="checkbox" class="size-4 accent-black" />
                </label>
                <label class="flex cursor-pointer items-center justify-between">
                  <span>SMS sipariş bildirimleri</span>
                  <input v-model="notifSms" type="checkbox" class="size-4 accent-black" />
                </label>
                <label class="flex cursor-pointer items-center justify-between">
                  <span>Kampanya ve indirim duyuruları</span>
                  <input v-model="notifCampaign" type="checkbox" class="size-4 accent-black" />
                </label>
              </div>
            </template>
          </div>

          <div class="mt-6 flex justify-end gap-2">
            <button
              v-if="activeModal === 'notifications'"
              type="button"
              class="h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white hover:bg-black"
              @click="saveNotificationPrefs"
            >
              Kaydet
            </button>
            <button
              v-else
              type="button"
              class="h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white hover:bg-black"
              @click="activeModal = null"
            >
              Tamam
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
`

fs.writeFileSync(path.resolve('app/layouts/account.vue'), accountLayoutVue, 'utf8')
console.log('OK: app/layouts/account.vue guncellendi.')

// 3) app/pages/hesabim/favorilerim.vue -> Gercek sitedeki Favorilerim kartlari (X, Beden, Sepete Ekle)
const favoritesVue = `<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ChevronDown, X } from 'lucide-vue-next'
import type { Product } from '~/types'
import { useFavoritesStore, type FavoriteEntry } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import { useCartStore } from '../../stores/cartStore'
import { useToast } from '../../composables/useToast'
import { applyPageSeo } from '../../composables/useSeo'

applyPageSeo({
  title: 'Favorilerim | SuperStep',
  description: 'SuperStep favori ürünlerini yönet, beden seç ve sepete ekle.',
})

const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const cartStore = useCartStore()
const toast = useToast()

const hideOutOfStock = ref<boolean>(false)
const selectedSizes = reactive<Record<string, string>>({})

onMounted(async () => {
  if (!productStore.products.length) {
    await productStore.loadProducts()
  }
})

const allFavoriteProducts = computed<Product[]>(() =>
  favoritesStore.favorites
    .map((entry: FavoriteEntry): Product | undefined => {
      if (typeof entry !== 'string') return entry
      return productStore.getProductById(entry)
    })
    .filter((product: Product | undefined): product is Product => product !== undefined)
)

const displayedProducts = computed<Product[]>(() => {
  if (!hideOutOfStock.value) return allFavoriteProducts.value
  return allFavoriteProducts.value.filter((product) =>
    product.sizes.some((s) => s.stock > 0)
  )
})

function productImage(product: Product): string {
  const first = product.images?.[0]
  return first?.url || first?.fallback || ''
}

function availableSizes(product: Product) {
  return product.sizes.filter((s) => s.stock > 0)
}

function removeFavorite(product: Product): void {
  favoritesStore.removeFavorite(product.id)
  delete selectedSizes[product.id]
  toast.info('Ürün favorilerinden çıkarıldı.')
}

function addFavoriteToCart(product: Product): void {
  const chosen = selectedSizes[product.id]
  if (!chosen) {
    toast.info('Sepete eklemek için önce beden seçmelisin.')
    return
  }
  cartStore.addItem(product, chosen)
  toast.success('Ürün sepete eklendi.')
}
</script>

<template>
  <div>
    <!-- Baslik ve Tukenen Urunleri Gosterme -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-[26px] font-bold tracking-tight text-neutral-950 sm:text-[28px]">
        Favorilerim
      </h1>

      <label class="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-800 select-none">
        <input
          v-model="hideOutOfStock"
          type="checkbox"
          class="size-[20px] cursor-pointer rounded-[3px] border-neutral-300 accent-[#1a1a1a]"
        />
        <span>Tükenen Ürünleri Gösterme</span>
      </label>
    </div>

    <!-- Bos Durum -->
    <div
      v-if="!displayedProducts.length"
      class="mt-8 rounded-lg border border-neutral-200 bg-[#fafafa] px-6 py-14 text-center"
    >
      <p class="text-[16px] font-semibold text-neutral-900">
        {{ allFavoriteProducts.length ? 'Stokta olan favori ürün bulunamadı.' : 'Favori listen şu anda boş.' }}
      </p>
      <p class="mt-2 text-[13px] text-neutral-600">
        Beğendiğin ürünleri kalp simgesine tıklayarak favorilerine ekleyebilirsin.
      </p>
      <NuxtLink
        to="/"
        class="mt-6 inline-flex h-[44px] items-center justify-center rounded-full bg-[#1a1a1a] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-black"
      >
        Alışverişe Başla
      </NuxtLink>
    </div>

    <!-- Favori Urun Kartlari -->
    <div
      v-else
      class="mt-7 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      <article
        v-for="product in displayedProducts"
        :key="product.id"
        class="flex flex-col"
      >
        <!-- Gorsel Kutusu + Sag Ust X -->
        <div class="relative flex aspect-[1/1.08] w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-6">
          <button
            type="button"
            aria-label="Favorilerden çıkar"
            class="absolute right-3.5 top-3.5 z-10 grid size-7 cursor-pointer place-items-center text-neutral-800 transition-opacity hover:opacity-60"
            @click="removeFavorite(product)"
          >
            <X :size="18" :stroke-width="1.6" />
          </button>

          <NuxtLink
            :to="'/urun/' + product.slug"
            class="flex h-full w-full items-center justify-center"
          >
            <img
              v-if="productImage(product)"
              :src="productImage(product)"
              :alt="product.name"
              class="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </NuxtLink>
        </div>

        <!-- Marka ve Urun Adi -->
        <NuxtLink :to="'/urun/' + product.slug" class="mt-3.5 block">
          <p class="text-[13.5px] font-bold uppercase tracking-tight text-neutral-950">
            {{ product.brand }}
          </p>
          <p class="mt-1 line-clamp-2 min-h-[38px] text-[12.5px] leading-[1.45] text-neutral-700">
            {{ product.name }}
          </p>
        </NuxtLink>

        <!-- Alt Aksiyonlar: Beden Secici + Sepete Ekle -->
        <div class="mt-5 grid grid-cols-2 items-center gap-3">
          <div class="relative">
            <select
              v-model="selectedSizes[product.id]"
              aria-label="Beden seç"
              class="h-[46px] w-full cursor-pointer appearance-none rounded-[10px] border border-neutral-800 bg-white pl-3.5 pr-8 text-[13px] outline-none transition-colors focus:border-black"
              :class="selectedSizes[product.id] ? 'font-medium text-neutral-950' : 'text-neutral-500'"
            >
              <option value="">Beden</option>
              <option
                v-for="sz in availableSizes(product)"
                :key="String(sz.size)"
                :value="String(sz.size)"
              >
                {{ sz.size }}
              </option>
            </select>
            <ChevronDown
              :size="15"
              :stroke-width="1.6"
              class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600"
            />
          </div>

          <button
            type="button"
            class="flex h-[42px] w-full items-center justify-center rounded-full text-[13px] font-semibold transition-colors"
            :class="
              selectedSizes[product.id]
                ? 'cursor-pointer bg-[#1a1a1a] text-white hover:bg-black'
                : 'cursor-not-allowed bg-[#e6e6e6] text-neutral-400'
            "
            @click="addFavoriteToCart(product)"
          >
            Sepete Ekle
          </button>
        </div>
      </article>
    </div>
  </div>
</template>
`

fs.writeFileSync(path.resolve('app/pages/hesabim/favorilerim.vue'), favoritesVue, 'utf8')
console.log('TAMAM: app/pages/hesabim/favorilerim.vue gercek siteyle birebir guncellendi.')
