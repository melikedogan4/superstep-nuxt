import fs from 'node:fs'
import path from 'node:path'

// 1) Drawer icindeki "Bunlari da Begenebilirsin" icin UGG/Salomon oncelikli gercek urun listesi hazirla
const showcasePath = path.resolve('app/data/cartShowcase.ts')
let showcaseSrc = fs.readFileSync(showcasePath, 'utf8').replace(/\r\n/g, '\n')

if (!showcaseSrc.includes('export const DRAWER_RECOMMENDED_PRODUCTS')) {
  const productsJsonPath = path.resolve('server-api/data/products.json')
  const picked = []
  const seenSlugs = new Set()

  if (fs.existsSync(productsJsonPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(productsJsonPath, 'utf8'))
      const list = Array.isArray(raw) ? raw : (raw.products || [])
      const priorities = [
        (p) => /ugg/i.test(String(p.brand || p.name || '')) && /platform/i.test(String(p.name || '')),
        (p) => /ugg/i.test(String(p.brand || p.name || '')),
        (p) => /salomon/i.test(String(p.brand || p.name || '')),
        (p) => /new balance|nike|adidas/i.test(String(p.brand || '')),
      ]

      for (const matcher of priorities) {
        for (const p of list) {
          if (picked.length >= 8) break
          if (!p || !p.slug || seenSlugs.has(p.slug)) continue
          if (!matcher(p)) continue
          const img = Array.isArray(p.images) ? p.images[0]?.url : ''
          if (!img) continue
          if (img.startsWith('/') && !fs.existsSync(path.resolve('public' + img))) continue
          seenSlugs.add(p.slug)
          const isWaterproof = /gtx|gore-tex|su geçirmez/i.test(String(p.name || ''))
          picked.push({
            id: 'drawer-rec-' + p.id,
            slug: p.slug,
            brand: String(p.brand || 'SuperStep'),
            name: String(p.name || ''),
            price: Number(p.price || 0),
            image: img,
            badge: isWaterproof ? 'SU GEÇİRMEZ' : (/ugg/i.test(String(p.brand || '')) || p.isBestseller ? 'BESTSELLER' : undefined),
            colorCount: Array.isArray(p.colors) && p.colors.length > 1 ? p.colors.length : undefined,
          })
        }
      }
    } catch {
      // fallback asagida CART_RECOMMENDED_PRODUCTS ile birlesir
    }
  }

  const appendBlock = `
export const DRAWER_RECOMMENDED_PRODUCTS: CartRecommendedProduct[] = [
  ...${JSON.stringify(picked, null, 2)},
  ...CART_RECOMMENDED_PRODUCTS,
].filter((item, idx, arr) => arr.findIndex((x) => x.slug === item.slug) === idx).slice(0, 10)
`
  fs.writeFileSync(showcasePath, showcaseSrc + appendBlock, 'utf8')
  console.log('OK: app/data/cartShowcase.ts icerisine DRAWER_RECOMMENDED_PRODUCTS eklendi.')
}

