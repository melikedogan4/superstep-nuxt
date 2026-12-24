import fs from 'node:fs'
import path from 'node:path'

const imgDir = path.resolve('public/images/catalog')
fs.mkdirSync(imgDir, { recursive: true })

const KADIN_ITEMS = [
  { file: 'kadin-1-vans-old-skool-platform.jpg', slug: 'vans-old-skool-platform-siyah-kadin', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Old Skool Platform Siyah Kadın Sneaker', originalPrice: 3989, price: 2850, discountRate: 29, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/11/30/153412/c71c0299-b5d2-4f24-b7e0-f1e4c132749e_size640x640_cropCenter.jpg' },
  { file: 'kadin-2-vans-sk8-low.jpg', slug: 'vans-ua-sk8-low-unisex-siyah', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Ua Sk8-Low Unisex Siyah Sneaker', originalPrice: 4999, price: 2500, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 3.0, reviewCount: 4, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/11/30/297813/a6f0fffd-5575-476a-9fcd-50c5ba16afe8_size640x640_cropCenter.jpg' },
  { file: 'kadin-3-puma-speedcat-mavi.jpg', slug: 'puma-speedcat-unisex-mavi', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Speedcat Unisex Mavi Spor Ayakkabı', originalPrice: 7399, price: 3700, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 4.7, reviewCount: 3, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78277086/e0cc466d-b650-4002-9f6f-5f78cbe77717_size640x640_cropCenter.jpg' },
  { file: 'kadin-4-vans-rowley-classic.jpg', slug: 'vans-rowley-classic-unisex-siyah', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Rowley Classic Unisex Siyah Sneaker', originalPrice: 3639, price: 2600, discountRate: 29, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/12/12/22238775/b2d90748-b068-4600-8f1c-248509a2005a_size640x640_cropCenter.jpg' },
  { file: 'kadin-5-puma-speedcat-bej.jpg', slug: 'puma-speedcat-unisex-bej', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Speedcat Unisex Bej Spor Ayakkabı', originalPrice: 7399, price: 3700, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 4.7, reviewCount: 3, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78277081/8d9eb12d-5d65-4f2d-9df1-4738b109f40b_size640x640_cropCenter.jpg' },
  { file: 'kadin-6-vans-old-skool-unisex.jpg', slug: 'vans-old-skool-unisex-siyah-kadin', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Old Skool Unisex Siyah Sneaker', originalPrice: 5499, price: 2749, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 3.3, reviewCount: 3, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/11/30/153481/0bb41fc2-042e-44ef-9b23-fe0067eec068_size640x640_cropCenter.jpg' },
  { file: 'kadin-7-ugg-ultra-mini-gri.jpg', slug: 'ugg-classic-ultra-mini-kadin-gri-bot', brand: 'UGG', brandSlug: 'ugg', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Ultra Mini Kadın Gri Bot', originalPrice: 13999, price: 13999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 8, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/22/369357/3fb8b1b3-8eea-41d1-a9ee-9752dac1be74_size640x640_cropCenter.jpg' },
  { file: 'kadin-8-ugg-ultra-mini-chestnut.jpg', slug: 'ugg-classic-ultra-mini-chestnut-kadin-bot', brand: 'UGG', brandSlug: 'ugg', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Ultra Mini Chestnut Kadın Kahverengi Bot', originalPrice: 13999, price: 13999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 8, rating: 5.0, reviewCount: 1, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/22/369394/8b336517-4134-4726-9acf-92e0e3adee22_size640x640_cropCenter.jpg' },
  { file: 'kadin-9-adidas-adizero-evo.jpg', slug: 'adidas-adizero-evo-sl-woven-kadin-beyaz', brand: 'adidas', brandSlug: 'adidas', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'adidas Adizero Evo Sl Woven Kadın Beyaz Spor Ayakkabı', originalPrice: 10199, price: 5099, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/06/78344419/80d6d619-f80f-4a04-99ee-d4f862f51260_size640x640_cropCenter.jpg' },
  { file: 'kadin-10-adidas-adistar-control.jpg', slug: 'adidas-adistar-control-5-unisex-beyaz', brand: 'adidas', brandSlug: 'adidas', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'adidas Adistar Control 5 Unisex Beyaz Koşu Ayakkabısı', originalPrice: 7499, price: 3749, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 4.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/10/78301535/388e9ebb-1e54-43cb-9100-41bcec484a46_size640x640_cropCenter.jpg' },
  { file: 'kadin-11-ugg-micro-koyu.jpg', slug: 'ugg-classic-micro-kadin-kahverengi-bot', brand: 'UGG', brandSlug: 'ugg', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Micro Kadın Kahverengi Bot', originalPrice: 11999, price: 11999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 5, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/11/14/76260604/faeb1917-9888-44c0-8bd4-27eeed2d2da0_size640x640_cropCenter.jpg' },
  { file: 'kadin-12-ugg-micro-acik.jpg', slug: 'ugg-classic-micro-kadin-acik-kahverengi-bot', brand: 'UGG', brandSlug: 'ugg', category: 'Bot', categorySlug: 'bot', name: 'Ugg Classic Micro Kadın Kahverengi Bot', originalPrice: 11999, price: 11999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 5, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/25/78351907/b079db7d-d43d-4ecc-b60e-4d3eeeeb7439_size640x640_cropCenter.jpg' },
  { file: 'kadin-13-vans-old-skool-kadin.jpg', slug: 'vans-old-skool-kadin-siyah-sneaker', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Old Skool Kadın Siyah Sneaker', originalPrice: 5999, price: 2999, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/04/78341687/da7934f0-16b9-4798-b84f-e7e748bce6ee_size640x640_cropCenter.jpg' },
  { file: 'kadin-14-adidas-tokyo-siyah.jpg', slug: 'adidas-tokyo-kadin-siyah-spor-ayakkabi', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Tokyo Kadın Siyah Spor Ayakkabı', originalPrice: 6799, price: 3399, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75010139/b901373a-ecc7-4ad3-93f2-12520699f232_size640x640_cropCenter.jpg' },
  { file: 'kadin-15-puma-ca-pro-beyaz.jpg', slug: 'puma-ca-pro-classic-2-unisex-beyaz', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Ca Pro Classic II Unisex Beyaz Spor Ayakkabı', originalPrice: 5599, price: 3500, discountRate: 37, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 7, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/75072885/338f723d-5cfb-4883-bef3-67e60df8d766_size640x640_cropCenter.jpg' },
  { file: 'kadin-16-puma-ca-pro-gri.jpg', slug: 'puma-ca-pro-classic-2-unisex-beyaz-gri', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Ca Pro Classic II Unisex Beyaz Spor Ayakkabı', originalPrice: 6999, price: 3499, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 7, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/15/49403243/66446379-dcda-4346-b547-e8c341ce5592_size640x640_cropCenter.jpg' },
  { file: 'kadin-17-vans-mte-old-skool.jpg', slug: 'vans-mte-old-skool-unisex-siyah', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Mte Old Skool Unisex Siyah Spor Ayakkabı', originalPrice: 6999, price: 3499, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/24/75466267/5cf7c93a-d57c-4ed4-82c2-3d9094efb86d_size640x640_cropCenter.jpg' },
  { file: 'kadin-18-puma-palermo-gri.jpg', slug: 'puma-palermo-moda-tongue-unisex-gri', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Palermo Moda Tongue Unisex Gri Spor Ayakkabı', originalPrice: 4799, price: 2999, discountRate: 38, cartDiscountRate: 20, lowestPrice10Days: true, colorCount: 4, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/17/49403166/7fe0c9f1-e24c-4bc8-bfb2-a9ab3b239e17_size640x640_cropCenter.jpg' },
  { file: 'kadin-19-adidas-sl-72-bordo.jpg', slug: 'adidas-sl-72-og-kadin-bordo', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas SL 72 OG Kadın Bordo Spor Ayakkabı', originalPrice: 6799, price: 3399, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 3.3, reviewCount: 3, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/01/21589368/e1a649b5-2529-48de-b23f-2cbd07a4daa1_size640x640_cropCenter.jpg' },
  { file: 'kadin-20-vans-knu-stack.jpg', slug: 'vans-knu-stack-unisex-siyah', brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', name: 'Vans Knu Stack Unisex Siyah Sneaker', originalPrice: 6699, price: 3350, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/11/77323080/93e51317-846e-4355-9b29-522826eae5bf_size640x640_cropCenter.jpg' },
  { file: 'kadin-21-tnf-nuptse-murdum.jpg', slug: 'tnf-kadin-1996-retro-nuptse-murdum-mont', brand: 'The North Face', brandSlug: 'the-north-face', category: 'Mont', categorySlug: 'mont', name: 'The North Face Kadın 1996 Retro Nuptse Mürdüm/Siyah Mont', originalPrice: 22999, price: 22999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/25/75691627/a9118e2e-4c5e-404e-ba9b-717316966b67_size640x640_cropCenter.jpg' },
]

for (const item of KADIN_ITEMS) {
  const res = await fetch(item.url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/kadin/',
    },
  })
  if (!res.ok) throw new Error(`${item.file}: HTTP ${res.status}`)
  fs.writeFileSync(path.join(imgDir, item.file), Buffer.from(await res.arrayBuffer()))
}
console.log('21 gercek Kadin urun gorseli indirildi.')

// 1) products.json -> 21 gercek Kadin urununu en basa ekle (mevcut diger urunlere dokunma)
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.gender === 'Kadın') || list[0]

const palette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Bej', hex: '#d6c7b2' },
  { name: 'Gri', hex: '#6b7280' },
  { name: 'Kahverengi', hex: '#78350f' },
  { name: 'Mavi', hex: '#1e3a8a' },
  { name: 'Bordo', hex: '#7f1d1d' },
  { name: 'Krem', hex: '#e7e5e4' },
]

