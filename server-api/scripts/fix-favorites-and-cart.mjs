import fs from 'node:fs'
import path from 'node:path'

const cartImgDir = path.resolve('public/images/cart')
fs.mkdirSync(cartImgDir, { recursive: true })
fs.mkdirSync(path.resolve('app/data'), { recursive: true })

const LOOK_URLS = [
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/15/8d02b136-0d64-4e0f-9305-6fab100510c0_size3840x4660_cropCenter.jpg',
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/04/5eaa2681-2de0-495f-9f9d-1016c561e20a_size3840x4660_cropCenter.jpg',
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/04/33935199-fed3-4e21-a18c-73a430b5c2de_size3840x4660_cropCenter.jpg',
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/04/fdcd276e-f76e-4d11-ad18-3b3414fa5013_size3840x4660_cropCenter.jpg',
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/15/ed5015e5-d89d-4670-a3c9-1c2b17530df7_size3840x4660_cropCenter.jpg',
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/04/f1aaa0f0-98f2-4f29-b357-08aa67dc8c09_size3840x4660_cropCenter.jpg',
]

const REC_ITEMS = [
  {
    id: 'cart-rec-1',
    slug: 'adidas-samba-mary-jane-kadin-beyaz-babet',
    brand: 'adidas',
    name: 'adidas Samba Mary Jane Kadın Beyaz Babet',
    price: 6599,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76805156/45d30980-13ca-4682-b5d3-8f2e6290982d_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-2',
    slug: 'adidas-samba-mary-jane-kadin-siyah-babet',
    brand: 'adidas',
    name: 'adidas Samba Mary Jane Kadın Siyah Babet',
    price: 6599,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/07/76802349/0b779303-0bf8-473b-8809-e1caeb97ac19_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-3',
    slug: 'new-balance-1906-lifestyle-unisex-beyaz-spor-ayakkabi',
    brand: 'New Balance',
    name: 'New Balance 1906 Lifestyle Unisex Beyaz Spor Ayakkabı',
    price: 9990,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770451/5d5f0184-920c-4ac2-b14b-ea2e0e45a840_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-4',
    slug: 'nike-air-max-moto-2k-erkek-gri-spor-ayakkabi',
    brand: 'Nike',
    name: 'Nike Air Max Moto 2K Erkek Gri Spor Ayakkabı',
    price: 7199,
    colorCount: 5,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/21/78123303/c6fadbe2-56f8-4f9d-b1a5-781aff40d7e9_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-5',
    slug: 'nike-icon-futura-erkek-siyah-t-shirt',
    brand: 'Nike',
    name: 'Nike Icon Futura Erkek Siyah T-Shirt',
    price: 1399,
    colorCount: 3,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/10/08/219368/a4a892eb-ef06-4e8a-a4e1-decda2902de3_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-6',
    slug: 'new-balance-2000-lifestyle-unisex-gri-spor-ayakkabi',
    brand: 'New Balance',
    name: 'New Balance 2000 Lifestyle Unisex Gri Spor Ayakkabı',
    price: 9990,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/07/76770837/2a2e13b2-8e1f-471f-bf2a-39bbe50f3df0_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-7',
    slug: 'adidas-samba-og-kadin-gumus-spor-ayakkabi',
    brand: 'adidas',
    name: 'adidas Samba Og Kadın Gümüş Spor Ayakkabı',
    price: 7799,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76804426/0f2d1937-da05-4df6-a3f6-d37583882e37_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-8',
    slug: 'new-balance-2002-unisex-gri-spor-ayakkabi',
    brand: 'New Balance',
    name: 'New Balance 2002 Unisex Gri Spor Ayakkabı',
    price: 12490,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76764843/473fd1dd-6b7b-4c84-b9c3-a4e3d065c91f_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-9',
    slug: 'new-balance-530-lifestyle-unisex-beyaz-spor-ayakkabi',
    brand: 'New Balance',
    name: 'New Balance 530 Lifestyle Unisex Beyaz Spor Ayakkabı',
    price: 7499,
    badge: 'BESTSELLER',
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/393116/2e2b8f1f-9067-48c4-a269-31cca27098e4_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-10',
    slug: 'adidas-crazychaos-2000-erkek-yesil-spor-ayakkabi',
    brand: 'adidas',
    name: 'adidas Crazychaos 2000 Erkek Yeşil Spor Ayakkabı',
    price: 4699,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/23/77503570/614e1553-15fb-47bd-b1d1-d568fc6c8b38_size3840x3840_cropCenter.jpg',
  },
  {
    id: 'cart-rec-11',
    slug: 'new-balance-1906-lifestyle-unisex-gri-spor-ayakkabi',
    brand: 'New Balance',
    name: 'New Balance 1906 Lifestyle Unisex Gri Spor Ayakkabı',
    price: 9290,
    image: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76771535/43a08a5b-e5a3-4a0f-88db-8d986327e5d3_size3840x3840_cropCenter.jpg',
  },
]