// 2) Yeni bilesen: app/components/organisms/AddedToCartDrawer.vue
const drawerVue = `<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, CheckCircle2, Heart, Plus, X } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cartStore'
import { useToast } from '../../composables/useToast'
import {
  DRAWER_RECOMMENDED_PRODUCTS,
  type CartRecommendedProduct,
} from '../../data/cartShowcase'

export interface AddedCartPreview {
  brand: string
  name: string
  image: string
  color: string
  size: string | number
  price: number
}

const props = defineProps<{
  open: boolean
  item: AddedCartPreview | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const router = useRouter()
const cartStore = useCartStore()
const toast = useToast()

const recsTrackRef = ref<HTMLElement | null>(null)
const quickAddId = ref<string | null>(null)
const likedIds = ref<string[]>([])

function formatTLFull(val: number): string {
  return (
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' TL'
  )
}

function formatTLShort(val: number): string {
  return Math.round(val).toLocaleString('tr-TR') + ' TL'
}

function sizesForRec(item: CartRecommendedProduct): string[] {
  if (/t-shirt|hoodie|ceket|mont/i.test(item.name)) return ['S', 'M', 'L', 'XL']
  if (/kadın/i.test(item.name)) return ['36', '37', '38', '39', '40']
  return ['39', '40', '41', '42', '43']
}

function toggleLike(item: CartRecommendedProduct): void {
  const idx = likedIds.value.indexOf(item.id)
  if (idx === -1) {
    likedIds.value.push(item.id)
    toast.success('Favorilere eklendi.')
  } else {
    likedIds.value.splice(idx, 1)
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

function scrollRecs(): void {
  const el = recsTrackRef.value
  if (!el) return
  el.scrollBy({ left: 260, behavior: 'smooth' })
}

async function goToCart(): Promise<void> {
  emit('close')
  await router.push('/sepet')
}

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-drawer">
      <div
        v-if="open && item"
        class="fixed inset-0 z-[80] flex justify-end bg-black/40"
        role="dialog"
        aria-modal="true"
        aria-label="Ürün sepetine eklendi"
        @click.self="emit('close')"
      >
        <aside class="flex h-full w-full max-w-[440px] flex-col overflow-y-auto bg-white px-6 pb-8 pt-6 shadow-2xl">
          <!-- Ust Baslik -->
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-[#4c9f62]">
              <CheckCircle2 :size="20" :stroke-width="1.8" class="shrink-0" />
              <h2 class="text-[18px] font-semibold tracking-tight">
                Ürün sepetine eklendi
              </h2>
            </div>
            <button
              type="button"
              aria-label="Paneli kapat"
              class="grid size-8 cursor-pointer place-items-center text-neutral-800 transition-colors hover:text-black"
              @click="emit('close')"
            >
              <X :size="20" :stroke-width="1.6" />
            </button>
          </div>

          <!-- Eklenen Urun Ozeti -->
          <div class="mt-6 flex items-start gap-4">
            <div class="flex size-[116px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-2">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.name"
                class="max-h-full max-w-full object-contain"
              />
            </div>

            <div class="min-w-0 flex-1 pt-0.5">
              <p class="text-[13.5px] leading-[1.45] text-neutral-900">
                <strong class="font-bold text-neutral-950">{{ item.brand }}</strong>
                {{ ' ' + item.name }}
              </p>

              <div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] text-neutral-700">
                <span>
                  Renk:
                  <strong class="font-bold uppercase text-neutral-950">{{ item.color }}</strong>
                </span>
                <span>
                  Beden:
                  <strong class="font-bold text-neutral-950">{{ item.size }}</strong>
                </span>
              </div>

              <p class="mt-3.5 text-[15.5px] font-bold tracking-tight text-neutral-950">
                {{ formatTLFull(item.price) }}
              </p>
            </div>
          </div>

          <!-- Aksiyon Butonlari -->
          <div class="mt-7 flex items-center justify-between gap-4">
            <button
              type="button"
              class="mx-auto cursor-pointer text-[13.5px] font-medium text-neutral-900 transition-opacity hover:opacity-70"
              @click="emit('close')"
            >
              Alışverişe Devam Et
            </button>

            <button
              type="button"
              class="flex h-[46px] min-w-[195px] cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-black"
              @click="goToCart"
            >
              Sepete Git
            </button>
          </div>

          <!-- Bunlari da Begenebilirsin -->
          <div class="mt-10">
            <h3 class="text-[15.5px] font-bold tracking-tight text-neutral-950">
              Bunları da Beğenebilirsin
            </h3>

            <div class="relative mt-4">
              <div
                ref="recsTrackRef"
                class="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth pb-2"
              >
                <article
                  v-for="rec in DRAWER_RECOMMENDED_PRODUCTS"
                  :key="rec.id"
                  class="flex w-[142px] shrink-0 flex-col"
                >
                  <div class="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
                    <img
                      :src="rec.image"
                      :alt="rec.name"
                      loading="lazy"
                      class="size-full object-contain p-1.5"
                    />

                    <span
                      v-if="rec.badge"
                      class="absolute left-2 top-2 bg-[#c8102e] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wide text-white"
                    >
                      {{ rec.badge }}
                    </span>

                    <button
                      type="button"
                      aria-label="Favorilere ekle"
                      class="absolute right-1.5 top-1.5 grid size-7 cursor-pointer place-items-center text-neutral-800"
                      @click="toggleLike(rec)"
                    >
                      <Heart
                        :size="15"
                        :stroke-width="1.6"
                        :class="likedIds.includes(rec.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-800'"
                      />
                    </button>

                    <span
                      v-if="rec.colorCount"
                      class="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[9.5px] font-semibold text-neutral-800"
                    >
                      <svg class="size-3 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="5.5" cy="8" r="4.5" fill="#f43f5e" />
                        <circle cx="10.5" cy="8" r="4.5" fill="#60a5fa" fill-opacity="0.85" />
                      </svg>
                      <span>{{ rec.colorCount }}</span>
                    </span>

                    <button
                      type="button"
                      aria-label="Hızlı sepete ekle"
                      class="absolute bottom-2 right-2 grid size-6 cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-colors hover:bg-black"
                      @click="quickAddId = quickAddId === rec.id ? null : rec.id"
                    >
                      <Plus :size="13" :stroke-width="2.2" />
                    </button>

                    <div
                      v-if="quickAddId === rec.id"
                      class="absolute inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-2"
                    >
                      <div class="flex items-center justify-between text-[10px] font-semibold text-neutral-900">
                        <span>Beden</span>
                        <button
                          type="button"
                          class="cursor-pointer text-neutral-500 hover:text-black"
                          @click="quickAddId = null"
                        >
                          <X :size="11" />
                        </button>
                      </div>
                      <div class="mt-1.5 flex flex-wrap gap-1">
                        <button
                          v-for="sz in sizesForRec(rec)"
                          :key="sz"
                          type="button"
                          class="min-w-6 cursor-pointer rounded border border-neutral-300 px-1 py-0.5 text-[10px] font-medium text-neutral-900 hover:border-black hover:bg-black hover:text-white"
                          @click="addRecToCart(rec, sz)"
                        >
                          {{ sz }}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="mt-2.5 flex flex-1 flex-col">
                    <p class="text-[12px] font-bold leading-tight text-neutral-950">
                      {{ rec.brand }}
                    </p>
                    <p class="mt-0.5 line-clamp-2 text-[11px] leading-[1.35] text-neutral-600">
                      {{ rec.name }}
                    </p>
                    <p class="mt-2 text-[12.5px] font-bold text-neutral-950">
                      {{ formatTLShort(rec.price) }}
                    </p>
                  </div>
                </article>
              </div>

              <button
                type="button"
                aria-label="Sonraki öneriler"
                class="absolute right-1 top-[88px] z-10 grid size-7 cursor-pointer place-items-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md hover:bg-black"
                @click="scrollRecs"
              >
                <ArrowRight :size="14" :stroke-width="1.8" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.cart-drawer-enter-active,
.cart-drawer-leave-active {
  transition: opacity 180ms ease;
}
.cart-drawer-enter-active aside,
.cart-drawer-leave-active aside {
  transition: transform 220ms ease;
}
.cart-drawer-enter-from,
.cart-drawer-leave-to {
  opacity: 0;
}
.cart-drawer-enter-from aside,
.cart-drawer-leave-to aside {
  transform: translateX(100%);
}
</style>
`

