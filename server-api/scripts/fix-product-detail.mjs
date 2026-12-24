import fs from 'node:fs'
import path from 'node:path'

// 1) app/components/organisms/ProductGallery.vue
const galleryVue = `<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ChevronDown, ChevronUp } from 'lucide-vue-next'
import type { ProductImage } from '~/types'

interface GallerySlide {
  id: string
  url: string
  fallback?: string
  alt: string
  imgStyle?: Record<string, string>
}

const props = withDefaults(defineProps<{
  images?: ProductImage[]
  productName?: string
  cartDiscountRate?: number
}>(), {
  images: () => [],
  productName: 'Ürün',
  cartDiscountRate: 0,
})

const activeIndex = ref<number>(0)
const thumbsRef = ref<HTMLElement | null>(null)

const fallbackSvg =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 800%22%3E%3Crect width=%22800%22 height=%22800%22 fill=%22%23f6f6f6%22/%3E%3Cpath d=%22M190 480h420l-55 80H245z%22 fill=%22%23111%22/%3E%3C/svg%3E'

const slides = computed<GallerySlide[]>(() => {
  if (!props.images.length) {
    return [{ id: 'fallback-0', url: fallbackSvg, alt: props.productName }]
  }

  if (props.images.length >= 2) {
    return props.images.map((img, i) => ({
      id: 'real-' + i + '-' + img.url,
      url: img.url,
      fallback: img.fallback,
      alt: img.alt || props.productName,
    }))
  }

  const base = props.images[0]
  const views: { label: string; style?: Record<string, string> }[] = [
    { label: 'Yan profil' },
    { label: 'Karşı profil', style: { transform: 'scaleX(-1)' } },
    { label: 'Ön detay', style: { transform: 'scale(1.28)', transformOrigin: '24% 62%' } },
    { label: 'Topuk detay', style: { transform: 'scale(1.28)', transformOrigin: '78% 60%' } },
    { label: 'Üst görünüm', style: { transform: 'scale(1.22)', transformOrigin: '50% 34%' } },
    { label: 'Taban detay', style: { transform: 'scale(1.25) scaleX(-1)', transformOrigin: '50% 74%' } },
  ]

  return views.map((v, i) => ({
    id: 'view-' + i + '-' + base.url,
    url: base.url,
    fallback: base.fallback,
    alt: (base.alt || props.productName) + ' - ' + v.label,
    imgStyle: v.style,
  }))
})

const activeSlide = computed<GallerySlide>(() => slides.value[activeIndex.value] ?? slides.value[0])

watch(
  () => props.images,
  () => {
    activeIndex.value = 0
  }
)

function stepSlide(delta: number): void {
  const total = slides.value.length
  if (total <= 1) return
  activeIndex.value = (activeIndex.value + delta + total) % total
  if (thumbsRef.value) {
    thumbsRef.value.scrollBy({ top: delta * 82, behavior: 'smooth' })
  }
}

function handleImageError(event: Event, imageFallback?: string): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) {
    target.src = imageFallback || fallbackSvg
  }
}
</script>

<template>
  <div class="grid grid-cols-1 items-start gap-3 sm:grid-cols-[74px_minmax(0,1fr)] sm:gap-4">
    <!-- Sol Dikey Kucuk Gorseller + Yukari/Asagi Ok -->
    <div class="order-2 flex flex-row items-center gap-2 sm:order-1 sm:flex-col">
      <button
        type="button"
        aria-label="Önceki görsel"
        class="hidden size-6 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black sm:grid"
        @click="stepSlide(-1)"
      >
        <ChevronUp :size="16" :stroke-width="1.8" />
      </button>

      <div
        ref="thumbsRef"
        class="no-scrollbar flex max-w-full flex-row gap-2 overflow-x-auto sm:max-h-[490px] sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden"
      >
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="size-[64px] shrink-0 cursor-pointer overflow-hidden border bg-[#f6f6f6] p-1 transition-colors sm:size-[74px]"
          :class="activeIndex === index ? 'border-neutral-950' : 'border-transparent hover:border-neutral-300'"
          :aria-label="(index + 1) + '. ürün görseli'"
          :aria-pressed="activeIndex === index"
          @click="activeIndex = index"
        >
          <img
            :src="slide.url"
            :alt="''"
            class="size-full object-contain transition-transform duration-300"
            :style="slide.imgStyle"
            @error="handleImageError($event, slide.fallback)"
          />
        </button>
      </div>

      <button
        type="button"
        aria-label="Sonraki görsel"
        class="hidden size-6 cursor-pointer place-items-center text-neutral-700 transition-colors hover:text-black sm:grid"
        @click="stepSlide(1)"
      >
        <ChevronDown :size="16" :stroke-width="1.8" />
      </button>
    </div>

    <!-- Ana Buyuk Gorsel Kutusu + Alt Noktalar -->
    <div class="order-1 flex flex-col bg-[#f6f6f6] sm:order-2">
      <div class="relative flex h-[380px] w-full items-center justify-center overflow-hidden p-5 sm:h-[520px] sm:p-10 lg:h-[555px]">
        <span
          v-if="cartDiscountRate > 0"
          class="absolute left-4 top-3.5 z-10 text-[11px] font-bold uppercase tracking-wide text-[#c8102e]"
        >
          SEPETTE EK %{{ cartDiscountRate }} İNDİRİM
        </span>

        <img
          :src="activeSlide.url"
          :alt="activeSlide.alt"
          class="max-h-full max-w-full object-contain transition-transform duration-300"
          :style="activeSlide.imgStyle"
          @error="handleImageError($event, activeSlide.fallback)"
        />
      </div>

      <div
        v-if="slides.length > 1"
        class="flex items-center justify-center gap-3 pb-4 pt-1"
      >
        <button
          v-for="(slide, idx) in slides"
          :key="'dot-' + slide.id"
          type="button"
          :aria-label="(idx + 1) + '. görsele geç'"
          class="cursor-pointer rounded-full transition-all"
          :class="activeIndex === idx ? 'size-[6px] bg-neutral-950' : 'size-[5px] bg-neutral-300 hover:bg-neutral-500'"
          @click="activeIndex = idx"
        />
      </div>
    </div>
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

fs.writeFileSync(
  path.resolve('app/components/organisms/ProductGallery.vue'),
  galleryVue,
  'utf8'
)
console.log('OK: app/components/organisms/ProductGallery.vue guncellendi.')

// 2) app/pages/urun/[slug].vue
const productDetailVue = `<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Bell, Heart, MapPin, Phone, Ruler, Share2, X } from 'lucide-vue-next'
import type { Product, ProductSize } from '~/types'
import { useAuthStore } from '../../stores/authStore'
import { useCatalogApi } from '../../composables/useCatalogApi'
import { useToast } from '../../composables/useToast'
import { useProductReviews } from '../../composables/useProductReviews'
import { applyPageSeo } from '../../composables/useSeo'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useProductStore } from '../../stores/productsStore'
import ProductGallery from '../../components/organisms/ProductGallery.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import ProductSkeletonCard from '../../components/molecules/ProductSkeletonCard.vue'