function buildColors(count) {
  const slice = palette.slice(0, Math.max(1, count))
  if (Array.isArray(tpl.colors) && tpl.colors[0] && typeof tpl.colors[0] === 'object') {
    return slice.map((c) => ({
      ...tpl.colors[0],
      name: c.name,
      ...('hex' in tpl.colors[0] ? { hex: c.hex } : {}),
      ...('code' in tpl.colors[0] ? { code: c.hex } : {}),
    }))
  }
  return slice.map((c) => c.name)
}

function buildImages(url, alt) {
  if (Array.isArray(tpl.images) && tpl.images[0] && typeof tpl.images[0] === 'object') {
    return [{ ...tpl.images[0], url, alt }]
  }
  return [{ url, alt }]
}

const newSlugs = new Set(KADIN_ITEMS.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const added = KADIN_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `kadin-real-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: item.brand,
  ...('brandSlug' in tpl ? { brandSlug: item.brandSlug } : {}),
  gender: 'Kadın',
  ...('category' in tpl ? { category: item.category } : {}),
  ...('categorySlug' in tpl ? { categorySlug: item.categorySlug } : {}),
  price: item.price,
  originalPrice: item.originalPrice,
  discountRate: item.discountRate,
  cartDiscountRate: item.cartDiscountRate,
  lowestPrice10Days: item.lowestPrice10Days,
  isBestseller: item.isBestseller,
  isFeatured: true,
  isNew: false,
  rating: item.rating,
  reviewCount: item.reviewCount,
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updated = [...added, ...kept]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log('products.json guncellendi (21 Kadin urunu en basa alindi).')

// 2) app/components/molecules/CatalogProductCard.vue -> Gercek SuperStep liste karti
const catalogCardVue = `<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Plus } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Product } from '~/types'

type ExtendedProduct = Product & {
  isBestseller?: boolean
  cartDiscountRate?: number
}

const props = withDefaults(defineProps<{
  product: Product
  favorite?: boolean
}>(), {
  favorite: false,
})

const emit = defineEmits<{
  'toggle-favorite': [product: Product]
  'add-to-cart': [product: Product]
}>()