async function downloadFile(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) return true
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://www.superstep.com.tr/',
      },
    })
    if (!res.ok) return false
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
    return true
  } catch {
    return false
  }
}

const HOTSPOTS = [
  [{ x: 63, y: 47 }, { x: 52, y: 63 }],
  [{ x: 70, y: 31 }, { x: 59, y: 40 }, { x: 69, y: 81 }],
  [{ x: 47, y: 47 }, { x: 52, y: 74 }],
  [{ x: 55, y: 36 }, { x: 48, y: 68 }],
  [{ x: 60, y: 42 }, { x: 45, y: 72 }],
  [{ x: 54, y: 38 }, { x: 61, y: 75 }],
]

const looksBuilt = await Promise.all(
  LOOK_URLS.map(async (url, idx) => {
    const file = `look-${idx + 1}.jpg`
    const ok = await downloadFile(url, path.join(cartImgDir, file))
    return {
      id: `look-${idx + 1}`,
      image: ok ? `/images/cart/${file}` : url,
      alt: `Kombin ${idx + 1}`,
      to: '/trend-modeller',
      hotspots: HOTSPOTS[idx] || [{ x: 55, y: 50 }],
    }
  })
)

const recsBuilt = await Promise.all(
  REC_ITEMS.map(async (item, idx) => {
    const file = `rec-${idx + 1}.jpg`
    const ok = await downloadFile(item.image, path.join(cartImgDir, file))
    return {
      id: item.id,
      slug: item.slug,
      brand: item.brand,
      name: item.name,
      price: item.price,
      badge: item.badge || undefined,
      colorCount: item.colorCount || undefined,
      image: ok ? `/images/cart/${file}` : item.image,
    }
  })
)

console.log(`OK: ${looksBuilt.length} kombin ve ${recsBuilt.length} oneri gorseli hazir.`)

// 1) app/data/cartShowcase.ts
const showcaseTs = `export interface CartLookCard {
  id: string
  image: string
  alt: string
  to: string
  hotspots: { x: number; y: number }[]
}

export interface CartRecommendedProduct {
  id: string
  slug: string
  brand: string
  name: string
  price: number
  image: string
  badge?: string
  colorCount?: number
}

export const CART_LOOK_CARDS: CartLookCard[] = ${JSON.stringify(looksBuilt, null, 2)}

export const CART_RECOMMENDED_PRODUCTS: CartRecommendedProduct[] = ${JSON.stringify(recsBuilt, null, 2)}
`
fs.writeFileSync(path.resolve('app/data/cartShowcase.ts'), showcaseTs, 'utf8')
console.log('OK: app/data/cartShowcase.ts olusturuldu.')

// 2) AppHeader.vue -> Yalnizca kalp yonlendirmesi + sepet hover paneli ve /sepet linki
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let hSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

if (!hSrc.includes("from '../../stores/cartStore'")) {
  hSrc = hSrc.replace(
    "import { useAuthStore } from '../../stores/authStore'",
    "import { useAuthStore } from '../../stores/authStore'\nimport { useCartStore } from '../../stores/cartStore'"
  )
}