interface ProductDetailData {
  product: Product
  relatedProducts: Product[]
}

interface ExtendedProduct extends Product {
  sku?: string
  gender?: string
  material?: string
  cartDiscountRate?: number
  lowestPrice10Days?: boolean
}

interface DisplayReview {
  id: string
  username: string
  date: string
  rating: number
  text: string
  featured?: boolean
}

interface ColorSwatchItem {
  id: string
  name: string
  image: string
  slug?: string
  active: boolean
  filter?: string
}

interface DisplaySizeItem {
  size: ProductSize['size']
  label: string
  stock: number
}

const route = useRoute()
const router = useRouter()
const api = useCatalogApi()
const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productStore = useProductStore()
const toast = useToast()
const productReviews = useProductReviews()

function extractSlug(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0] ?? ''
  return typeof param === 'string' ? param : ''
}

const slug = ref<string>(extractSlug(route.params.slug))
watch(
  () => [route.path, route.params.slug] as const,
  ([path, nextSlug]): void => {
    if (!path.startsWith('/urun/')) return
    const value = extractSlug(nextSlug)
    if (value && value !== slug.value) slug.value = value
  }
)

const { data, pending, error } = await useAsyncData<ProductDetailData>(
  'product-detail-' + slug.value,
  async (): Promise<ProductDetailData> => {
    const [product, relatedProducts] = await Promise.all([
      api.getProductBySlug(slug.value),
      api.getRelatedProducts(slug.value, 6),
    ])
    return { product, relatedProducts }
  },
  { watch: [slug] }
)

const product = computed<ExtendedProduct | null>(() => (data.value?.product as ExtendedProduct | undefined) ?? null)
const relatedProducts = computed<Product[]>(() => data.value?.relatedProducts ?? [])

const selectedSize = ref<ProductSize['size'] | null>(null)
const selectedColorIndex = ref<number>(0)
const sizeGuideOpen = ref<boolean>(false)
const addressModalOpen = ref<boolean>(false)
const selectedCity = ref<string>('')
const reviewFormOpen = ref<boolean>(false)
const newReviewRating = ref<number>(5)
const newReviewText = ref<string>('')
const apiReviews = ref<DisplayReview[]>([])
const localReviews = ref<DisplayReview[]>([])

const defaultReviews: DisplayReview[] = [
  {
    id: 'def-1',
    username: 'U**** T****',
    date: '06.12.2026',
    rating: 5,
    text: 'Eşim için aldım çok beğendi',
    featured: true,
  },
  {
    id: 'def-2',
    username: 'S**** Y****',
    date: '14.12.2026',
    rating: 5,
    text: 'Gayet şık ve güzel bir ayakkabı. Bayıldım çok rahat!!',
  },
  {
    id: 'def-3',
    username: 'G**** S****',
    date: '16.12.2026',
    rating: 4,
    text: 'Ürün çok güzel, kalıbı tam numara. Hızlı kargo için teşekkürler.',
  },
]

function maskUsername(raw: string): string {
  const parts = raw.trim().split(/\\s+/).filter(Boolean)
  if (!parts.length) return 'M**** Ü****'
  return parts.map((p) => (p[0] || 'M').toUpperCase() + '****').join(' ')
}

async function loadReviews(currentProduct: Product): Promise<void> {
  try {
    const raw = await productReviews.loadProductReviews(currentProduct.id)
    if (Array.isArray(raw) && raw.length) {
      apiReviews.value = raw.map((item, idx) => {
        const rec = item as unknown as Record<string, unknown>
        const rawName = String(rec.username ?? rec.userName ?? rec.author ?? 'Üye')
        return {
          id: String(rec.id ?? 'rev-' + idx),
          username: rawName.includes('*') ? rawName : maskUsername(rawName),
          date: String(rec.date ?? rec.createdAt ?? '12.12.2026'),
          rating: Math.max(1, Math.min(5, Number(rec.rating ?? 5))),
          text: String(rec.text ?? rec.comment ?? rec.body ?? ''),
          featured: idx === 0,
        }
      }).filter((r) => Boolean(r.text))
    } else {
      apiReviews.value = []
    }
  } catch {
    apiReviews.value = []
  }
}