const ext = computed<ExtendedProduct>(() => props.product as ExtendedProduct)
const numFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 })
const formatPrice = (value: number): string => \`\${numFormat.format(value)} TL\`

const cartDiscountRate = computed<number>(() => {
  if (typeof ext.value.cartDiscountRate === 'number') return ext.value.cartDiscountRate
  return 0
})

const cartDiscountPrice = computed<number>(() =>
  Math.floor(props.product.price * (1 - cartDiscountRate.value / 100))
)

const filledStars = computed<number>(() => Math.round(props.product.rating || 0))
</script>

<template>
  <article class="group min-w-0 text-left">
    <div class="relative aspect-square overflow-hidden bg-[#f5f5f5]">
      <RouterLink :to="\`/urun/\${product.slug}\`" class="block size-full">
        <img
          :src="product.images[0]?.url"
          :alt="\`\${product.brand} \${product.name}\`"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </RouterLink>

      <span
        v-if="ext.isBestseller"
        class="absolute left-2.5 top-2.5 bg-[#d71920] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
      >
        BESTSELLER
      </span>

      <button
        type="button"
        class="absolute right-2.5 top-2.5 grid size-8 cursor-pointer place-items-center text-neutral-900 transition-transform hover:scale-110"
        :aria-label="favorite ? 'Favoriden çıkar' : 'Favoriye ekle'"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', product)"
      >
        <Heart :size="19" :stroke-width="1.6" :fill="favorite ? 'currentColor' : 'none'" />
      </button>

      <span
        v-if="product.colors.length > 1"
        class="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 shadow-xs"
      >
        <span class="size-3 rounded-full bg-gradient-to-tr from-rose-500 via-amber-400 to-sky-500" />
        {{ product.colors.length }}
      </span>

      <button
        type="button"
        class="absolute bottom-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-700"
        :aria-label="\`\${product.name} sepete ekle\`"
        @click="emit('add-to-cart', product)"
      >
        <Plus :size="17" />
      </button>
    </div>

    <div class="pt-3">
      <p class="text-xs font-bold text-neutral-950">{{ product.brand }}</p>
      <RouterLink
        :to="\`/urun/\${product.slug}\`"
        class="mt-0.5 line-clamp-2 text-xs leading-4 text-neutral-600 hover:text-black"
      >
        {{ product.name }}
      </RouterLink>

      <div v-if="product.rating > 0 && product.reviewCount > 0" class="mt-1 flex items-center gap-1 text-[11px]">
        <span class="font-medium text-neutral-700">{{ product.rating.toFixed(1) }}</span>
        <span class="flex items-center text-[11px] leading-none tracking-tighter" aria-hidden="true">
          <span
            v-for="star in 5"
            :key="star"
            :class="star <= filledStars ? 'text-[#d71920]' : 'text-neutral-300'"
          >★</span>
        </span>
        <span class="text-neutral-500">({{ product.reviewCount }})</span>
      </div>

      <div class="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span v-if="product.discountRate" class="text-[11px] font-bold text-rose-600">
          ▾ %{{ product.discountRate }}
        </span>
        <span v-if="product.originalPrice > product.price" class="text-xs text-neutral-400 line-through">
          {{ formatPrice(product.originalPrice) }}
        </span>
        <span
          class="text-sm font-bold"
          :class="product.discountRate && !cartDiscountRate ? 'text-rose-600' : 'text-neutral-950'"
        >
          {{ formatPrice(product.price) }}
        </span>
      </div>

      <p
        v-if="product.lowestPrice10Days"
        class="mt-1 flex items-center gap-1 text-[10px] font-medium leading-4 text-rose-600"
      >
        <svg
          class="size-3 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M2 5l4 4 3-3 5 5" />
          <path d="M10.5 11H14V7.5" />
        </svg>
        <span>Son 10 Günün En Düşük Fiyatı</span>
      </p>

      <p v-if="cartDiscountRate > 0" class="mt-1 text-[11px] font-semibold leading-4 text-neutral-900">
        SEPETTE EK %{{ cartDiscountRate }} İNDİRİM :
        <span class="font-bold text-rose-600">{{ formatPrice(cartDiscountPrice) }}</span>
      </p>
    </div>
  </article>
</template>
`
fs.writeFileSync(path.resolve('app/components/molecules/CatalogProductCard.vue'), catalogCardVue, 'utf8')

// 3) app/components/organisms/FilterSidebar.vue -> drawerOnly modu ekle (diger sayfalar bozulmaz)
const filterSidebarVue = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { useProductStore } from '../../stores/productsStore'
import type { FilterKey, PriceRange } from '../../stores/filterStore'
import type { ProductColor } from '~/types'
import FilterAccordion from '../molecules/FilterAccordion.vue'

interface FilterSidebarState {
  genders: string[]
  categories: string[]
  brands: string[]
  sizes: Array<string | number>
  colors: string[]
  priceRange: PriceRange
}

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    drawerOnly?: boolean
    state: FilterSidebarState
  }>(),
  { modelValue: false, drawerOnly: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  clear: []
  change: [key: FilterKey, values: Array<string | number>]
}>()

const productStore = useProductStore()

const brands = computed<string[]>(() =>
  [...new Set(productStore.products.map((product) => product.brand))].sort((a, b) =>
    a.localeCompare(b, 'tr')
  )
)

const categories = computed<string[]>(() =>
  [...new Set(productStore.products.map((product) => product.category))].sort((a, b) =>
    a.localeCompare(b, 'tr')
  )
)

const sizes = computed<Array<string | number>>(() =>
  [...new Set(productStore.products.flatMap((product) => product.sizes.map((entry) => entry.size)))].sort(
    (a, b) => String(a).localeCompare(String(b), 'tr', { numeric: true })
  )
)

const colors = computed<ProductColor[]>(() => [
  ...new Map(
    productStore.products.flatMap((product) => product.colors).map((color) => [color.name, color])
  ).values(),
])

const mobileOpen = ref(false)
const drawerVisible = computed<boolean>({
  get: () => (props.drawerOnly ? props.modelValue : mobileOpen.value),
  set: (value: boolean) => {
    if (props.drawerOnly) emit('update:modelValue', value)
    else mobileOpen.value = value
  },
})

function toggle(key: FilterKey, value: string | number): void {
  const selected = props.state[key] as Array<string | number>
  const exists = selected.some((item) => String(item) === String(value))
  const next = exists
    ? selected.filter((item) => String(item) !== String(value))
    : [...selected, value]
  emit('change', key, next)
}

function clear(): void {
  emit('clear')
}
</script>