fs.writeFileSync(
  path.resolve('app/components/organisms/AddedToCartDrawer.vue'),
  drawerVue,
  'utf8'
)
console.log('OK: app/components/organisms/AddedToCartDrawer.vue olusturuldu.')

// 3) app/pages/urun/[slug].vue -> Yalnizca Sepete Ekle butonuna sag cekmece bagla
const detailPath = path.resolve('app/pages/urun/[slug].vue')
let dSrc = fs.readFileSync(detailPath, 'utf8').replace(/\r\n/g, '\n')

if (!dSrc.includes("import AddedToCartDrawer")) {
  dSrc = dSrc.replace(
    "import ProductGallery from '../../components/organisms/ProductGallery.vue'",
    "import ProductGallery from '../../components/organisms/ProductGallery.vue'\nimport AddedToCartDrawer, { type AddedCartPreview } from '../../components/organisms/AddedToCartDrawer.vue'"
  )
}

if (!dSrc.includes('const addedDrawerOpen = ref')) {
  dSrc = dSrc.replace(
    'const sizeGuideOpen = ref<boolean>(false)',
    'const sizeGuideOpen = ref<boolean>(false)\nconst addedDrawerOpen = ref<boolean>(false)\nconst lastAddedItem = ref<AddedCartPreview | null>(null)'
  )
}

const oldAddToCartRe = /function addToCart\(\): void \{[\s\S]*?\n\}/
if (!oldAddToCartRe.test(dSrc)) {
  throw new Error('urun/[slug].vue icinde addToCart fonksiyonu bulunamadi.')
}