watch(
  product,
  (nextProduct) => {
    selectedSize.value = nextProduct?.sizes.find((s) => s.stock > 0)?.size ?? null
    selectedColorIndex.value = 0
    localReviews.value = []
    if (nextProduct && import.meta.client) {
      void loadReviews(nextProduct)
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (!productStore.products.length) {
    void productStore.loadCatalog()
  }
  if (product.value) {
    void loadReviews(product.value)
  }
})

watch(
  product,
  (p) => {
    if (p) {
      applyPageSeo({
        title: p.name + ' | ' + p.brand + ' | SuperStep',
        description: p.description,
        ogTitle: p.name + ' | ' + p.brand,
        ogDescription: p.description,
        ogType: 'product',
        ogImage: p.images[0]?.url,
      })
    }
  },
  { immediate: true }
)

const isFavorite = computed<boolean>(() =>
  Boolean(product.value && favoritesStore.favoriteIds.includes(product.value.id))
)

const hasDiscount = computed<boolean>(() => {
  if (!product.value) return false
  return Number(product.value.originalPrice ?? 0) > Number(product.value.price ?? 0)
})

const discountRate = computed<number>(() => {
  if (!product.value || !hasDiscount.value) return 0
  if (product.value.discountRate) return Math.round(product.value.discountRate)
  const orig = Number(product.value.originalPrice)
  const curr = Number(product.value.price)
  return Math.round(((orig - curr) / orig) * 100)
})

const cartDiscountRate = computed<number>(() => Number(product.value?.cartDiscountRate ?? 0))

const cartDiscountedPrice = computed<number>(() => {
  if (!product.value || !cartDiscountRate.value) return 0
  return Math.round(product.value.price * (1 - cartDiscountRate.value / 100))
})

const showLowestPriceBadge = computed<boolean>(() =>
  Boolean(product.value?.lowestPrice10Days || hasDiscount.value)
)

const modelNumber = computed<string>(() => {
  if (!product.value) return ''
  if (product.value.sku) {
    const digits = product.value.sku.replace(/\\D/g, '')
    if (digits.length >= 4) return '40' + digits.slice(-4) + ' - 83'
    return product.value.sku
  }
  return '406329 - 83'
})

const primaryImageUrl = computed<string>(() => product.value?.images?.[0]?.url || '')
const secondaryShowcaseUrl = computed<string>(() =>
  product.value?.images?.[1]?.url || product.value?.images?.[0]?.url || ''
)

const colorSwatches = computed<ColorSwatchItem[]>(() => {
  const p = product.value
  if (!p) return []

  const pWords = p.name.toLocaleLowerCase('tr-TR').split(/\\s+/).filter((w) => w.length > 2)
  const modelKey = pWords.slice(0, 2).join(' ')
  const pool = [...relatedProducts.value, ...productStore.products]
  const siblings: Product[] = []
  const seen = new Set<string>([p.slug])

  for (const cand of pool) {
    if (!cand || seen.has(cand.slug)) continue
    if (cand.brandSlug !== p.brandSlug) continue
    const candLower = cand.name.toLocaleLowerCase('tr-TR')
    if (modelKey && candLower.includes(modelKey)) {
      seen.add(cand.slug)
      siblings.push(cand)
      if (siblings.length >= 2) break
    }
  }

  const detectedColor = detectColorFromName(p.name) || p.colors?.[0]?.name || 'Standart'
  const items: ColorSwatchItem[] = [
    {
      id: p.id,
      name: detectedColor,
      image: primaryImageUrl.value,
      slug: p.slug,
      active: selectedColorIndex.value === 0,
    },
  ]

  if (siblings.length) {
    siblings.forEach((sib, i) => {
      items.push({
        id: sib.id,
        name: detectColorFromName(sib.name) || sib.colors?.[0]?.name || 'Renk ' + (i + 2),
        image: sib.images?.[0]?.url || primaryImageUrl.value,
        slug: sib.slug,
        active: false,
      })
    })
  } else {
    const extraColors = (p.colors || []).slice(1, 3)
    const filters = ['grayscale(0.75) brightness(1.06)', 'grayscale(1) contrast(0.9) brightness(1.12)']
    extraColors.forEach((c, idx) => {
      items.push({
        id: p.id + '-c-' + idx,
        name: c.name,
        image: primaryImageUrl.value,
        active: selectedColorIndex.value === idx + 1,
        filter: filters[idx % filters.length],
      })
    })
  }

  return items
})

const activeColorName = computed<string>(() => {
  const active = colorSwatches.value.find((s) => s.active) || colorSwatches.value[0]
  return active?.name || 'Standart'
})

function detectColorFromName(name: string): string {
  const palette = [
    'Bej', 'Beyaz', 'Siyah', 'Mavi', 'Lacivert', 'Gri', 'Kırmızı',
    'Kahverengi', 'Yeşil', 'Pembe', 'Bordo', 'Haki', 'Krem', 'Gümüş', 'Mor', 'Sarı',
  ]
  const lower = name.toLocaleLowerCase('tr-TR')
  return palette.find((c) => lower.includes(c.toLocaleLowerCase('tr-TR'))) || ''
}

const displaySizes = computed<DisplaySizeItem[]>(() => {
  const rawSizes = product.value?.sizes || []
  const isNumericShoe = rawSizes.length > 0 && rawSizes.every((s) => !Number.isNaN(Number(s.size)))

  if (!isNumericShoe) {
    return rawSizes.map((s) => ({
      size: s.size,
      label: String(s.size),
      stock: s.stock,
    }))
  }

  const byKey = new Map<string, ProductSize>()
  for (const s of rawSizes) byKey.set(String(s.size), s)

  const minVal = Math.min(...rawSizes.map((s) => Number(s.size)))
  const standardRun: (number | string)[] =
    minVal <= 35
      ? [28, 29, 30, 31, 32, 33, 34, 35]
      : [36, 37, 38, 39, 40, 41, 42, '42.5', 43, 44, 45]

  const merged: DisplaySizeItem[] = []
  const added = new Set<string>()

  for (const sz of standardRun) {
    const k = String(sz)
    const found = byKey.get(k)
    merged.push({
      size: found ? found.size : sz,
      label: k.replace('.', ','),
      stock: found ? found.stock : 0,
    })
    added.add(k)
  }

  for (const s of rawSizes) {
    const k = String(s.size)
    if (!added.has(k)) {
      merged.push({
        size: s.size,
        label: k.replace('.', ','),
        stock: s.stock,
      })
    }
  }

  return merged
})

const deliveryDateRange = computed<string>(() => {
  const fmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long' })
  const start = new Date()
  start.setDate(start.getDate() + 4)
  const end = new Date()
  end.setDate(end.getDate() + 7)
  return fmt.format(start) + ' - ' + fmt.format(end)
})

const breadcrumbGender = computed<{ label: string; to: string }>(() => {
  const g = (product.value?.gender || '').toLocaleLowerCase('tr-TR')
  if (g.includes('erkek')) return { label: 'Erkek', to: '/kategori/erkek' }
  if (g.includes('çocuk') || g.includes('cocuk')) return { label: 'Çocuk', to: '/superkids' }
  return { label: 'Kadın', to: '/kategori/kadin' }
})

const displayReviews = computed<DisplayReview[]>(() => {
  const base = apiReviews.value.length ? apiReviews.value : defaultReviews
  const combined = [...localReviews.value, ...base]
  return combined.map((rev, idx) => ({ ...rev, featured: idx === 0 }))
})

const averageRating = computed<number>(() => {
  if (product.value?.rating && !localReviews.value.length) return Number(product.value.rating)
  if (!displayReviews.value.length) return 4.7
  const sum = displayReviews.value.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / displayReviews.value.length) * 10) / 10
})