<template>
  <button
    v-if="!drawerOnly"
    type="button"
    class="mb-4 inline-flex min-h-10 items-center gap-2 border border-black px-4 text-xs font-bold uppercase lg:hidden"
    @click="mobileOpen = true"
  >
    Filtrele
  </button>
  <aside v-if="!drawerOnly" class="hidden w-full shrink-0 lg:block lg:w-60" aria-label="Ürün filtreleri">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-sm font-black uppercase">Filtreler</h2>
      <button type="button" class="text-xs underline" @click="clear">Filtreleri Temizle</button>
    </div>
    <FilterAccordion title="Cinsiyet" :initially-open="true"><label v-for="value in ['Kadın', 'Erkek', 'Çocuk', 'Unisex']" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.genders.includes(value)" @change="toggle('genders', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Kategori"><label v-for="value in categories" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.categories.includes(value)" @change="toggle('categories', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Marka"><label v-for="value in brands" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.brands.includes(value)" @change="toggle('brands', value)" />{{ value }}</label></FilterAccordion>
    <FilterAccordion title="Numara"><div class="grid grid-cols-4 gap-2"><button v-for="value in sizes" :key="String(value)" type="button" class="min-h-9 border text-xs" :class="state.sizes.some((s) => String(s) === String(value)) ? 'border-black bg-black text-white' : 'border-neutral-300'" @click="toggle('sizes', value)">{{ value }}</button></div></FilterAccordion>
    <FilterAccordion title="Renk"><label v-for="value in colors" :key="value.name" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.colors.includes(value.name)" @change="toggle('colors', value.name)" /><span class="size-4 rounded-full border border-neutral-300" :style="{ backgroundColor: value.hex }"></span>{{ value.name }}</label></FilterAccordion>
    <FilterAccordion title="Fiyat Aralığı"><div class="flex items-center gap-2"><input v-model.number="state.priceRange.min" type="number" min="0" aria-label="En düşük fiyat" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /><span>-</span><input v-model.number="state.priceRange.max" type="number" min="0" aria-label="En yüksek fiyat" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /></div></FilterAccordion>
  </aside>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="drawerVisible"
        class="fixed inset-0 z-[80] bg-black/45"
        :class="drawerOnly ? '' : 'lg:hidden'"
        @click.self="drawerVisible = false"
      >
        <aside class="h-full w-[min(88vw,380px)] overflow-y-auto bg-white p-6 shadow-2xl" role="dialog" aria-modal="true" aria-label="Ürün filtreleri">
          <div class="mb-5 flex items-center justify-between border-b border-neutral-200 pb-3">
            <h2 class="text-sm font-black uppercase tracking-wide">Filtrele</h2>
            <button type="button" class="grid size-9 cursor-pointer place-items-center hover:bg-neutral-100" aria-label="Filtreleri kapat" @click="drawerVisible = false"><X :size="20" /></button>
          </div>
          <FilterAccordion title="Cinsiyet" :initially-open="true"><label v-for="value in ['Kadın', 'Erkek', 'Çocuk', 'Unisex']" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.genders.includes(value)" @change="toggle('genders', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Kategori"><label v-for="value in categories" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.categories.includes(value)" @change="toggle('categories', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Marka"><label v-for="value in brands" :key="value" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.brands.includes(value)" @change="toggle('brands', value)" />{{ value }}</label></FilterAccordion>
          <FilterAccordion title="Numara"><div class="grid grid-cols-5 gap-2"><button v-for="value in sizes" :key="String(value)" type="button" class="min-h-9 border text-xs" :class="state.sizes.some((s) => String(s) === String(value)) ? 'border-black bg-black text-white' : 'border-neutral-300'" @click="toggle('sizes', value)">{{ value }}</button></div></FilterAccordion>
          <FilterAccordion title="Renk"><label v-for="value in colors" :key="value.name" class="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" :checked="state.colors.includes(value.name)" @change="toggle('colors', value.name)" /><span class="size-4 rounded-full border border-neutral-300" :style="{ backgroundColor: value.hex }"></span>{{ value.name }}</label></FilterAccordion>
          <FilterAccordion title="Fiyat Aralığı"><div class="flex items-center gap-2"><input v-model.number="state.priceRange.min" type="number" min="0" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /><span>-</span><input v-model.number="state.priceRange.max" type="number" min="0" class="w-full min-w-0 border border-neutral-300 px-2 py-2 text-sm" /></div></FilterAccordion>
          <button type="button" class="mt-6 w-full cursor-pointer bg-black py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-neutral-800" @click="drawerVisible = false">Ürünleri Göster</button>
          <button type="button" class="mt-3 w-full cursor-pointer py-2.5 text-xs font-bold uppercase underline" @click="clear">Filtreleri Temizle</button>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: opacity 180ms ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; }
</style>
`
fs.writeFileSync(path.resolve('app/components/organisms/FilterSidebar.vue'), filterSidebarVue, 'utf8')

// 4) app/pages/kategori/[slug].vue -> Ust Filtrele/Sirala bar + hap filtreler + 4 sutunlu gercek kartlar
const categoryPageVue = `<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
import type { Category, Gender, Product, SortOption } from '~/types'
import type { CategoryDetailData } from '../../composables/useCatalogApi'
import { useCatalogApi } from '../../composables/useCatalogApi'
import { applyPageSeo } from '../../composables/useSeo'
import { useProductListing } from '../../composables/useProductListing'
import { useProductStore } from '../../stores/productsStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useUiStore } from '../../stores/uiStore'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import FilterSidebar from '../../components/organisms/FilterSidebar.vue'
import CatalogProductCard from '../../components/molecules/CatalogProductCard.vue'
import PaginationBar from '../../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../../components/molecules/ProductSkeletonCard.vue'

interface QuickPill {
  label: string
  type: 'brand' | 'category'
  targets: string[]
}

const route = useRoute()
const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()

function extractSlug(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0] ?? ''
  return typeof param === 'string' ? param : ''
}

const slug = ref<string>(extractSlug(route.params.slug))
const filterOpen = ref<boolean>(false)
const seoExpanded = ref<boolean>(false)

watch(
  () => [route.path, route.params.slug] as const,
  ([path, nextSlug]): void => {
    if (!path.startsWith('/kategori/')) return
    const value = extractSlug(nextSlug)
    if (value && value !== slug.value) slug.value = value
  }
)

const genderBySlug: Partial<Record<string, Gender>> = { kadin: 'Kadın', erkek: 'Erkek' }

