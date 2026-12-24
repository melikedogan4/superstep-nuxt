import fs from 'node:fs'
import path from 'node:path'

const brandImgDir = path.resolve('public/images/home/brands')
fs.mkdirSync(brandImgDir, { recursive: true })

const BRAND_CARDS = [
  {
    file: 'puma.jpg',
    brand: 'Puma',
    caption: "%50'ye Varan İndirim",
    to: '/marka/puma',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/4e1752c8-3f79-45f1-8224-e2f62165d48a_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'vans.jpg',
    brand: 'Vans',
    caption: "%50'ye Varan İndirim",
    to: '/marka/vans',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/14855adf-12cf-4899-811d-52c69b4447b9_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'skechers.jpg',
    brand: 'Skechers',
    caption: "%30'a Varan İndirim",
    to: '/marka/skechers',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/082d024e-af1a-4d76-b885-aa66e4a8f9a7_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'lacoste.jpg',
    brand: 'Lacoste',
    caption: 'Avantajlı Fiyatlar',
    to: '/marka/lacoste',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/56a8e903-a363-4330-834c-54da020cd513_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'united4.jpg',
    brand: 'United4',
    caption: "%50'ye Varan İndirim",
    to: '/marka/united4',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/29f247c5-b76c-4e00-93d9-c8fd22f36fde_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'nike.jpg',
    brand: 'Nike',
    caption: "%50'ye Varan İndirim",
    to: '/marka/nike',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/aacf0df2-dc23-4d00-958c-b66c929030f3_size3840x3840_cropCenter.jpg',
  },
  {
    file: 'converse.jpg',
    brand: 'Converse',
    caption: "%40'a Varan İndirim",
    to: '/marka/converse',
    url: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/07/38706223-6ad4-4890-a67b-88afd51014d7_size3840x3840_cropCenter.jpg',
  },
]

const resolvedBrands = await Promise.all(
  BRAND_CARDS.map(async (item) => {
    const dest = path.join(brandImgDir, item.file)
    let ok = fs.existsSync(dest) && fs.statSync(dest).size > 1000
    if (!ok) {
      try {
        const res = await fetch(item.url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            Referer: 'https://www.superstep.com.tr/',
          },
        })
        if (res.ok) {
          fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
          ok = true
        }
      } catch {
        ok = false
      }
    }
    return {
      brand: item.brand,
      caption: item.caption,
      to: item.to,
      image: ok ? `/images/home/brands/${item.file}` : item.url,
    }
  })
)

console.log(`OK: ${resolvedBrands.length} indirimli marka kampanya gorseli hazir.`)

// 1) app/components/organisms/ShopTheLookSection.vue
const shopTheLookVue = `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, Plus, Sparkles } from 'lucide-vue-next'
import type { Product } from '~/types'
import { CART_LOOK_CARDS } from '../../data/cartShowcase'

withDefaults(defineProps<{
  favoriteIds?: string[]
  products?: Product[]
}>(), {
  favoriteIds: () => [],
  products: () => [],
})

defineEmits<{
  'add-to-cart': [product: Product]
  'toggle-favorite': [product: Product]
}>()

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

function updateArrows(): void {
  const el = trackRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollByDir(dir: 1 | -1): void {
  const el = trackRef.value
  if (!el) return
  el.scrollBy({ left: Math.round(el.clientWidth * 0.78) * dir, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
})
</script>

<template>
  <section class="bg-white py-4 sm:py-6">
    <div class="mx-auto max-w-[1440px] px-5 sm:px-8">
      <h2 class="text-[24px] font-semibold tracking-tight text-neutral-950 sm:text-[28px]">
        Kombinlerle Tarzını Yarat
      </h2>

      <div class="relative mt-5">
        <div
          ref="trackRef"
          class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
          @scroll="updateArrows"
        >
          <RouterLink
            v-for="look in CART_LOOK_CARDS"
            :key="look.id"
            :to="look.to"
            class="group relative block aspect-[3840/4660] w-[78vw] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[calc((100%-16px)/2.15)] lg:w-[calc((100%-32px)/2.45)]"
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
          v-if="canScrollLeft"
          type="button"
          aria-label="Önceki kombinler"
          class="absolute left-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
          @click="scrollByDir(-1)"
        >
          <ArrowLeft :size="16" :stroke-width="1.8" />
        </button>

        <button
          v-if="canScrollRight"
          type="button"
          aria-label="Sonraki kombinler"
          class="absolute right-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
          @click="scrollByDir(1)"
        >
          <ArrowRight :size="16" :stroke-width="1.8" />
        </button>
      </div>
    </div>
  </section>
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
  path.resolve('app/components/organisms/ShopTheLookSection.vue'),
  shopTheLookVue,
  'utf8'
)
console.log('OK: app/components/organisms/ShopTheLookSection.vue guncellendi.')

// 2) app/components/organisms/BrandShowcase.vue
const brandShowcaseVue = `<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

interface DiscountBrandCard {
  brand: string
  caption: string
  to: string
  image: string
}

const brands: DiscountBrandCard[] = ${JSON.stringify(resolvedBrands, null, 2)}

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref<boolean>(false)
const canScrollRight = ref<boolean>(true)

function updateArrows(): void {
  const el = trackRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 8
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollByDir(dir: 1 | -1): void {
  const el = trackRef.value
  if (!el) return
  el.scrollBy({ left: Math.round(el.clientWidth * 0.72) * dir, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
})
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-12">
    <h2 class="text-[24px] font-semibold tracking-tight text-neutral-950 sm:text-[28px]">
      İndirimli Markalar
    </h2>

    <div class="relative mt-5">
      <div
        ref="trackRef"
        class="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
        @scroll="updateArrows"
      >
        <RouterLink
          v-for="item in brands"
          :key="item.brand"
          :to="item.to"
          class="group block w-[58vw] shrink-0 sm:w-[calc((100%-32px)/3.2)] lg:w-[calc((100%-64px)/4.45)]"
        >
          <div class="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
            <img
              :src="item.image"
              :alt="item.brand + ' ' + item.caption"
              loading="lazy"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <p class="mt-3 text-center text-[15px] font-bold tracking-tight text-neutral-950 sm:text-[18px]">
            {{ item.caption }}
          </p>
        </RouterLink>
      </div>

      <button
        v-if="canScrollLeft"
        type="button"
        aria-label="Önceki markalar"
        class="absolute left-3 top-[calc(50%-20px)] z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollByDir(-1)"
      >
        <ArrowLeft :size="16" :stroke-width="1.8" />
      </button>

      <button
        v-if="canScrollRight"
        type="button"
        aria-label="Sonraki markalar"
        class="absolute right-3 top-[calc(50%-20px)] z-10 hidden size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black md:grid"
        @click="scrollByDir(1)"
      >
        <ArrowRight :size="16" :stroke-width="1.8" />
      </button>
    </div>
  </section>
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
  path.resolve('app/components/organisms/BrandShowcase.vue'),
  brandShowcaseVue,
  'utf8'
)
console.log('TAMAM: app/components/organisms/BrandShowcase.vue guncellendi.')