const hasConsistentDescription = computed<boolean>(() => {
  const p = product.value
  if (!p || !p.description) return false
  const desc = p.description.toLocaleLowerCase('tr-TR')
  const name = p.name.toLocaleLowerCase('tr-TR')
  // Baska bir modelin aciklamasi kaldiysa (orn. Puma urununde NB 530 ABZORB metni) temiz dinamik metin kullan
  if (desc.includes('abzorb') && !name.includes('530') && !name.includes('new balance')) return false
  if (desc.length < 40) return false
  return true
})

const introParagraph = computed<string>(() => {
  const p = product.value
  if (!p) return ''
  if (hasConsistentDescription.value) return p.description
  const colorWord = activeColorName.value.toLocaleLowerCase('tr-TR')
  return (
    p.name +
    ', ' +
    p.brand +
    ' tasarım mirasını kaliteli üst yüzey işçiliğiyle birleştirerek günlük sokak stilinde ikonik bir duruş sunar. ' +
    'Zarif silüeti ve zamansız ' +
    colorWord +
    ' tonuyla öne çıkan bu özel model, gün boyunca adımlarına estetik bir dokunuş katmak isteyenler için tasarlanmıştır. ' +
    'Klasik detayları modern çizgilerle buluşturan ' +
    p.brand +
    ' tasarımı, tarzından ödün vermeden gün boyu konfor arayanların gardırop favorilerinden biri olmaya adaydır.'
  )
})

const whyParagraph = computed<string>(() => {
  const p = product.value
  if (!p) return ''
  return (
    p.name +
    ', ergonomik ve dengeli taban yapısı sayesinde adımlarına benzersiz bir hafiflik ve kontrol kazandırır. ' +
    'Özenle seçilmiş malzemesi uzun süreli kullanım sunarken ayağı kavrayan iç yapısı doğal bir adımlama hissi yaratır. ' +
    'Farklı giyim tarzlarıyla zahmetsizce uyum sağlayan silüetiyle hem günlük tempoda hem de şehir stilinde özgün tarzını yansıtmanı sağlar.'
  )
})

const advantagesList = computed<string[]>(() => {
  const p = product.value
  if (!p) return []
  return [
    'Kaliteli üst yüzey malzemesi ile uzun ömürlü ve dayanıklı bir kullanım deneyimi sunar.',
    'Dengeli ve zarif tasarımı hareket özgürlüğünü en üst seviyeye çıkarır.',
    activeColorName.value + ' tonu, gardırobundaki pek çok renk paletiyle kolayca uyum sağlayarak kombinlemeyi pratikleştirir.',
    p.brand + ' mirasını yansıtan dinamik çizgileri sokak stilini anında güçlendirir.',
    'Ayağı saran ergonomik kalıbı sayesinde gün boyu adımlarında konforlu ve estetik bir duruş sağlar.',
    'Yumuşak iç astarı ve destekleyici taban yapısı uzun süreli yürüyüşlerde rahatlık sunar.',
    'İkonik silüeti ile geçici trendlerin ötesinde zamansız bir tarz elde etmeni sağlar.',
  ]
})

const materialDetail = computed<string>(() => {
  const mat = product.value?.material || 'Tekstil / Sentetik Deri'
  return 'Astar: Tekstil %100,00 · Dış Taban: Kauçuk %100,00 · Üst: ' + mat
})

const specList = computed<{ label: string; value: string }[]>(() => {
  const p = product.value
  if (!p) return []
  return [
    { label: 'Marka', value: p.brand },
    { label: 'Ürün Tipi', value: p.category === 'Sneaker' ? 'Spor Ayakkabı' : p.category },
    { label: 'Bilek Yapısı', value: /high|bot|boot/i.test(p.name) ? 'High-Top' : 'Low-Top' },
    { label: 'Kullanım Alanı', value: 'Günlük / Sokak Stili' },
    { label: 'Cinsiyet', value: p.gender || 'Unisex' },
    { label: 'Model Kodu', value: modelNumber.value },
  ]
})

const combinationParagraph = computed<string>(() => {
  const p = product.value
  if (!p) return ''
  return (
    p.name +
    ', çok yönlü tasarımıyla farklı kombinlere kolayca uyum sağlar. Bol kesim jean pantolonlar, oversized tişörtler ve pamuklu eşofman altları ile bir araya getirerek zahmetsiz bir sokak stili oluşturabilirsin. Daha minimal ve şık bir görünüm için kumaş pantolonlar, trençkotlar veya blazer ceketlerle eşleştirerek spor-şık bir tezat yakalayabilirsin.'
  )
})

const careParagraph = computed<string>(() => {
  const p = product.value
  if (!p) return ''
  return (
    p.name +
    ' modelinin kalitesini ve ilk günkü estetik görünümünü korumak için ürünü çamaşır makinesinde yıkamaktan kaçınmalısın. Yüzeyde oluşan toz ve hafif kirleri nemli, yumuşak bir bez yardımıyla nazikçe silebilir; yoğun lekeler için yüzeye uygun bakım ürünlerini tercih edebilirsin. Temizlik sonrasında ürünü doğrudan güneş ışığına veya ısı kaynaklarına maruz bırakmadan oda sıcaklığında kurumaya bırakmalısın.'
  )
})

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

const sizeTableRows = [
  { eu: '36', uk: '3.5', us: '6', cm: '22.5' },
  { eu: '37', uk: '4', us: '6.5', cm: '23.0' },
  { eu: '38', uk: '5', us: '7.5', cm: '24.0' },
  { eu: '39', uk: '6', us: '8.5', cm: '24.5' },
  { eu: '40', uk: '6.5', us: '9', cm: '25.5' },
  { eu: '41', uk: '7.5', us: '10', cm: '26.0' },
  { eu: '42', uk: '8', us: '10.5', cm: '27.0' },
  { eu: '43', uk: '9', us: '11.5', cm: '27.5' },
  { eu: '44', uk: '9.5', us: '12', cm: '28.5' },
  { eu: '45', uk: '10.5', us: '13', cm: '29.5' },
]

function formatTL(val: number): string {
  return Math.round(val).toLocaleString('tr-TR') + ' TL'
}