const { data, pending, error } = await useAsyncData<CategoryDetailData>(
  \`category-\${slug.value}\`,
  async (): Promise<CategoryDetailData> => {
    const gender = genderBySlug[slug.value]
    if (gender) {
      const [response] = await Promise.all([
        api.getProducts({ gender, limit: 100 }),
        productStore.loadProducts(),
      ])
      const name = gender === 'Kadın' ? 'Kadın' : 'Erkek'
      return {
        category: {
          id: slug.value,
          name,
          slug: slug.value,
          image: '',
          description: \`Günlük stilini tamamlayacak \${name.toLowerCase()} sneaker ve spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep'te keşfet. Nike, adidas, Puma, New Balance, Converse ve daha birçok markanın farklı tarzlara hitap eden seçenekleriyle kendi görünümünü oluştur.\`,
        },
        products: response.data,
      }
    }

    const [detail] = await Promise.all([api.getCategoryBySlug(slug.value), productStore.loadProducts()])
    return detail
  },
  { watch: [slug] }
)

const category = computed<Category | null>((): Category | null => data.value?.category ?? null)
const activeCategoryFilterCount = ref<number>(0)
const products = computed<Product[]>((): Product[] => {
  if (!genderBySlug[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length) {
    return productStore.products
  }
  return data.value?.products ?? []
})

const {
  filters,
  sortBy,
  currentPage,
  filteredProducts,
  visibleProducts,
  totalPages,
  changeFilter,
  clearFilters,
  setPage,
} = useProductListing(products)

watch(
  (): number => filters.categories.length,
  (count: number): void => {
    activeCategoryFilterCount.value = count
  },
  { immediate: true }
)

watch(slug, (): void => {
  clearFilters()
  seoExpanded.value = false
})

const quickPills = computed<QuickPill[]>(() => [
  { label: 'adidas', type: 'brand', targets: ['adidas', 'Adidas'] },
  { label: 'UGG', type: 'brand', targets: ['UGG', 'Ugg'] },
  { label: 'Ceket & Mont', type: 'category', targets: ['Mont', 'Ceket', 'Dış Giyim'] },
  { label: 'Sweatshirt & Hoodie', type: 'category', targets: ['Sweatshirt', 'Giyim'] },
])

function isPillActive(pill: QuickPill): boolean {
  const list = pill.type === 'brand' ? filters.brands : filters.categories
  return list.some((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
}

function toggleQuickPill(pill: QuickPill): void {
  const key = pill.type === 'brand' ? 'brands' : 'categories'
  const current = [...filters[key]]
  if (isPillActive(pill)) {
    const next = current.filter((val) => !pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
    changeFilter(key, next)
    return
  }
  const available = [
    ...new Set(products.value.map((p) => (pill.type === 'brand' ? p.brand : p.category))),
  ]
  const matches = available.filter((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
  const toAdd = matches.length ? matches : [pill.targets[0]!]
  changeFilter(key, [...new Set([...current, ...toAdd])])
}

const activeFilterTotal = computed<number>(
  () =>
    filters.genders.length +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length
)

if (category.value) {
  applyPageSeo({
    title: \`\${category.value.name} | SuperStep\`,
    description: category.value.description || \`\${category.value.name} modellerini SuperStep'te keşfet.\`,
    ogTitle: \`\${category.value.name} | SuperStep\`,
    ogDescription: category.value.description || \`\${category.value.name} modellerini keşfet.\`,
    ogImage: category.value.image,
  })
} else {
  applyPageSeo({ title: 'Kategori | SuperStep', description: 'SuperStep kategorilerindeki ürünleri keşfet.' })
}

function changeSort(event: Event): void {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  sortBy.value = target.value as SortOption
  currentPage.value = 1
}

function openQuickView(product: Product): void {
  uiStore.openQuickView(product)
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-8">
      <div v-if="pending" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>

      <BaseAlert v-else-if="error" type="error" title="Kategori yüklenemedi">
        {{ error.message || 'Ürünler şu anda yüklenemiyor.' }}
      </BaseAlert>

      <EmptyState
        v-else-if="!category"
        title="Kategori bulunamadı"
        description="Bu kategoriye ait ürünler mevcut değil."
      />

      <template v-else>
        <!-- Breadcrumb -->
        <nav class="text-xs text-neutral-500" aria-label="Sayfa yolu">
          <span>{{ category.name }}</span>
        </nav>

        <!-- Baslik -->
        <h1 class="mt-3 text-lg font-extrabold uppercase tracking-tight text-neutral-950 sm:text-[20px]">
          {{ category.name }} ({{ filteredProducts.length }})
        </h1>

        <!-- Filtrele & Sirala Ust Cubugu -->
        <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-950 transition-colors hover:text-rose-600"
            @click="filterOpen = true"
          >
            <SlidersHorizontal :size="16" :stroke-width="1.8" />
            <span>Filtrele</span>
            <span
              v-if="activeFilterTotal"
              class="grid min-w-5 place-items-center rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
            >
              {{ activeFilterTotal }}
            </span>
          </button>

          <label class="relative inline-flex items-center gap-1.5 text-sm text-neutral-500">
            <ArrowUpDown :size="15" :stroke-width="1.6" />
            <span>Sırala:</span>
            <span class="relative inline-flex items-center">
              <select
                :value="sortBy"
                class="cursor-pointer appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-950 focus:outline-none"
                @change="changeSort"
              >
                <option value="featured">Önerilenler</option>
                <option value="newest">En Yeniler</option>
                <option value="price-asc">Fiyat Artan</option>
                <option value="price-desc">Fiyat Azalan</option>
                <option value="discount-desc">İndirim Oranı</option>
                <option value="rating-desc">En Beğenilen</option>
              </select>
              <ChevronDown :size="15" class="pointer-events-none absolute right-0 text-neutral-700" />
            </span>
          </label>
        </div>

        <!-- Hizli Filtre Hap Butonlari -->
        <div class="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            v-for="pill in quickPills"
            :key="pill.label"
            type="button"
            class="cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors"
            :class="
              isPillActive(pill)
                ? 'border-black bg-black text-white'
                : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
            "
            @click="toggleQuickPill(pill)"
          >
            {{ pill.label }}
          </button>

          <button
            v-if="activeFilterTotal"
            type="button"
            class="ml-1 cursor-pointer text-xs font-semibold text-neutral-500 underline underline-offset-4 hover:text-black"
            @click="clearFilters"
          >
            Filtreleri Temizle
          </button>
        </div>

        <!-- Soldan Acilan Filtre Cekmecesi -->
        <FilterSidebar
          v-model="filterOpen"
          drawer-only
          :state="filters"
          @change="changeFilter"
          @clear="clearFilters"
        />

        <!-- 4 Sutunlu Tam Genislik Urun Listesi -->
        <section v-if="filteredProducts.length" class="mt-6">
          <div class="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            <CatalogProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              :favorite="favoritesStore.favoriteIds.includes(product.id)"
              @toggle-favorite="favoritesStore.toggleFavorite"
              @add-to-cart="openQuickView"
            />
          </div>

          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <PaginationBar
              :current-page="currentPage"
              :total-pages="totalPages"
              @update:current-page="setPage"
            />
          </div>
        </section>

        <div v-else class="mt-10">
          <EmptyState title="Ürün bulunamadı" description="Filtreleri değiştirerek tekrar deneyebilirsin." />
        </div>

        <!-- Alt SEO Metin Alani -->
        <section class="mt-14 border-t border-neutral-100 pt-8 text-xs leading-6 text-neutral-600">
          <h2 class="text-sm font-bold text-neutral-950">
            {{ category.name }} Ayakkabı, Giyim ve Aksesuar Modelleri
          </h2>
          <p class="mt-2 max-w-5xl">
            {{ category.description }}
          </p>
          <p v-if="seoExpanded" class="mt-2 max-w-5xl">
            Sezonun en trend sneaker modelleri, outdoor ve günlük botlar, sweatshirt ve mont seçenekleri hızlı teslimat ve kolay iade avantajıyla seni bekliyor.
          </p>
          <button
            type="button"
            class="mt-3 cursor-pointer text-xs font-semibold text-neutral-900 underline underline-offset-4"
            @click="seoExpanded = !seoExpanded"
          >
            {{ seoExpanded ? 'Daha Az Gör' : 'Devamını Gör' }}
          </button>
        </section>
      </template>
    </div>

    <!-- Alt Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink to="/" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          <p class="mt-3 max-w-[300px] text-[13px] leading-[1.5] text-neutral-800">Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!</p>
        </RouterLink>
        <RouterLink to="/superkids" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-9 w-auto object-contain" /></span>
          <p class="mt-3 max-w-[285px] text-[13px] leading-[1.5] text-neutral-800">Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!</p>
        </RouterLink>
        <RouterLink to="/house-of-superstep" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-baseline gap-1.5"><span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span><span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span></span>
          <p class="mt-3 max-w-[295px] text-[13px] leading-[1.5] text-neutral-800">Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!</p>
        </RouterLink>
        <RouterLink to="/heartbeat" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z" fill="#b8c3e8" />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-3 max-w-[260px] text-[13px] leading-[1.5] text-neutral-800">Performansın kalbi burada atıyor!</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/kategori/[slug].vue'), categoryPageVue, 'utf8')

// 5) app/components/organisms/AppHeader.vue -> Yalnizca SuperStep kanalina hover Mega Menu ekle
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
const headerVue = `<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-vue-next'
import SearchBar from '../molecules/SearchBar.vue'
import { useProductStore } from '../../stores/productsStore'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface HeaderLink {
  label: string
  to: string
  sale?: boolean
}

interface MegaLink {
  label: string
  to: string
  underline?: boolean
}

interface MegaColumn {
  title: string
  links: MegaLink[]
}

interface MegaMenuData {
  columns: MegaColumn[]
  promoImage: string
  promoLabel: string
  promoTo: string
  pills: MegaLink[]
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
const activeMegaKey = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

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
    { label: 'İndirim', to: '/kampanyalar', sale: true },
    { label: 'Trend Modeller', to: '/arama?q=yeni' },
  ]
})

