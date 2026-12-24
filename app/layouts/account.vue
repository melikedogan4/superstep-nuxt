<script setup lang="ts">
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