const newAddToCart = `function addToCart(): void {
  if (!product.value) return
  if (selectedSize.value === null) {
    toast.error('Lütfen önce beden seçin.')
    return
  }
  cartStore.addItem(product.value, selectedSize.value)
  const itemKey = product.value.id + '__' + String(selectedSize.value)
  const added = cartStore.items.find((entry) => entry.key === itemKey)
  if (added) {
    if (!added.color) added.color = activeColorName.value
    if (cartDiscountRate.value > 0) added.app15Eligible = true
  }
  lastAddedItem.value = {
    brand: product.value.brand,
    name: product.value.name,
    image: primaryImageUrl.value,
    color: activeColorName.value,
    size: selectedSize.value,
    price: product.value.price,
  }
  addedDrawerOpen.value = true
}`

dSrc = dSrc.replace(oldAddToCartRe, newAddToCart)

if (!dSrc.includes('<AddedToCartDrawer')) {
  const closeTeleportIdx = dSrc.lastIndexOf('</Teleport>')
  if (closeTeleportIdx === -1) throw new Error('urun/[slug].vue icinde </Teleport> bulunamadi.')
  dSrc =
    dSrc.slice(0, closeTeleportIdx + '</Teleport>'.length) +
    '\n\n      <AddedToCartDrawer :open="addedDrawerOpen" :item="lastAddedItem" @close="addedDrawerOpen = false" />' +
    dSrc.slice(closeTeleportIdx + '</Teleport>'.length)
}

fs.writeFileSync(detailPath, dSrc, 'utf8')
console.log('OK: app/pages/urun/[slug].vue icerisine Sepete Ekle sag cekmecesi baglandi.')