function selectColorSwatch(swatch: ColorSwatchItem, idx: number): void {
  if (swatch.slug && product.value && swatch.slug !== product.value.slug) {
    void router.push('/urun/' + swatch.slug)
    return
  }
  selectedColorIndex.value = idx
}

function selectSizeItem(item: DisplaySizeItem): void {
  if (item.stock <= 0) {
    toast.info(item.label + ' numara için stok gelince haber ver kaydı oluşturuldu.')
    return
  }
  selectedSize.value = item.size
}

function addToCart(): void {
  if (!product.value) return
  if (selectedSize.value === null) {
    toast.error('Lütfen önce beden seçin.')
    return
  }
  cartStore.addItem(product.value, selectedSize.value)
  toast.success('Ürün sepete eklendi.')
}

function toggleFavorite(): void {
  if (!product.value) return
  favoritesStore.toggleFavorite(product.value)
  toast.info(isFavorite.value ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}

async function shareProduct(): Promise<void> {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(window.location.href)
    toast.success('Ürün bağlantısı kopyalandı.')
  } catch {
    toast.info('Bağlantı paylaşıma hazır.')
  }
}

function scrollToSection(id: string): void {
  if (!import.meta.client) return
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function submitQuickReview(): void {
  const txt = newReviewText.value.trim()
  if (txt.length < 5) {
    toast.error('Lütfen en az 5 karakterlik bir yorum yazın.')
    return
  }
  const author = authStore.user?.name || 'Müşteri Üye'
  localReviews.value.unshift({
    id: 'local-' + Date.now(),
    username: maskUsername(author),
    date: new Date().toLocaleDateString('tr-TR'),
    rating: newReviewRating.value,
    text: txt,
    featured: true,
  })
  newReviewText.value = ''
  newReviewRating.value = 5
  reviewFormOpen.value = false
  toast.success('Değerlendirmen eklendi.')
}
</script>

<template>
  <div class="bg-white">
    <!-- Yukleniyor -->
    <div v-if="pending" class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8">
      <div class="grid gap-8 lg:grid-cols-2">
        <ProductSkeletonCard />
        <ProductSkeletonCard />
      </div>
    </div>

    <!-- Hata / Bulunamadi -->
    <div v-else-if="error || !product" class="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
      <EmptyState
        title="Ürün bulunamadı"
        description="Aradığın ürün stokta olmayabilir veya bağlantısı değişmiş olabilir."
      >
        <template #action>
          <RouterLink to="/">Anasayfaya Dön</RouterLink>
        </template>
      </EmptyState>
    </div>

    <!-- URUN DETAY ICERIGI -->
    <template v-else>
      <!-- 1. Ust Galeri + Sag Bilgi Paneli -->
      <section class="mx-auto max-w-[1440px] px-5 pb-10 pt-4 sm:px-8">
        <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.88fr)] lg:gap-12">
          <!-- Sol Galeri -->
          <ProductGallery
            :images="product.images"
            :product-name="product.name"
            :cart-discount-rate="cartDiscountRate"
          />

          <!-- Sag Bilgi ve Aksiyon Sutunu -->
          <div class="pt-0.5">
            <!-- Breadcrumb (gercek sitedeki gibi sag ustte) -->
            <nav aria-label="Sayfa yolu" class="flex flex-wrap items-center gap-1.5 text-[11.5px] text-neutral-500">
              <RouterLink :to="breadcrumbGender.to" class="transition-colors hover:text-black">
                {{ breadcrumbGender.label }}
              </RouterLink>
              <span class="text-neutral-300">/</span>
              <RouterLink to="/kategori/ayakkabi" class="transition-colors hover:text-black">
                Ayakkabı
              </RouterLink>
              <span class="text-neutral-300">/</span>
              <RouterLink :to="'/kategori/' + product.categorySlug" class="text-neutral-700 transition-colors hover:text-black">
                {{ product.category === 'Sneaker' ? 'Spor Ayakkabı & Sneaker' : product.category }}
              </RouterLink>
            </nav>

            <!-- Marka ve Urun Adi -->
            <p class="mt-3 text-[18px] font-bold leading-tight text-neutral-950">
              {{ product.brand }}
            </p>
            <h1 class="mt-1.5 text-[15px] font-medium leading-snug text-neutral-900 sm:text-[15.5px]">
              {{ product.name }}
            </h1>

            <!-- Puan & Degerlendirme Satiri (siyah yildizlar) -->
            <div class="mt-2.5 flex items-center gap-2">
              <span class="text-[12.5px] font-semibold text-neutral-950">
                {{ averageRating.toFixed(1) }}
              </span>
              <div class="flex items-center gap-0.5" aria-hidden="true">
                <svg
                  v-for="n in 5"
                  :key="'top-star-' + n"
                  class="size-3.5"
                  viewBox="0 0 20 20"
                  :fill="n <= Math.round(averageRating) ? '#111111' : '#d4d4d4'"
                >
                  <path d="M10 1.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L10 14.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L10 1.5z" />
                </svg>
              </div>
              <button
                type="button"
                class="cursor-pointer text-[12px] text-neutral-400 transition-colors hover:text-neutral-800"
                @click="scrollToSection('urun-yorumlari')"
              >
                {{ displayReviews.length }} Değerlendirme
              </button>
            </div>

            <!-- Fiyat + Paylas / Favori Ikonlari -->
            <div class="mt-5 flex items-start justify-between gap-4">
              <div class="space-y-1.5">
                <div v-if="hasDiscount" class="flex flex-wrap items-center gap-2.5">
                  <span class="inline-flex items-center gap-1 text-[14px] font-semibold text-[#c8102e]">
                    <svg class="size-2.5 fill-current" viewBox="0 0 10 8" aria-hidden="true">
                      <path d="M5 8L0 0h10L5 8z" />
                    </svg>
                    %{{ discountRate }}
                  </span>
                  <span class="text-[15px] font-normal text-neutral-900 line-through">
                    {{ formatTL(product.originalPrice) }}
                  </span>
                  <span class="text-[17px] font-bold text-[#c8102e]">
                    {{ formatTL(product.price) }}
                  </span>
                </div>
                <div v-else class="text-[18px] font-bold text-neutral-950">
                  {{ formatTL(product.price) }}
                </div>

                <p
                  v-if="showLowestPriceBadge"
                  class="flex items-center gap-1.5 text-[12px] font-medium text-[#c8102e]"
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

                <p v-if="cartDiscountRate > 0" class="pt-0.5 text-[13.5px] font-medium text-neutral-900">
                  SEPETTE EK %{{ cartDiscountRate }} İNDİRİM :
                  <span class="font-bold text-[#c8102e]">{{ formatTL(cartDiscountedPrice) }}</span>
                </p>
              </div>

              <div class="flex shrink-0 items-center gap-3 pt-1">
                <button
                  type="button"
                  aria-label="Ürünü paylaş"
                  class="grid size-8 cursor-pointer place-items-center text-neutral-800 transition-colors hover:text-black"
                  @click="shareProduct"
                >
                  <Share2 :size="19" :stroke-width="1.5" />
                </button>
                <button
                  type="button"
                  aria-label="Favorilere ekle"
                  class="grid size-8 cursor-pointer place-items-center text-neutral-800 transition-transform hover:scale-105"
                  @click="toggleFavorite"
                >
                  <Heart
                    :size="20"
                    :stroke-width="1.5"
                    :class="isFavorite ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-900'"
                  />
                </button>
              </div>
            </div>

            <!-- RENK + MODEL NUMARASI -->
            <div class="mt-5">
              <div class="flex items-center justify-between gap-4 text-[11px]">
                <div>
                  <span class="font-bold uppercase text-neutral-950">RENK({{ colorSwatches.length }})</span>
                  <span class="mx-1.5 text-neutral-400">·</span>
                  <span class="text-neutral-600">{{ activeColorName }}</span>
                </div>
                <span class="uppercase text-neutral-500">MODEL NUMARASI : {{ modelNumber }}</span>
              </div>

              <div class="mt-2.5 flex flex-wrap gap-2">
                <button
                  v-for="(swatch, idx) in colorSwatches"
                  :key="swatch.id"
                  type="button"
                  :title="swatch.name"
                  class="size-[58px] cursor-pointer overflow-hidden border bg-[#f6f6f6] p-1 transition-colors"
                  :class="swatch.active ? 'border-neutral-950' : 'border-transparent hover:border-neutral-300'"
                  @click="selectColorSwatch(swatch, idx)"
                >
                  <img
                    :src="swatch.image"
                    :alt="swatch.name"
                    class="size-full object-contain"
                    :style="swatch.filter ? { filter: swatch.filter } : undefined"
                  />
                </button>
              </div>
            </div>

            <!-- BEDEN + Beden Tablosu -->
            <div class="mt-6">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wide text-neutral-950">BEDEN</span>
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 text-[12px] text-neutral-600 transition-colors hover:text-black"
                  @click="sizeGuideOpen = true"
                >
                  <Ruler :size="14" :stroke-width="1.6" />
                  <span>Beden Tablosu</span>
                </button>
              </div>

              <div class="mt-2.5 grid grid-cols-5 gap-2 sm:grid-cols-7">
                <button
                  v-for="item in displaySizes"
                  :key="'sz-' + item.label"
                  type="button"
                  class="relative flex h-[38px] cursor-pointer items-center justify-center rounded-[4px] border text-[12.5px] transition-colors"
                  :class="
                    item.stock <= 0
                      ? 'border-neutral-100 bg-neutral-100/80 text-neutral-400 hover:border-neutral-300'
                      : selectedSize === item.size
                        ? 'border-neutral-950 bg-white font-semibold text-neutral-950'
                        : 'border-neutral-200 bg-white text-neutral-900 hover:border-neutral-900'
                  "
                  @click="selectSizeItem(item)"
                >
                  <span>{{ item.label }}</span>
                  <Bell
                    v-if="item.stock <= 0"
                    :size="9"
                    :stroke-width="1.8"
                    class="absolute right-1 top-1 text-neutral-400"
                  />
                </button>
              </div>
            </div>

            <!-- Teslimat Bilgisi -->
            <div class="mt-6 space-y-2">
              <p class="text-[12px] leading-snug text-neutral-800">
                <span class="font-bold text-neutral-950">Standart Teslimat</span>
                <span class="mx-1.5 text-neutral-300">|</span>
                <span class="font-medium text-[#3b8c80]">{{ deliveryDateRange }}</span>
                <span> tarihleri arasında kargoya teslim</span>
              </p>

              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-1.5 text-[12px] text-neutral-800 underline underline-offset-4 transition-colors hover:text-black"
                @click="addressModalOpen = true"
              >
                <MapPin :size="14" :stroke-width="1.6" />
                <span>{{ selectedCity ? 'Teslimat Adresi: ' + selectedCity : 'Teslimat Adresi Seç' }}</span>
              </button>

              <p class="text-[10.5px] text-neutral-500">
                *Teslimat seçenekleri, seçeceğin bedene ve teslimat adresine göre değişiklik gösterebilir.
              </p>
            </div>

            <!-- Sepete Ekle Butonu (gercek sitedeki yuvarlak siyah hap) -->
            <div class="mt-5">
              <button
                type="button"
                class="flex h-[48px] w-[205px] cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
                @click="addToCart"
              >
                Sepete Ekle
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Yapisik Orta Sekme Seridi -->
      <div class="sticky top-0 z-20 border-y border-neutral-200 bg-white">
        <div class="mx-auto flex max-w-[1440px] items-center justify-center gap-10 px-5 py-3.5 text-[14px] font-medium text-neutral-900">
          <button
            type="button"
            class="cursor-pointer transition-colors hover:text-black"
            @click="scrollToSection('urun-ayrintilari')"
          >
            Ürün Özellikleri
          </button>
        </div>
      </div>

      <!-- 3. Urun Ayrintilari + Sag Vitrin Gorseli -->
      <section id="urun-ayrintilari" class="mx-auto max-w-[1360px] scroll-mt-16 px-5 py-12 sm:px-8">
        <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16">
          <div>
            <h2 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
              Ürün Ayrıntıları
            </h2>

            <h3 class="mt-5 text-[14px] font-bold text-neutral-950">
              {{ product.name }}
            </h3>
            <p class="mt-3 text-[13.5px] leading-[1.7] text-neutral-800">
              {{ introParagraph }}
            </p>

            <h3 class="mt-8 text-[14px] font-bold text-neutral-950">
              Neden {{ product.name }} Tercih Etmelisin?
            </h3>
            <p class="mt-3 text-[13.5px] leading-[1.7] text-neutral-800">
              {{ whyParagraph }}
            </p>
          </div>

          <div class="flex aspect-square w-full items-center justify-center overflow-hidden bg-[#f6f6f6] p-8">
            <img
              :src="secondaryShowcaseUrl"
              :alt="product.name"
              class="max-h-full max-w-full object-contain"
              :style="product.images.length < 2 ? { transform: 'scaleX(-1)' } : undefined"
            />
          </div>
        </div>

        <!-- Devam: Avantajlar, Ozellikler, Kombin, Bakim, Materyal -->
        <div class="mt-10 max-w-[660px] space-y-10">
          <div>
            <h3 class="text-[14px] font-bold text-neutral-950">Sana Sağlayacağı Avantajlar</h3>
            <ul class="mt-4 space-y-3.5 text-[13.5px] leading-[1.65] text-neutral-800">
              <li v-for="(adv, idx) in advantagesList" :key="'adv-' + idx" class="flex items-start gap-2.5">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#c8102e]" aria-hidden="true" />
                <span>{{ adv }}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-[14px] font-bold text-neutral-950">Ürün Özellikleri</h3>
            <ul class="mt-4 space-y-3.5 text-[13.5px] text-neutral-800">
              <li v-for="spec in specList" :key="spec.label" class="flex items-start gap-2.5">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#c8102e]" aria-hidden="true" />
                <span><strong class="font-bold text-neutral-950">{{ spec.label }}:</strong> {{ spec.value }}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-[14px] font-bold text-neutral-950">Kombin Önerileri</h3>
            <p class="mt-3 text-[13.5px] leading-[1.7] text-neutral-800">
              {{ combinationParagraph }}
            </p>
          </div>

          <div>
            <h3 class="text-[14px] font-bold text-neutral-950">Bakım Önerileri</h3>
            <p class="mt-3 text-[13.5px] leading-[1.7] text-neutral-800">
              {{ careParagraph }}
            </p>
          </div>

          <div>
            <h3 class="text-[14px] font-bold text-neutral-950">Materyal Bilgisi</h3>
            <p class="mt-3 flex items-start gap-2.5 text-[13.5px] leading-[1.7] text-neutral-800">
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#c8102e]" aria-hidden="true" />
              <span>{{ materialDetail }}</span>
            </p>
          </div>
        </div>
      </section>

      <!-- 4. Urun Yorumlari -->
      <section id="urun-yorumlari" class="mx-auto max-w-[1360px] scroll-mt-16 px-5 pb-12 pt-4 sm:px-8">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h2 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
            Ürün Yorumları
          </h2>
          <button
            type="button"
            class="cursor-pointer rounded-full border border-neutral-300 px-4 py-2 text-[12.5px] font-medium text-neutral-800 transition-colors hover:border-black hover:text-black"
            @click="reviewFormOpen = !reviewFormOpen"
          >
            {{ reviewFormOpen ? 'Vazgeç' : 'Değerlendirme Yaz' }}
          </button>
        </div>

        <div class="mt-4 flex items-center gap-2.5">
          <span class="text-[15.5px] font-semibold text-neutral-950">
            {{ averageRating.toFixed(1) }}
          </span>
          <div class="flex items-center gap-0.5" aria-hidden="true">
            <svg
              v-for="n in 5"
              :key="'avg-star-' + n"
              class="size-[18px]"
              viewBox="0 0 20 20"
              :fill="n <= Math.round(averageRating) ? '#c8102e' : '#e5e5e5'"
            >
              <path d="M10 1.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L10 14.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L10 1.5z" />
            </svg>
          </div>
          <span class="text-[13.5px] text-neutral-400">
            {{ displayReviews.length }} Değerlendirme
          </span>
        </div>

        <!-- Istege Bagli Yorum Yazma Formu -->
        <form
          v-if="reviewFormOpen"
          class="mt-6 max-w-xl rounded-xl border border-neutral-200 bg-[#fafafa] p-5"
          @submit.prevent="submitQuickReview"
        >
          <div class="flex items-center gap-2">
            <span class="text-[13px] font-semibold text-neutral-900">Puanın:</span>
            <button
              v-for="n in 5"
              :key="'pick-star-' + n"
              type="button"
              class="cursor-pointer p-0.5"
              @click="newReviewRating = n"
            >
              <svg
                class="size-5"
                viewBox="0 0 20 20"
                :fill="n <= newReviewRating ? '#c8102e' : '#d4d4d4'"
              >
                <path d="M10 1.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L10 14.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L10 1.5z" />
              </svg>
            </button>
          </div>
          <textarea
            v-model="newReviewText"
            rows="3"
            placeholder="Ürün hakkındaki deneyimini paylaş..."
            class="mt-3 w-full rounded-lg border border-neutral-300 bg-white p-3 text-[13.5px] text-neutral-900 outline-none focus:border-black"
          />
          <button
            type="submit"
            class="mt-3 h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-black"
          >
            Yorumu Gönder
          </button>
        </form>

        <!-- Yorum Listesi -->
        <div class="mt-7 divide-y divide-neutral-200 border-b border-neutral-200">
          <article
            v-for="review in displayReviews"
            :key="review.id"
            class="py-6 first:pt-2"
          >
            <span
              v-if="review.featured"
              class="mb-3 inline-block rounded-full bg-[#c8102e] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
            >
              ÖNE ÇIKAN YORUM
            </span>

            <div class="flex flex-wrap items-center gap-3">
              <div class="flex items-center gap-0.5" aria-hidden="true">
                <svg
                  v-for="n in 5"
                  :key="review.id + '-s-' + n"
                  class="size-3.5"
                  viewBox="0 0 20 20"
                  :fill="n <= review.rating ? '#c8102e' : '#d4d4d4'"
                >
                  <path d="M10 1.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L10 14.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L10 1.5z" />
                </svg>
              </div>
              <span class="text-[12.5px] text-neutral-400">{{ review.username }}</span>
              <time class="text-[12.5px] text-neutral-400">{{ review.date }}</time>
            </div>

            <p class="mt-3.5 text-[13.5px] leading-relaxed text-neutral-900">
              {{ review.text }}
            </p>
          </article>
        </div>
      </section>

      <!-- 5. Kolay Iade / Kargo & Daha Fazlasini Incele / Bize Ulas Kartlari -->
      <section class="mx-auto max-w-[1360px] px-5 pb-14 pt-4 sm:px-8">
        <div class="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr]">
          <!-- Sol Kart -->
          <div class="space-y-7 rounded-xl bg-[#f7f7f7] p-7 sm:p-9">
            <div class="flex items-start gap-5">
              <div class="flex size-[54px] shrink-0 flex-col items-center justify-center rounded-lg bg-white text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <span class="text-[14px] font-bold leading-none text-neutral-950">30</span>
                <span class="mt-1 text-[11px] leading-none text-neutral-700">Gün</span>
              </div>
              <div>
                <h3 class="text-[15px] font-bold text-neutral-950">Kolay İade</h3>
                <p class="mt-1.5 text-[13px] leading-[1.6] text-neutral-700">
                  Sitemizden almış olduğun ürünü kullanılmamış olması kaydıyla 30 gün içerisinde ücretsiz şekilde iade edebilirsin. Bu süre ürünlerinin teslim edildiği tarihten itibaren başlar.
                </p>
                <RouterLink
                  to="/sss"
                  class="mt-3 inline-block text-[13px] font-medium text-neutral-900 underline underline-offset-4 transition-colors hover:text-black"
                >
                  İade Adımlarını Takip Et
                </RouterLink>
              </div>
            </div>

            <div class="flex items-start gap-5">
              <div class="flex size-[54px] shrink-0 flex-col items-center justify-center rounded-lg bg-white text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <span class="text-[14px] font-bold leading-none text-neutral-950">2-5</span>
                <span class="mt-1 text-[11px] leading-none text-neutral-700">Gün</span>
              </div>
              <div>
                <h3 class="text-[15px] font-bold text-neutral-950">Kargo</h3>
                <p class="mt-1.5 text-[13px] leading-[1.6] text-neutral-700">
                  Siparişin 2-5 iş günü içerisinde kargoya verilecektir.
                </p>
              </div>
            </div>
          </div>

          <!-- Sag Kart -->
          <div class="flex flex-col justify-between gap-7 rounded-xl bg-[#f7f7f7] p-7 sm:p-9">
            <div>
              <h3 class="text-[15px] font-bold text-neutral-950">Daha Fazlasını İncele</h3>
              <div class="mt-4 flex flex-col items-start gap-2.5">
                <RouterLink
                  to="/kategori/kadin"
                  class="rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] text-neutral-800 transition-colors hover:border-neutral-900 hover:text-black"
                >
                  Kadın Spor Ayakkabı &amp; Sneaker
                </RouterLink>
                <RouterLink
                  to="/kategori/erkek"
                  class="rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] text-neutral-800 transition-colors hover:border-neutral-900 hover:text-black"
                >
                  Erkek Spor Ayakkabı &amp; Sneaker
                </RouterLink>
                <RouterLink
                  to="/indirim"
                  class="rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] text-neutral-800 transition-colors hover:border-neutral-900 hover:text-black"
                >
                  İndirimli Sneakerlar
                </RouterLink>
              </div>
            </div>

            <div>
              <h3 class="text-[15px] font-bold text-neutral-950">Bize Ulaş</h3>
              <div class="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href="tel:4443736"
                  class="inline-flex items-center gap-2 text-[14px] font-medium text-neutral-900 hover:text-black"
                >
                  <Phone :size="16" :stroke-width="1.8" />
                  <span>444 37 36</span>
                </a>
                <RouterLink
                  to="/iletisim"
                  class="flex h-[42px] min-w-[170px] flex-1 items-center justify-center rounded-full bg-[#1a1a1a] px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-black"
                >
                  İletişim Formu
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. 4'lu Marka Aciklama Seridi -->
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

      <!-- Beden Tablosu Modali -->
      <Teleport to="body">
        <div
          v-if="sizeGuideOpen"
          class="fixed inset-0 z-[75] grid place-items-center bg-black/50 p-4"
          @click.self="sizeGuideOpen = false"
        >
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 class="text-[16px] font-bold text-neutral-950">Beden Tablosu</h3>
              <button
                type="button"
                aria-label="Kapat"
                class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
                @click="sizeGuideOpen = false"
              >
                <X :size="18" />
              </button>
            </div>
            <table class="mt-4 w-full text-center text-[13px]">
              <thead>
                <tr class="border-b border-neutral-200 text-neutral-500">
                  <th class="py-2 font-semibold">EU</th>
                  <th class="py-2 font-semibold">UK</th>
                  <th class="py-2 font-semibold">US</th>
                  <th class="py-2 font-semibold">CM</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-100 text-neutral-900">
                <tr v-for="row in sizeTableRows" :key="row.eu">
                  <td class="py-2 font-semibold">{{ row.eu }}</td>
                  <td class="py-2">{{ row.uk }}</td>
                  <td class="py-2">{{ row.us }}</td>
                  <td class="py-2">{{ row.cm }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Teslimat Adresi Sec Modali -->
        <div
          v-if="addressModalOpen"
          class="fixed inset-0 z-[75] grid place-items-center bg-black/50 p-4"
          @click.self="addressModalOpen = false"
        >
          <div class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 class="text-[16px] font-bold text-neutral-950">Teslimat Adresi Seç</h3>
              <button
                type="button"
                aria-label="Kapat"
                class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
                @click="addressModalOpen = false"
              >
                <X :size="18" />
              </button>
            </div>
            <div class="mt-4 grid grid-cols-2 gap-2">
              <button
                v-for="city in ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Yalova', 'Denizli', 'Kocaeli']"
                :key="city"
                type="button"
                class="h-10 cursor-pointer rounded-lg border text-[13px] font-medium transition-colors"
                :class="selectedCity === city ? 'border-black bg-black text-white' : 'border-neutral-200 text-neutral-800 hover:border-black'"
                @click="selectedCity = city; addressModalOpen = false; toast.success('Teslimat ili ' + city + ' olarak seçildi.')"
              >
                {{ city }}
              </button>
            </div>
          </div>
        </div>
      </Teleport>
    </template>
  </div>
</template>
`

fs.writeFileSync(
  path.resolve('app/pages/urun/[slug].vue'),
  productDetailVue,
  'utf8'
)
console.log('TAMAM: app/pages/urun/[slug].vue gercek siteyle birebir guncellendi.')