const defaultPills: MegaLink[] = [
  { label: 'adidas Samba', to: '/arama?q=samba' },
  { label: 'Vans Old Skool', to: '/arama?q=old+skool' },
  { label: 'New Balance 530', to: '/arama?q=530' },
  { label: 'UGG Tazz', to: '/arama?q=ugg' },
]

const megaMenus: Record<string, MegaMenuData> = {
  Kadın: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/sneaker' },
          { label: 'Bot & Çizme', to: '/kategori/bot' },
          { label: 'Outdoor Ayakkabı', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yürüyüş Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Sandalet & Terlik', to: '/arama?q=terlik' },
          { label: 'Tümünü Gör', to: '/kategori/kadin', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Polar', to: '/kategori/giyim' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Triko & Kazak', to: '/kategori/giyim' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Bra & Sporcu Sütyeni', to: '/kategori/giyim' },
          { label: 'Tayt', to: '/kategori/giyim' },
          { label: 'Elbise & Etek', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Bere', to: '/kategori/canta' },
          { label: 'Şapka', to: '/kategori/canta' },
          { label: 'Valiz', to: '/kategori/canta' },
          { label: 'Çanta & Cüzdan', to: '/kategori/canta' },
          { label: 'Spor Aksesuarları', to: '/kategori/canta' },
          { label: 'Figür', to: '/kategori/canta' },
          { label: 'Basketbol Topu', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Tüm Markalar', to: '/marka/nike', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TREND MODELLER',
    promoTo: '/arama?q=yeni',
    pills: defaultPills,
  },
  Erkek: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/sneaker' },
          { label: 'Bot & Çizme', to: '/kategori/bot' },
          { label: 'Koşu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Outdoor Ayakkabı', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Sandalet & Terlik', to: '/arama?q=terlik' },
          { label: 'Tümünü Gör', to: '/kategori/erkek', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Şort', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Çanta & Sırt Çantası', to: '/kategori/canta' },
          { label: 'Şapka & Bere', to: '/kategori/canta' },
          { label: 'Çorap', to: '/kategori/canta' },
          { label: 'Spor Aksesuarları', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'Nike', to: '/marka/nike' },
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Salomon', to: '/marka/salomon' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Tüm Markalar', to: '/marka/nike', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TREND MODELLER',
    promoTo: '/kategori/erkek',
    pills: defaultPills,
  },
  Çocuk: {
    columns: [
      {
        title: 'Çocuk Ayakkabı',
        links: [
          { label: 'Çocuk Sneaker', to: '/superkids' },
          { label: 'Çocuk Bot', to: '/superkids' },
          { label: 'Yağmur Çizmesi (Igor)', to: '/superkids' },
          { label: 'Bebek Ayakkabıları', to: '/superkids' },
          { label: 'Tümünü Gör', to: '/superkids', underline: true },
        ],
      },
      {
        title: 'Çocuk Giyim',
        links: [
          { label: 'Mont', to: '/kategori/mont' },
          { label: 'Sweatshirt', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'T-Shirt', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/superkids', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Okul & Sırt Çantası', to: '/kategori/canta' },
          { label: 'Şapka & Bere', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Favori Markalar',
        links: [
          { label: 'UGG', to: '/marka/ugg' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'SuperKids Sayfası', to: '/superkids', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/brand-converse-card.jpg',
    promoLabel: 'SUPERKIDS KEŞFET',
    promoTo: '/superkids',
    pills: [
      { label: 'UGG Çocuk', to: '/superkids' },
      { label: 'Igor Çizme', to: '/superkids' },
      { label: 'Converse Çocuk', to: '/superkids' },
      { label: 'Puma Çocuk', to: '/superkids' },
    ],
  },
  Giyim: {
    columns: [
      {
        title: 'Üst Giyim',
        links: [
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Triko & Kazak', to: '/kategori/giyim' },
          { label: 'Polar', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Dış Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Tümünü Gör', to: '/kategori/mont', underline: true },
        ],
      },
      {
        title: 'Alt Giyim',
        links: [
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Tayt', to: '/kategori/giyim' },
          { label: 'Şort', to: '/kategori/giyim' },
          { label: 'Elbise & Etek', to: '/kategori/giyim' },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'The North Face', to: '/marka/the-north-face' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Tüm Markalar', to: '/marka/nike', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'GIYIM KOLEKSIYONU',
    promoTo: '/kategori/giyim',
    pills: defaultPills,
  },
  Markalar: {
    columns: [
      {
        title: 'Popüler Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
        ],
      },
      {
        title: 'Kış & Outdoor',
        links: [
          { label: 'UGG', to: '/marka/ugg' },
          { label: 'The North Face', to: '/marka/the-north-face' },
          { label: 'Salomon', to: '/marka/salomon' },
          { label: 'Timberland', to: '/marka/timberland' },
        ],
      },
      {
        title: 'Sokak & Klasik',
        links: [
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Tüm Markalar', to: '/marka/nike', underline: true },
        ],
      },
      {
        title: 'Kanallar',
        links: [
          { label: 'SuperStep', to: '/' },
          { label: 'SuperKids', to: '/superkids' },
          { label: 'House of SuperStep', to: '/house-of-superstep' },
          { label: 'HeartBeat', to: '/heartbeat' },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TÜM MARKALAR',
    promoTo: '/marka/nike',
    pills: defaultPills,
  },
  İndirim: {
    columns: [
      {
        title: 'İndirimli Kategoriler',
        links: [
          { label: 'Kadın İndirim', to: '/kategori/kadin' },
          { label: 'Erkek İndirim', to: '/kategori/erkek' },
          { label: 'Çocuk İndirim', to: '/superkids' },
          { label: 'Sneaker Fırsatları', to: '/kategori/sneaker' },
          { label: 'Tüm Kampanyalar', to: '/kampanyalar', underline: true },
        ],
      },
      {
        title: 'Sepette Ek İndirim',
        links: [
          { label: 'Vans %50 + Ek %15', to: '/marka/vans' },
          { label: 'Puma %50 + Ek %15', to: '/marka/puma' },
          { label: 'adidas Fırsatları', to: '/marka/adidas' },
          { label: 'Converse %30', to: '/marka/converse' },
        ],
      },
      {
        title: 'Fırsat Ürünleri',
        links: [
          { label: 'Son 10 Günün En Düşükleri', to: '/kampanyalar' },
          { label: 'Outlet Ürünler', to: '/kampanyalar' },
        ],
      },
      {
        title: 'APP Avantajı',
        links: [
          { label: 'APP15 Kupon Fırsatı', to: '/kampanyalar' },
          { label: 'SuperMember Avantajları', to: '/hesabim' },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-19-adidas-sl-72-bordo.jpg',
    promoLabel: 'KAMPANYALARI GÖR',
    promoTo: '/kampanyalar',
    pills: defaultPills,
  },
  'Trend Modeller': {
    columns: [
      {
        title: 'İkonik Sneakerlar',
        links: [
          { label: 'adidas Samba', to: '/arama?q=samba' },
          { label: 'adidas SL 72', to: '/arama?q=sl+72' },
          { label: 'Puma Speedcat', to: '/arama?q=speedcat' },
          { label: 'Vans Old Skool', to: '/arama?q=old+skool' },
          { label: 'New Balance 530', to: '/arama?q=530' },
        ],
      },
      {
        title: 'Sezon Favorileri',
        links: [
          { label: 'UGG Classic Ultra Mini', to: '/arama?q=ultra+mini' },
          { label: 'UGG Classic Micro', to: '/arama?q=micro' },
          { label: 'The North Face Nuptse', to: '/arama?q=nuptse' },
          { label: 'Tüm Trendler', to: '/arama?q=yeni', underline: true },
        ],
      },
      {
        title: 'Koşu & Performans',
        links: [
          { label: 'adidas Adizero Evo SL', to: '/arama?q=adizero' },
          { label: 'adidas Adistar Control', to: '/arama?q=adistar' },
          { label: 'Salomon XT-6', to: '/marka/salomon' },
        ],
      },
      {
        title: 'Keşfet',
        links: [
          { label: 'Kadın Çok Satanlar', to: '/kategori/kadin' },
          { label: 'Erkek Çok Satanlar', to: '/kategori/erkek' },
          { label: 'Yeni Gelenler', to: '/arama?q=yeni' },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TREND MODELLER',
    promoTo: '/arama?q=yeni',
    pills: defaultPills,
  },
}

const activeMega = computed<MegaMenuData | null>(() => {
  if (channel.value !== 'superstep' || !activeMegaKey.value) return null
  return megaMenus[activeMegaKey.value] ?? null
})

function openMega(label: string): void {
  if (channel.value !== 'superstep') return
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  activeMegaKey.value = label
}

function scheduleCloseMega(): void {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    activeMegaKey.value = null
  }, 120)
}

function cancelCloseMega(): void {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function closeMegaNow(): void {
  if (closeTimer) clearTimeout(closeTimer)
  activeMegaKey.value = null
}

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
  <header class="relative z-40 bg-white text-black" @mouseleave="scheduleCloseMega">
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
      <RouterLink :to="logoTo" class="shrink-0 text-[23px] font-black uppercase tracking-[0.08em]" :class="channel === 'kids' ? 'text-sky-600' : ''" @click="closeMegaNow">
        <template v-if="channel === 'kids'"><img src="/images/superkids/logo-superkids.png" alt="Super KIDS" class="h-10 w-[155px] object-contain object-left" /></template>
        <template v-else-if="channel === 'house'"><span class="text-[15px] tracking-normal">House of </span><span class="text-[#d71920]">SuperStep</span></template>
        <template v-else-if="channel === 'heartbeat'"><span class="italic tracking-normal">HeartBeat</span></template>
        <template v-else>{{ logoLabel }}</template>
      </RouterLink>

      <nav class="hidden flex-1 items-center justify-center gap-5 xl:flex" aria-label="Ana menü">
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="whitespace-nowrap border-b-2 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors hover:text-rose-600"
          :class="[
            link.sale ? 'text-rose-600' : 'text-neutral-900',
            activeMegaKey === link.label && channel === 'superstep' ? 'border-black' : 'border-transparent',
          ]"
          @mouseenter="openMega(link.label)"
          @click="closeMegaNow"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-0">
        <img v-if="channel === 'kids'" src="/images/superkids/logo-supermember.svg" alt="super members" class="mr-2 hidden h-7 w-auto lg:block" />
        <div v-else class="hidden text-right sm:block"><RouterLink to="/hesabim" class="block text-[10px] font-black uppercase">SuperMember</RouterLink><span class="block text-[10px] text-neutral-600"><RouterLink to="/kayit">Üye Ol</RouterLink> / <RouterLink to="/giris">Giriş Yap</RouterLink></span></div>
        <button type="button" class="grid size-10 place-items-center" aria-label="Aramayı aç" :aria-expanded="searchOpen" @click="searchOpen = !searchOpen"><Search :size="21" /></button>
        <RouterLink to="/hesabim" class="grid size-10 place-items-center" aria-label="Hesabım"><UserRound :size="21" /></RouterLink>
        <RouterLink to="/hesabim/favorilerim" class="relative grid size-10 place-items-center" aria-label="Favorilerim"><Heart :size="21" /><span v-if="favoriteCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ favoriteCount }}</span></RouterLink>
        <button type="button" class="grid size-10 place-items-center" aria-label="Sepeti aç" @click="emit('open-cart')"><span class="relative grid size-9 place-items-center"><ShoppingBag :size="20" /><span v-if="cartCount" class="absolute right-0 top-0 grid min-w-4 place-items-center bg-rose-600 px-1 text-[9px] font-bold text-white">{{ cartCount }}</span></span></button>
      </div>
    </div>

    <!-- SuperStep Hover Mega Menu -->
    <Transition name="mega-panel">
      <div
        v-if="activeMega"
        class="absolute inset-x-0 top-full z-50 hidden border-t border-neutral-100 bg-white shadow-xl xl:block"
        @mouseenter="cancelCloseMega"
        @mouseleave="scheduleCloseMega"
      >
        <div class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 py-9">
          <div class="grid flex-1 grid-cols-4 gap-8">
            <div v-for="col in activeMega.columns" :key="col.title">
              <h3 class="text-[13px] font-bold text-neutral-950">{{ col.title }}</h3>
              <ul class="mt-3.5 space-y-2.5">
                <li v-for="item in col.links" :key="item.label">
                  <RouterLink
                    :to="item.to"
                    class="text-[12.5px] leading-5 text-neutral-700 transition-colors hover:text-black"
                    :class="item.underline ? 'font-medium text-neutral-950 underline underline-offset-4' : ''"
                    @click="closeMegaNow"
                  >
                    {{ item.label }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>

          <RouterLink
            :to="activeMega.promoTo"
            class="group relative block h-[290px] w-[225px] shrink-0 overflow-hidden rounded-xl bg-neutral-100"
            @click="closeMegaNow"
          >
            <img
              :src="activeMega.promoImage"
              :alt="activeMega.promoLabel"
              class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
              <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                {{ activeMega.promoLabel }}
                <ArrowRight :size="14" />
              </span>
            </div>
          </RouterLink>
        </div>

        <div class="border-t border-neutral-100 bg-[#f7f7f7]">
          <div class="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-8 py-4">
            <RouterLink
              v-for="pill in activeMega.pills"
              :key="pill.label"
              :to="pill.to"
              class="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-black hover:text-black"
              @click="closeMegaNow"
            >
              {{ pill.label }}
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="search-panel"><div v-if="searchOpen" class="mx-auto max-w-[1440px] border-t border-neutral-100 px-5 py-3 sm:px-8"><div class="mx-auto max-w-2xl"><SearchBar :products="productStore.products" /></div></div></Transition>
    <div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 md:hidden" @click.self="menuOpen = false"><nav class="h-full w-[min(84vw,360px)] bg-white p-5" aria-label="Mobil menü"><div class="mb-7 flex items-center justify-between"><RouterLink :to="logoTo" class="text-xl font-black uppercase" @click="menuOpen = false">{{ logoLabel }}</RouterLink><button type="button" class="grid size-10 place-items-center" aria-label="Menüyü kapat" @click="menuOpen = false"><X :size="22" /></button></div><RouterLink v-for="link in links" :key="link.label" :to="link.to" class="block border-b border-neutral-200 py-4 text-sm font-bold uppercase" :class="link.sale ? 'text-rose-600' : ''" @click="menuOpen = false">{{ link.label }}</RouterLink></nav></div>
  </header>
</template>

<style scoped>
.search-panel-enter-active, .search-panel-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.search-panel-enter-from, .search-panel-leave-to { opacity: 0; transform: translateY(-5px); }
.mega-panel-enter-active, .mega-panel-leave-active { transition: opacity 150ms ease, transform 150ms ease; }
.mega-panel-enter-from, .mega-panel-leave-to { opacity: 0; transform: translateY(-4px); }
.announcement-enter-active, .announcement-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.announcement-enter-from { opacity: 0; transform: translateY(4px); }
.announcement-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
`
fs.writeFileSync(headerPath, headerVue, 'utf8')
console.log('TAMAM: SuperStep Mega Menu ve Kadin/Kategori listeleme sayfasi birebir guncellendi.')