if (!hSrc.includes('const cartMenuOpen = ref')) {
  const cartStateBlock = `
const cartStore = useCartStore()
const cartMenuOpen = ref<boolean>(false)
let cartCloseTimer: ReturnType<typeof setTimeout> | null = null

const formattedCartSubtotal = computed<string>(() =>
  cartStore.subtotal.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' TL'
)

function openCartMenu(): void {
  if (cartCloseTimer) {
    clearTimeout(cartCloseTimer)
    cartCloseTimer = null
  }
  closeMegaNow()
  closeHbMegaNow()
  closeAccountMenuNow()
  cartMenuOpen.value = true
}

function scheduleCloseCartMenu(): void {
  if (cartCloseTimer) clearTimeout(cartCloseTimer)
  cartCloseTimer = setTimeout(() => {
    cartMenuOpen.value = false
  }, 150)
}

function closeCartMenuNow(): void {
  if (cartCloseTimer) {
    clearTimeout(cartCloseTimer)
    cartCloseTimer = null
  }
  cartMenuOpen.value = false
}

watch(() => route.fullPath, closeCartMenuNow)
`
  const scriptCloseIdx = hSrc.indexOf('</script>')
  if (scriptCloseIdx === -1) throw new Error('AppHeader.vue icinde </script> bulunamadi.')
  hSrc = hSrc.slice(0, scriptCloseIdx) + cartStateBlock + hSrc.slice(scriptCloseIdx)
}

// 2a) Kalp ikonunu giris yoksa /giris sayfasina yonlendir
const heartBlockRe =
  /<RouterLink\s+(?::)?to="[^"]*"\s+class="relative grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"\s+aria-label="Favorilerim"[\s\S]*?<\/RouterLink>/

if (!heartBlockRe.test(hSrc)) {
  throw new Error('AppHeader.vue icinde Favorilerim linki bulunamadi.')
}

const newHeartBlock = `<RouterLink
          :to="authStore.isAuthenticated ? '/hesabim/favorilerim' : '/giris'"
          class="relative grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Favorilerim"
          @click="closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow(); closeCartMenuNow()"
        >
          <Heart :size="21" :stroke-width="1.5" />
          <span
            v-if="favoriteCount"
            class="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white"
          >
            {{ favoriteCount }}
          </span>
        </RouterLink>`

hSrc = hSrc.replace(heartBlockRe, newHeartBlock)

// 2b) Sepet butonunu hover paneli + /sepet linki ile guncelle
const bagBlockRe =
  /<button\s+type="button"\s+class="grid size-9 cursor-pointer place-items-center text-neutral-950 transition-colors hover:text-black"\s+aria-label="Sepeti aç"[\s\S]*?<\/button>/

if (!bagBlockRe.test(hSrc) && !hSrc.includes('Sepetim({{ cartStore.itemCount }} ürün)')) {
  throw new Error('AppHeader.vue icinde Sepet butonu bulunamadi.')
}

