<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-vue-next'
import SearchBar from '../molecules/SearchBar.vue'
import { useProductStore } from '../../stores/productsStore'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface HeaderLink {
  label: string
  to: string
  sale?: boolean
}

const { cartCount = 0, favoriteCount = 0 } = defineProps<{
  cartCount?: number
  favoriteCount?: number
}>()
const emit = defineEmits<{
  'open-cart': []
}>()
const route = useRoute()
const productStore = useProductStore()
const menuOpen = ref<boolean>(false)
const searchOpen = ref<boolean>(false)

const channel = computed<HeaderChannel>((): HeaderChannel => {
  if (route.path.startsWith('/superkids')) return 'kids'
  if (route.path.startsWith('/house-of-superstep')) return 'house'
  if (route.path.startsWith('/heartbeat')) return 'heartbeat'
  return 'superstep'
})

const links = computed<HeaderLink[]>((): HeaderLink[] => {
  if (channel.value === 'kids') {
    return [
      { label: 'KIZ ÇOCUK', to: '/superkids' },
      { label: 'ERKEK ÇOCUK', to: '/superkids' },
      { label: 'AKSESUAR', to: '/kategori/canta' },
      { label: 'MARKALAR', to: '/marka/nike' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  if (channel.value === 'house') {
    return [
      { label: 'SOKAK GİYİMİ', to: '/kategori/giyim' },
      { label: 'SNEAKER', to: '/kategori/sneaker' },
      { label: 'MONT & CEKET', to: '/kategori/mont' },
      { label: 'SWEATSHIRT', to: '/kategori/sweatshirt' },
      { label: 'AKSESUAR', to: '/kategori/canta' },
      { label: 'YENİ GELENLER', to: '/arama?q=yeni' },
    ]
  }
  if (channel.value === 'heartbeat') {
    return [
      { label: 'KOŞU AYAKKABISI', to: '/kategori/kosu-ayakkabisi' },
      { label: 'SALOMON', to: '/marka/salomon' },
      { label: 'NIKE', to: '/marka/nike' },
      { label: 'NEW BALANCE', to: '/marka/new-balance' },
      { label: 'SPOR GİYİM', to: '/kategori/giyim' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  return [
    { label: 'Kadın', to: '/kategori/kadin' },
    { label: 'Erkek', to: '/kategori/erkek' },
    { label: 'Çocuk', to: '/superkids' },
    { label: 'Giyim', to: '/kategori/giyim' },
    { label: 'Markalar', to: '/marka/nike' },
    { label: 'İndirim', to: '/kampanyalar' },
    { label: 'Trend Modeller', to: '/arama?q=yeni' },
  ]
})

const logoTo = computed<string>((): string => {
  if (channel.value === 'kids') return '/superkids'
  if (channel.value === 'house') return '/house-of-superstep'
  if (channel.value === 'heartbeat') return '/heartbeat'
  return '/'
})

const logoLabel = computed<string>((): string => {
  if (channel.value === 'kids') return 'Super KIDS'
  if (channel.value === 'house') return 'House of SuperStep'
  if (channel.value === 'heartbeat') return 'HeartBeat'
  return 'SuperStep'
})

onMounted((): void => {
  if (productStore.products.length === 0) void productStore.loadProducts()
})
</script>

<template>
  <header class="relative z-30 bg-white text-black">
    <template v-if="channel === 'kids'">
      <div class="flex min-h-10 items-center justify-center gap-3 bg-rose-600 px-4 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
        <span>SuperMember'a Katıl, Puanlarını Biriktir, Hediye Çeki Kazan!</span>
        <RouterLink to="/kayit" class="rounded-full bg-black px-4 py-1.5 text-[10px] font-bold uppercase text-white">Üye Ol</RouterLink>
      </div>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-semibold text-white sm:text-xs">Bonus kartlara özel vade farksız 4 taksit!</div>
    </template>
    <template v-else>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-bold text-white sm:text-xs">APP'e Özel Seçili Ürünlerde %15 İndirim! Kupon Kodu: APP15</div>
    </template>
    <div class="hidden min-h-9 items-center justify-between bg-white px-5 text-[10px] font-semibold sm:flex sm:px-7">
      <nav class="flex items-center gap-3" aria-label="Grup markaları">
        <RouterLink to="/" class="rounded-full px-3 py-1" :class="channel === 'superstep' ? 'border border-black text-rose-600' : ''"><strong>SuperStep</strong></RouterLink>
        <RouterLink to="/superkids" class="rounded-full px-3 py-1" :class="channel === 'kids' ? 'border border-black' : ''"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-6 w-[92px] object-contain" /></RouterLink>
        <RouterLink to="/house-of-superstep" class="rounded-full px-3 py-1 font-black uppercase" :class="channel === 'house' ? 'border border-black text-rose-600' : ''">House of SuperStep</RouterLink>
        <RouterLink to="/heartbeat" class="rounded-full px-3 py-1 font-black italic" :class="channel === 'heartbeat' ? 'border border-black text-black' : ''">HeartBeat</RouterLink>
      </nav>
      <nav class="flex items-center gap-5" aria-label="Yardım bağlantıları"><RouterLink to="/magazalar">Mağazalar</RouterLink><RouterLink to="/sss">Yardım & Destek</RouterLink></nav>
    </div>
    <div class="mx-auto flex min-h-[76px] max-w-[1440px] items-center gap-2 px-4 sm:px-7">
      <button type="button" class="grid size-10 shrink-0 place-items-center md:hidden" aria-label="Menüyü aç" @click="menuOpen = true"><Menu :size="22" /></button>
      <RouterLink :to="logoTo" class="shrink-0 text-[23px] font-black uppercase tracking-[0.08em]" :class="channel === 'kids' ? 'text-sky-600' : ''">
        <template v-if="channel === 'kids'"><img src="/images/superkids/logo-superkids.png" alt="Super KIDS" class="h-10 w-[155px] object-contain object-left" /></template>
        <template v-else-if="channel === 'house'"><span class="text-[15px] tracking-normal">House of </span><span class="text-[#d71920]">SuperStep</span></template>
        <template v-else-if="channel === 'heartbeat'"><span class="italic tracking-normal">HeartBeat</span></template>
        <template v-else>{{ logoLabel }}</template>
      </RouterLink>
      <nav class="hidden flex-1 items-center justify-center gap-4 xl:flex" aria-label="Ana menü"><RouterLink v-for="link in links" :key="link.label" :to="link.to" class="whitespace-nowrap text-[11px] font-bold uppercase tracking-wider hover:text-rose-600" :class="link.sale ? 'text-rose-600' : ''">{{ link.label }}</RouterLink></nav>
      <div class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-0">
        <img v-if="channel === 'kids'" src="/images/superkids/logo-supermember.svg" alt="super members" class="mr-2 hidden h-7 w-auto lg:block" />
        <div v-else class="hidden text-right sm:block"><RouterLink to="/hesabim" class="block text-[10px] font-black uppercase">SuperMember</RouterLink><span class="block text-[10px] text-neutral-600"><RouterLink to="/kayit">Üye Ol</RouterLink> / <RouterLink to="/giris">Giriş Yap</RouterLink></span></div>
        <button type="button" class="grid size-10 place-items-center" aria-label="Aramayı aç" :aria-expanded="searchOpen" @click="searchOpen = !searchOpen"><Search :size="21" /></button>
        <RouterLink to="/hesabim" class="grid size-10 place-items-center" aria-label="Hesabım"><UserRound :size="21" /></RouterLink>
        <RouterLink to="/hesabim/favorilerim" class="relative grid size-10 place-items-center" aria-label="Favorilerim"><Heart :size="21" /><span v-if="favoriteCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ favoriteCount }}</span></RouterLink>
        <button type="button" class="grid size-10 place-items-center" aria-label="Sepeti aç" @click="emit('open-cart')"><span class="relative grid size-9 place-items-center"><ShoppingBag :size="20" /><span v-if="cartCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ cartCount }}</span></span></button>
      </div>
    </div>
    <Transition name="search-panel"><div v-if="searchOpen" class="mx-auto max-w-[1440px] border-t border-neutral-100 px-5 py-3 sm:px-8"><div class="mx-auto max-w-2xl"><SearchBar :products="productStore.products" /></div></div></Transition>
    <div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 md:hidden" @click.self="menuOpen = false"><nav class="h-full w-[min(84vw,360px)] bg-white p-5" aria-label="Mobil menü"><div class="mb-7 flex items-center justify-between"><RouterLink :to="logoTo" class="text-xl font-black uppercase" @click="menuOpen = false">{{ logoLabel }}</RouterLink><button type="button" class="grid size-10 place-items-center" aria-label="Menüyü kapat" @click="menuOpen = false"><X :size="22" /></button></div><RouterLink v-for="link in links" :key="link.label" :to="link.to" class="block border-b border-neutral-200 py-4 text-sm font-bold uppercase" :class="link.sale ? 'text-rose-600' : ''" @click="menuOpen = false">{{ link.label }}</RouterLink></nav></div>
  </header>
</template>

<style scoped>
.search-panel-enter-active, .search-panel-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.search-panel-enter-from, .search-panel-leave-to { opacity: 0; transform: translateY(-5px); }
.announcement-enter-active, .announcement-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.announcement-enter-from { opacity: 0; transform: translateY(4px); }
.announcement-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