// 4) app/pages/sepet.vue -> Dolu sepet gercek siteyle birebir + Bunlari da Begenebilirsin her iki durumda
const sepetVue = `<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-vue-next'
import type { Product } from '~/types'
import { useToast } from '../composables/useToast'
import { applyPageSeo } from '../composables/useSeo'
import { useAuthStore } from '../stores/authStore'
import { useCartStore, type StoreCartItem } from '../stores/cartStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useProductStore } from '../stores/productsStore'
import {
  CART_LOOK_CARDS,
  CART_RECOMMENDED_PRODUCTS,
  type CartRecommendedProduct,
} from '../data/cartShowcase'

applyPageSeo({
  title: 'Sepetim | SuperStep',
  description: 'SuperStep alışveriş sepetin.',
})

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const toast = useToast()

const couponOpen = ref<boolean>(false)
const couponInput = ref<string>(cartStore.couponCode)
const applyingCoupon = ref<boolean>(false)

const giftCardOpen = ref<boolean>(false)
const giftCardInput = ref<string>('')
const giftCardError = ref<string>('')

const giftWrapKeys = ref<string[]>([])
const looksTrackRef = ref<HTMLElement | null>(null)
const recsTrackRef = ref<HTMLElement | null>(null)
const quickAddId = ref<string | null>(null)
const likedRecIds = ref<string[]>([])

const extraCartDiscount = computed<number>(() => {
  const eligibleTotal = cartStore.items.reduce(
    (sum, item) => sum + (item.app15Eligible ? item.price * item.quantity : 0),
    0
  )
  return Math.round(eligibleTotal * 0.15 * 100) / 100
})

const finalPayableTotal = computed<number>(() =>
  Math.max(0, cartStore.subtotal - extraCartDiscount.value - cartStore.discount)
)

function formatTLFull(val: number): string {
  return (
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' TL'
  )
}

function formatPriceShort(val: number): string {
  return Math.round(val).toLocaleString('tr-TR') + ' TL'
}

function itemImageUrl(item: StoreCartItem): string {
  if (typeof item.image === 'string') return item.image
  return item.image?.url || ''
}

function detectColorFromName(name: string): string {
  const palette = [
    'Bej', 'Beyaz', 'Siyah', 'Mavi', 'Lacivert', 'Gri', 'Kırmızı',
    'Kahverengi', 'Yeşil', 'Pembe', 'Bordo', 'Haki', 'Krem', 'Gümüş', 'Mor', 'Sarı',
  ]
  const lower = name.toLocaleLowerCase('tr-TR')
  return palette.find((c) => lower.includes(c.toLocaleLowerCase('tr-TR'))) || 'STANDART'
}

function itemColorLabel(item: StoreCartItem): string {
  return (item.color || detectColorFromName(item.name)).toLocaleUpperCase('tr-TR')
}

function hasItemDiscount(item: StoreCartItem): boolean {
  return Number(item.originalPrice ?? 0) > Number(item.price ?? 0)
}

function toggleGiftWrap(key: string): void {
  const idx = giftWrapKeys.value.indexOf(key)
  if (idx === -1) giftWrapKeys.value.push(key)
  else giftWrapKeys.value.splice(idx, 1)
}

function decreaseQuantity(item: StoreCartItem): void {
  if (item.quantity <= 1) {
    cartStore.removeItem(item.productId, item.size)
    toast.info('Ürün sepetinden çıkarıldı.')
    return
  }
  cartStore.updateQuantity(item.productId, item.size, item.quantity - 1)
}

function increaseQuantity(item: StoreCartItem): void {
  if (item.quantity >= item.maxStock) {
    toast.info('Bu beden için maksimum stok adedine ulaştın.')
    return
  }
  cartStore.updateQuantity(item.productId, item.size, item.quantity + 1)
}

function removeCartItem(item: StoreCartItem): void {
  cartStore.removeItem(item.productId, item.size)
  toast.info('Ürün sepetinden çıkarıldı.')
}

function moveCartItemToFavorites(item: StoreCartItem): void {
  const product: Product | undefined = productStore.getProductById(item.productId)
  if (product) favoritesStore.addFavorite(product)
  cartStore.removeItem(item.productId, item.size)
  toast.success('Ürün favorilerine taşındı.')
}

async function applyCoupon(): Promise<void> {
  if (!couponInput.value.trim()) return
  applyingCoupon.value = true
  try {
    const applied = await cartStore.applyCoupon(couponInput.value)
    if (applied) toast.success(cartStore.couponSuccess || 'Kupon uygulandı.')
    else toast.error(cartStore.couponError || 'Kupon uygulanamadı.')
  } finally {
    applyingCoupon.value = false
  }
}

function applyGiftCard(): void {
  giftCardError.value = ''
  const code = giftCardInput.value.trim()
  if (code.length < 6) {
    giftCardError.value = 'Geçerli bir hediye kartı kodu girin.'
    return
  }
  toast.info('Hediye kartı ödeme adımında doğrulanacaktır.')
}

function scrollTrack(el: HTMLElement | null, dir: 1 | -1): void {
  if (!el) return
  const amount = Math.round(el.clientWidth * 0.72) * dir
  el.scrollBy({ left: amount, behavior: 'smooth' })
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
      color: detectColorFromName(item.name),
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
    <!-- DOLU SEPET: GERCEK SITE ILE BIREBIR -->
    <section
      v-if="cartStore.items.length"
      class="mx-auto max-w-[1440px] px-5 pb-14 pt-8 sm:px-8"
    >
      <div class="flex items-baseline gap-2">
        <h1 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
          Sepetim
        </h1>
        <span class="text-[15px] font-normal text-neutral-700">
          ({{ cartStore.itemCount }} Ürün)
        </span>
      </div>

      <div class="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_390px]">
        <!-- Sol Urun Kartlari -->
        <div class="space-y-4">
          <article
            v-for="item in cartStore.items"
            :key="item.key"
            class="flex flex-col gap-5 rounded-xl border border-neutral-200 bg-white p-4 sm:flex-row sm:p-5"
          >
            <RouterLink
              :to="'/urun/' + item.slug"
              class="flex size-[136px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-2 sm:size-[154px]"
            >
              <img
                v-if="itemImageUrl(item)"
                :src="itemImageUrl(item)"
                :alt="item.name"
                class="max-h-full max-w-full object-contain"
              />
            </RouterLink>

            <div class="flex min-w-0 flex-1 flex-col justify-between">
              <!-- Ust Satir: Urun Adi + Fiyatlar -->
              <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
                <RouterLink
                  :to="'/urun/' + item.slug"
                  class="text-[14.5px] font-medium leading-snug text-neutral-900 transition-colors hover:text-black"
                >
                  {{ item.name }}
                </RouterLink>

                <div class="shrink-0 sm:text-right">
                  <div class="flex flex-wrap items-center gap-2 sm:justify-end">
                    <span
                      v-if="hasItemDiscount(item)"
                      class="text-[14px] font-normal text-neutral-900 line-through"
                    >
                      {{ formatTLFull(item.originalPrice * item.quantity) }}
                    </span>
                    <span
                      class="text-[15.5px] font-bold"
                      :class="hasItemDiscount(item) ? 'text-[#c8102e]' : 'text-neutral-950'"
                    >
                      {{ formatTLFull(item.price * item.quantity) }}
                    </span>
                  </div>

                  <p
                    v-if="hasItemDiscount(item)"
                    class="mt-1 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#c8102e]"
                  >
                    <svg
                      class="size-3.5 shrink-0 text-[#c8102e]"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1.5 4.5L6 9l2.5-2.5L14 12" />
                      <path d="M10.5 12H14V8.5" />
                    </svg>
                    <span>Son 10 Günün En Düşük Fiyatı</span>
                  </p>
                </div>
              </div>

              <!-- Orta Satir: Renk/Beden/Satici + Adet Secici -->
              <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-neutral-800">
                    <span>
                      Renk:
                      <strong class="font-bold uppercase text-neutral-950">{{ itemColorLabel(item) }},</strong>
                    </span>
                    <span>
                      Beden:
                      <strong class="font-bold text-neutral-950">{{ item.size }}</strong>
                    </span>
                  </div>

                  <div class="flex items-center gap-1.5 text-[12px] text-neutral-500">
                    <span>Satıcı: Superstep</span>
                    <svg
                      class="size-4 text-neutral-500"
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
                  </div>
                </div>

                <div class="inline-flex h-[38px] items-center rounded-md border border-neutral-300 bg-white">
                  <button
                    type="button"
                    aria-label="Adedi azalt"
                    class="grid h-full w-9 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black"
                    @click="decreaseQuantity(item)"
                  >
                    <Minus :size="14" :stroke-width="1.8" />
                  </button>
                  <span class="w-8 text-center text-[13.5px] font-semibold text-neutral-950">
                    {{ item.quantity }}
                  </span>
                  <button
                    type="button"
                    aria-label="Adedi artır"
                    class="grid h-full w-9 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black"
                    @click="increaseQuantity(item)"
                  >
                    <Plus :size="14" :stroke-width="1.8" />
                  </button>
                </div>
              </div>

              <!-- Alt Satir: Hediye Paketi + Sil / Favoriye Al -->
              <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                <label class="inline-flex cursor-pointer items-center gap-2 text-[12px] text-neutral-700 select-none">
                  <input
                    type="checkbox"
                    :checked="giftWrapKeys.includes(item.key)"
                    class="size-[17px] cursor-pointer rounded border-neutral-300 accent-black"
                    @change="toggleGiftWrap(item.key)"
                  />
                  <Gift :size="15" :stroke-width="1.6" class="text-neutral-700" />
                  <span>Hediye paketi istiyorum</span>
                </label>

                <div class="inline-flex items-center border-b border-neutral-900 pb-0.5 text-[12.5px] font-medium text-neutral-900">
                  <button
                    type="button"
                    class="cursor-pointer transition-opacity hover:opacity-70"
                    @click="removeCartItem(item)"
                  >
                    Sil
                  </button>
                  <span class="mx-1 text-neutral-500">/</span>
                  <button
                    type="button"
                    class="cursor-pointer transition-opacity hover:opacity-70"
                    @click="moveCartItemToFavorites(item)"
                  >
                    Favoriye Al
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- Sag Siparis Ozeti Kutusu -->
        <aside class="rounded-2xl bg-[#f7f7f7] p-6 sm:p-7">
          <h2 class="text-[18px] font-bold tracking-tight text-neutral-950">
            Sipariş Özeti
          </h2>

          <div class="mt-5 space-y-3 text-[13.5px]">
            <div class="flex items-center justify-between gap-4">
              <span class="text-neutral-800">Ürün tutarı</span>
              <span class="font-semibold text-neutral-950">
                {{ formatTLFull(cartStore.subtotal) }}
              </span>
            </div>

            <div
              v-if="extraCartDiscount > 0"
              class="flex items-center justify-between gap-4"
            >
              <span class="text-neutral-800">SEPETTE EK %15 İNDİRİM</span>
              <span class="font-semibold text-neutral-950">
                -{{ formatTLFull(extraCartDiscount) }}
              </span>
            </div>

            <div
              v-if="cartStore.discount > 0"
              class="flex items-center justify-between gap-4 text-[#4c9f62]"
            >
              <span>Kupon İndirimi</span>
              <span class="font-semibold">-{{ formatTLFull(cartStore.discount) }}</span>
            </div>
          </div>

          <div class="my-5 border-t border-neutral-200" />

          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[15px] font-medium text-neutral-900">Ara toplam</p>
              <p class="mt-0.5 text-[12px] text-neutral-500">Tüm Vergiler Dahil</p>
            </div>
            <p class="text-[21px] font-bold tracking-tight text-[#c8102e]">
              {{ formatTLFull(finalPayableTotal) }}
            </p>
          </div>

          <!-- Kupon Kodu Ekle Akordeonu -->
          <div class="mt-5 overflow-hidden rounded-lg border border-neutral-300 bg-white">
            <button
              type="button"
              class="flex h-[48px] w-full cursor-pointer items-center justify-between px-4 text-[14px] font-semibold text-neutral-950"
              @click="couponOpen = !couponOpen"
            >
              <span>Kupon Kodu Ekle</span>
              <Minus v-if="couponOpen" :size="16" :stroke-width="1.8" />
              <Plus v-else :size="16" :stroke-width="1.8" />
            </button>

            <form
              v-if="couponOpen"
              class="border-t border-neutral-200 p-3"
              @submit.prevent="applyCoupon"
            >
              <div class="flex gap-2">
                <input
                  v-model="couponInput"
                  type="text"
                  autocomplete="off"
                  placeholder="Kupon kodunu gir"
                  class="h-10 min-w-0 flex-1 rounded-md border border-neutral-300 px-3 text-[13px] uppercase outline-none focus:border-black"
                />
                <button
                  type="submit"
                  :disabled="applyingCoupon"
                  class="h-10 shrink-0 cursor-pointer rounded-md bg-[#1a1a1a] px-4 text-[12.5px] font-semibold text-white hover:bg-black disabled:opacity-60"
                >
                  Uygula
                </button>
              </div>
              <p v-if="cartStore.couponError" class="mt-2 text-[11.5px] text-[#c8102e]">
                {{ cartStore.couponError }}
              </p>
              <p v-else-if="cartStore.couponSuccess" class="mt-2 text-[11.5px] text-[#4c9f62]">
                {{ cartStore.couponSuccess }}
              </p>
            </form>
          </div>

          <!-- Hediye Karti Akordeonu -->
          <div class="mt-3 overflow-hidden rounded-lg border border-neutral-300 bg-white">
            <button
              type="button"
              class="flex h-[48px] w-full cursor-pointer items-center justify-between px-4 text-[14px] font-semibold text-neutral-950"
              @click="giftCardOpen = !giftCardOpen"
            >
              <span>Hediye Kartı</span>
              <Minus v-if="giftCardOpen" :size="16" :stroke-width="1.8" />
              <Plus v-else :size="16" :stroke-width="1.8" />
            </button>

            <form
              v-if="giftCardOpen"
              class="border-t border-neutral-200 p-3"
              @submit.prevent="applyGiftCard"
            >
              <div class="flex gap-2">
                <input
                  v-model="giftCardInput"
                  type="text"
                  autocomplete="off"
                  placeholder="Hediye kartı numarası"
                  class="h-10 min-w-0 flex-1 rounded-md border border-neutral-300 px-3 text-[13px] outline-none focus:border-black"
                />
                <button
                  type="submit"
                  class="h-10 shrink-0 cursor-pointer rounded-md bg-[#1a1a1a] px-4 text-[12.5px] font-semibold text-white hover:bg-black"
                >
                  Uygula
                </button>
              </div>
              <p v-if="giftCardError" class="mt-2 text-[11.5px] text-[#c8102e]">
                {{ giftCardError }}
              </p>
            </form>
          </div>

          <!-- Sepeti Onayla Butonu -->
          <RouterLink
            to="/odeme"
            class="mt-5 flex h-[48px] w-full items-center justify-center rounded-full bg-[#1a1a1a] text-[14.5px] font-semibold text-white transition-colors hover:bg-black"
          >
            Sepeti Onayla
          </RouterLink>
        </aside>
      </div>
    </section>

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

      <!-- Kombinlerle Tarzini Yarat (bos sepette) -->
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
    </template>

    <!-- Bunlari da Begenebilirsin (hem dolu hem bos sepette) -->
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
                class="absolute left-3 top-3 bg-[#c8102e] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-white"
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
                {{ formatPriceShort(item.price) }}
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