if (bagBlockRe.test(hSrc)) {
  const newBagBlock = `<div
          class="relative"
          @mouseenter="openCartMenu"
          @mouseleave="scheduleCloseCartMenu"
        >
          <RouterLink
            to="/sepet"
            class="grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
            aria-label="Sepetim"
            @click="closeCartMenuNow(); closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow()"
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
          </RouterLink>

          <Transition name="mega-panel">
            <div
              v-if="cartMenuOpen"
              class="absolute right-0 top-full z-50 pt-2.5"
              @mouseenter="openCartMenu"
              @mouseleave="scheduleCloseCartMenu"
            >
              <div class="w-[370px] rounded-2xl border border-neutral-100 bg-white p-6 shadow-[0_10px_34px_rgba(0,0,0,0.12)]">
                <div class="flex items-center justify-between gap-4">
                  <p class="text-[20px] font-bold tracking-tight text-neutral-950">
                    Sepetim({{ cartStore.itemCount }} ürün)
                  </p>
                  <button
                    type="button"
                    aria-label="Sepet önizlemesini kapat"
                    class="grid size-7 cursor-pointer place-items-center text-neutral-800 transition-colors hover:text-black"
                    @click="closeCartMenuNow"
                  >
                    <X :size="18" :stroke-width="1.6" />
                  </button>
                </div>

                <div
                  v-if="cartStore.items.length"
                  class="mt-4 max-h-[200px] divide-y divide-neutral-100 overflow-y-auto border-y border-neutral-100 py-1"
                >
                  <div
                    v-for="item in cartStore.items"
                    :key="item.key"
                    class="flex items-center gap-3 py-2.5"
                  >
                    <img
                      v-if="typeof item.image === 'string' ? item.image : item.image?.url"
                      :src="typeof item.image === 'string' ? item.image : item.image?.url"
                      :alt="item.name"
                      class="size-12 shrink-0 rounded bg-[#f6f6f6] object-contain p-1"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-[12px] font-semibold text-neutral-950">{{ item.name }}</p>
                      <p class="text-[11px] text-neutral-500">
                        Beden: {{ item.size }} · Adet: {{ item.quantity }}
                      </p>
                    </div>
                    <span class="shrink-0 text-[12px] font-bold text-neutral-950">
                      {{ (item.price * item.quantity).toLocaleString('tr-TR') }} TL
                    </span>
                  </div>
                </div>

                <div class="mt-5 flex items-baseline justify-between gap-4">
                  <span class="text-[14.5px] font-normal text-neutral-900">Ara toplam:</span>
                  <span class="text-[20px] font-bold tracking-tight text-neutral-950">
                    {{ formattedCartSubtotal }}
                  </span>
                </div>

                <div class="mt-7 flex items-center justify-between gap-4">
                  <RouterLink
                    to="/sepet"
                    class="mx-auto text-[14.5px] font-medium text-neutral-950 underline underline-offset-4 transition-opacity hover:opacity-75"
                    @click="closeCartMenuNow"
                  >
                    Sepete Git
                  </RouterLink>
                  <RouterLink
                    :to="cartStore.items.length ? '/odeme' : '/sepet'"
                    class="flex h-[46px] shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeCartMenuNow"
                  >
                    Alışverişi Tamamla
                  </RouterLink>
                </div>
              </div>
            </div>
          </Transition>
        </div>`

  hSrc = hSrc.replace(bagBlockRe, newBagBlock)
}

fs.writeFileSync(headerPath, hSrc, 'utf8')
console.log('OK: AppHeader.vue kalp yonlendirmesi ve sepet hover paneli guncellendi.')

// 3) app/pages/sepet.vue -> Gercek sitedeki bos sepet + Kombinlerle Tarzini Yarat + Bunlari da Begenebilirsin + guven + 4 marka
const sepetVue = `<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-vue-next'
import type { CartItemRowData, Product } from '~/types'
import { useFormatters } from '../composables/useFormatters'
import { useToast } from '../composables/useToast'
import { applyPageSeo } from '../composables/useSeo'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import {
  CART_LOOK_CARDS,
  CART_RECOMMENDED_PRODUCTS,
  type CartRecommendedProduct,
} from '../data/cartShowcase'
import BaseButton from '../components/atoms/BaseButton.vue'
import CartItemRow from '../components/molecules/CartItemRow.vue'

applyPageSeo({
  title: 'Sepetim | SuperStep',
  description: 'SuperStep alışveriş sepetin.',
})

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const formatters = useFormatters()
const toast = useToast()

const couponInput = ref<string>(cartStore.couponCode)
const applyingCoupon = ref<boolean>(false)

const looksTrackRef = ref<HTMLElement | null>(null)
const recsTrackRef = ref<HTMLElement | null>(null)
const quickAddId = ref<string | null>(null)
const likedRecIds = ref<string[]>([])

function scrollTrack(el: HTMLElement | null, dir: 1 | -1): void {
  if (!el) return
  const amount = Math.round(el.clientWidth * 0.72) * dir
  el.scrollBy({ left: amount, behavior: 'smooth' })
}

function updateQuantity(item: CartItemRowData, quantity: number): void {
  cartStore.updateQuantity(item.productId, item.size, quantity)
}

function removeItem(item: CartItemRowData): void {
  cartStore.removeItem(item.productId, item.size)
  toast.info('Ürün sepetinden çıkarıldı.')
}

function moveToFavorites(item: CartItemRowData): void {
  const product: Product | undefined = productStore.getProductById(item.productId)
  if (product) favoritesStore.addFavorite(product)
  cartStore.removeItem(item.productId, item.size)
  toast.success('Ürün favorilerine taşındı.')
}

async function applyCoupon(): Promise<void> {
  applyingCoupon.value = true
  try {
    const applied = await cartStore.applyCoupon(couponInput.value)
    if (applied) toast.success(cartStore.couponSuccess || 'Kupon uygulandı.')
    else toast.error(cartStore.couponError || 'Kupon uygulanamadı.')
  } finally {
    applyingCoupon.value = false
  }
}

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR') + ' TL'
}

function sizesForRec(item: CartRecommendedProduct): string[] {
  if (/t-shirt/i.test(item.name)) return ['S', 'M', 'L', 'XL']
  if (/kadın/i.test(item.name)) return ['36', '37', '38', '39', '40']
  return ['40', '41', '42', '43', '44']
}

function toggleLikeRec(item: CartRecommendedProduct): void {
  const idx = likedRecIds.value.indexOf(item.id)
  if (idx === -1) {
    likedRecIds.value.push(item.id)
    toast.success('Favorilere eklendi.')
  } else {
    likedRecIds.value.splice(idx, 1)
    toast.info('Favorilerden çıkarıldı.')
  }
}

function addRecToCart(item: CartRecommendedProduct, size: string): void {
  const key = item.id + '__' + size
  const existing = cartStore.items.find((entry) => entry.key === key)
  if (existing) {
    cartStore.updateQuantity(existing.productId, existing.size, existing.quantity + 1)
  } else {
    cartStore.items.push({
      key,
      productId: item.id,
      slug: item.slug,
      brand: item.brand,
      name: item.name,
      price: item.price,
      originalPrice: item.price,
      image: item.image,
      app15Eligible: true,
      size,
      quantity: 1,
      maxStock: 10,
    })
  }
  quickAddId.value = null
  toast.success('Sepete eklendi: ' + item.name + ' (' + size + ')')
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
    <!-- DOLU SEPET -->
    <div v-if="cartStore.items.length" class="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-12">
      <header class="border-b border-neutral-200 pb-5">
        <p class="text-xs font-bold uppercase text-neutral-500">Alışveriş</p>
        <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
          Sepetim <span class="text-lg font-medium text-neutral-500">({{ cartStore.itemCount }})</span>
        </h1>
      </header>

      <div class="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-label="Sepet ürünleri">
          <CartItemRow
            v-for="item in cartStore.items"
            :key="item.key"
            :item="item"
            @update-quantity="updateQuantity"
            @remove="removeItem"
            @move-to-favorites="moveToFavorites"
          />
        </section>

        <aside class="h-fit rounded-xl border border-neutral-200 p-6">
          <h2 class="text-sm font-bold uppercase text-neutral-950">Kupon Kodu</h2>
          <form class="mt-3 flex gap-2" @submit.prevent="applyCoupon">
            <input
              v-model="couponInput"
              type="text"
              autocomplete="off"
              placeholder="Kupon kodu"
              aria-label="Kupon kodu"
              class="h-10 min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 text-xs uppercase outline-none focus:border-black"
            />
            <BaseButton size="sm" type="submit" :disabled="applyingCoupon">Uygula</BaseButton>
          </form>
          <p v-if="cartStore.couponError" class="mt-2 text-xs text-red-700" role="alert">
            {{ cartStore.couponError }}
          </p>
          <p v-else-if="cartStore.couponSuccess" class="mt-2 text-xs text-green-700" role="status">
            {{ cartStore.couponSuccess }}
          </p>

          <div class="mt-5 grid gap-3 border-t border-neutral-200 pt-4 text-sm">
            <div class="flex justify-between">
              <span>Ara toplam</span>
              <span>{{ formatters.formatCurrency(cartStore.subtotal) }}</span>
            </div>
            <div v-if="cartStore.discount" class="flex justify-between text-green-700">
              <span>İndirim</span>
              <span>-{{ formatters.formatCurrency(cartStore.discount) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Kargo</span>
              <span>{{ cartStore.shipping ? formatters.formatCurrency(cartStore.shipping) : 'Ücretsiz' }}</span>
            </div>
            <div class="flex justify-between border-t border-neutral-200 pt-3 text-base font-bold">
              <span>Toplam</span>
              <span>{{ formatters.formatCurrency(cartStore.total) }}</span>
            </div>
          </div>

          <p class="mt-3 text-xs leading-5 text-neutral-500">{{ cartStore.shippingEstimate }}</p>
          <RouterLink
            to="/odeme"
            class="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-[#1a1a1a] text-sm font-semibold text-white transition-colors hover:bg-black"
          >
            Alışverişi Tamamla
          </RouterLink>
        </aside>
      </div>
    </div>

    <!-- BOS SEPET: GERCEK SITE ILE BIREBIR -->
    <template v-else>
      <section class="mx-auto max-w-[600px] px-5 pb-16 pt-16 text-center sm:pt-20">
        <div class="mx-auto flex size-14 items-center justify-center text-neutral-950">
          <ShoppingBag :size="44" :stroke-width="1.35" />
        </div>
        <h1 class="mt-5 text-[24px] font-semibold tracking-tight text-neutral-950 sm:text-[26px]">
          Sepetinde henüz ürün yok
        </h1>
        <p class="mt-3 text-[13.5px] text-neutral-700">
          Alışverişlerini takip etmek ve deneyimini iyileştirmek için giriş yap.
        </p>

        <RouterLink
          :to="authStore.isAuthenticated ? '/' : '/giris'"
          class="mx-auto mt-8 flex h-[48px] w-full max-w-[440px] items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
        >
          {{ authStore.isAuthenticated ? 'Alışverişe Başla' : 'Üye Ol veya Giriş Yap' }}
        </RouterLink>
      </section>

      <!-- Kombinlerle Tarzini Yarat -->
      <section class="mx-auto max-w-[1440px] px-5 pb-16 pt-4 sm:px-8">
        <h2 class="text-[21px] font-semibold tracking-tight text-neutral-950 sm:text-[23px]">
          Kombinlerle Tarzını Yarat
        </h2>

        <div class="relative mt-6">
          <div
            ref="looksTrackRef"
            class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
          >
            <RouterLink
              v-for="look in CART_LOOK_CARDS"
              :key="look.id"
              :to="look.to"
              class="group relative block aspect-[3840/4660] w-[78vw] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[440px] lg:w-[520px]"
            >
              <img
                :src="look.image"
                :alt="look.alt"
                loading="lazy"
                class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <span
                class="absolute right-3.5 top-3.5 grid size-7 place-items-center text-neutral-600/80"
                aria-hidden="true"
              >
                <Sparkles :size="15" :stroke-width="1.6" />
              </span>

              <span
                v-for="(dot, dIdx) in look.hotspots"
                :key="dIdx"
                class="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-black/55 text-white shadow-md backdrop-blur-[1px] transition-transform group-hover:scale-110"
                :style="{ left: dot.x + '%', top: dot.y + '%' }"
                aria-hidden="true"
              >
                <Plus :size="12" :stroke-width="2.2" />
              </span>
            </RouterLink>
          </div>

          <button
            type="button"
            aria-label="Önceki kombinler"
            class="absolute left-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
            @click="scrollTrack(looksTrackRef, -1)"
          >
            <ArrowLeft :size="16" :stroke-width="1.8" />
          </button>

          <button
            type="button"
            aria-label="Sonraki kombinler"
            class="absolute right-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
            @click="scrollTrack(looksTrackRef, 1)"
          >
            <ArrowRight :size="16" :stroke-width="1.8" />
          </button>
        </div>
      </section>

      <!-- Bunlari da Begenebilirsin -->
      <section class="mx-auto max-w-[1440px] px-5 pb-16 pt-2 sm:px-8">
        <h2 class="text-[21px] font-semibold tracking-tight text-neutral-950 sm:text-[23px]">
          Bunları da Beğenebilirsin
        </h2>

        <div class="relative mt-6">
          <div
            ref="recsTrackRef"
            class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
          >
            <article
              v-for="item in CART_RECOMMENDED_PRODUCTS"
              :key="item.id"
              class="group flex w-[210px] shrink-0 flex-col sm:w-[248px]"
            >
              <div class="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
                <img
                  :src="item.image"
                  :alt="item.name"
                  loading="lazy"
                  class="size-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <span
                  v-if="item.badge"
                  class="absolute left-3 top-3 bg-[#1a1a1a] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-white"
                >
                  {{ item.badge }}
                </span>

                <button
                  type="button"
                  aria-label="Favorilere ekle"
                  class="absolute right-2.5 top-2.5 grid size-8 cursor-pointer place-items-center text-neutral-800 transition-transform hover:scale-110"
                  @click="toggleLikeRec(item)"
                >
                  <Heart
                    :size="18"
                    :stroke-width="1.6"
                    :class="likedRecIds.includes(item.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-800'"
                  />
                </button>

                <span
                  v-if="item.colorCount"
                  class="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-neutral-800 shadow-xs"
                >
                  <svg class="size-3.5 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="5.5" cy="8" r="4.5" fill="#f43f5e" />
                    <circle cx="10.5" cy="8" r="4.5" fill="#60a5fa" fill-opacity="0.85" />
                  </svg>
                  <span>{{ item.colorCount }}</span>
                </span>

                <button
                  type="button"
                  aria-label="Hızlı sepete ekle"
                  class="absolute bottom-3 right-3 grid size-7 cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-transform hover:scale-105 hover:bg-black"
                  @click="quickAddId = quickAddId === item.id ? null : item.id"
                >
                  <Plus :size="15" :stroke-width="2.2" />
                </button>

                <div
                  v-if="quickAddId === item.id"
                  class="absolute inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-2.5 backdrop-blur-xs"
                >
                  <div class="flex items-center justify-between text-[11px] font-semibold text-neutral-900">
                    <span>Beden Seç</span>
                    <button
                      type="button"
                      class="cursor-pointer text-neutral-500 hover:text-black"
                      @click="quickAddId = null"
                    >
                      <X :size="13" />
                    </button>
                  </div>
                  <div class="mt-2 flex flex-wrap gap-1">
                    <button
                      v-for="sz in sizesForRec(item)"
                      :key="sz"
                      type="button"
                      class="min-w-7 cursor-pointer rounded border border-neutral-300 px-1.5 py-0.5 text-[11px] font-medium text-neutral-900 transition-colors hover:border-black hover:bg-black hover:text-white"
                      @click="addRecToCart(item, sz)"
                    >
                      {{ sz }}
                    </button>
                  </div>
                </div>
              </div>

              <div class="mt-3 flex flex-1 flex-col">
                <p class="text-[13px] font-bold leading-tight text-neutral-950">
                  {{ item.brand }}
                </p>
                <h3 class="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-neutral-700">
                  {{ item.name }}
                </h3>
                <p class="mt-2.5 text-[13px] font-bold text-neutral-950">
                  {{ formatPrice(item.price) }}
                </p>
              </div>
            </article>
          </div>

          <button
            type="button"
            aria-label="Önceki ürünler"
            class="absolute left-2 top-[112px] z-10 hidden size-8 cursor-pointer place-items-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
            @click="scrollTrack(recsTrackRef, -1)"
          >
            <ArrowLeft :size="15" :stroke-width="1.8" />
          </button>

          <button
            type="button"
            aria-label="Sonraki ürünler"
            class="absolute right-2 top-[112px] z-10 hidden size-8 cursor-pointer place-items-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
            @click="scrollTrack(recsTrackRef, 1)"
          >
            <ArrowRight :size="15" :stroke-width="1.8" />
          </button>
        </div>
      </section>
    </template>

    <!-- 3'lu Guven Ikonlari -->
    <section class="mx-auto max-w-[1220px] px-6 pb-16 pt-8 sm:px-10">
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

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
`

fs.writeFileSync(path.resolve('app/pages/sepet.vue'), sepetVue, 'utf8')
console.log('TAMAM: app/pages/sepet.vue gercek siteyle birebir guncellendi.')
