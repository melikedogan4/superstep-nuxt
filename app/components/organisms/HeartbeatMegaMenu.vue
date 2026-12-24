<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'

export type HeartbeatMegaKey =
  | 'KADIN'
  | 'ERKEK'
  | 'RUNNING'
  | 'TRAINING & GYM'
  | 'MARKALAR'
  | 'KOLEKSİYONLAR'

interface MenuLink {
  label: string
  to: string
  underline?: boolean
}

interface MenuColumn {
  title: string
  links: MenuLink[]
}

interface StandardPanelData {
  columns: MenuColumn[]
  banner: {
    image: string
    label: string
    to: string
  }
}

interface TrainingCard {
  title: string
  image: string
  to: string
}

interface CollectionColumn {
  title: string
  image: string
  to: string
  links: MenuLink[]
}

const props = defineProps<{
  activeKey: HeartbeatMegaKey
}>()

const emit = defineEmits<{
  (e: 'mouseenter'): void
  (e: 'mouseleave'): void
  (e: 'close'): void
}>()

const standardPanels: Partial<Record<HeartbeatMegaKey, StandardPanelData>> = {
  KADIN: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Koşu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yol Koşusu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yarış Koşusu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Trail Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Tümünü Gör', to: '/kategori/kadin', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Koşu Yeleği', to: '/kategori/giyim' },
          { label: 'T-Shirt', to: '/kategori/giyim' },
          { label: 'Sporcu Sütyeni', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Şapka', to: '/arama?q=şapka' },
          { label: 'Spor Aksesuarları', to: '/arama?q=spor' },
          { label: 'Tümünü Gör', to: '/arama?q=aksesuar', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Asics', to: '/arama?q=asics' },
          { label: 'Brooks', to: '/arama?q=brooks' },
          { label: 'Hoka', to: '/arama?q=hoka' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'On', to: '/arama?q=on' },
          { label: 'Tümünü Gör', to: '/markalar', underline: true },
        ],
      },
    ],
    banner: {
      image: '/images/heartbeat/mega-kadin.jpg',
      label: 'Tüm Kadın Ürünleri',
      to: '/kategori/kadin',
    },
  },
  ERKEK: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Koşu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yol Koşusu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yarış Koşusu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Trail Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Tümünü Gör', to: '/kategori/erkek', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Koşu Yeleği', to: '/kategori/giyim' },
          { label: 'T-Shirt', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Şapka', to: '/arama?q=şapka' },
          { label: 'Spor Aksesuarları', to: '/arama?q=spor' },
          { label: 'Tümünü Gör', to: '/arama?q=aksesuar', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Asics', to: '/arama?q=asics' },
          { label: 'Brooks', to: '/arama?q=brooks' },
          { label: 'Hoka', to: '/arama?q=hoka' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'On', to: '/arama?q=on' },
          { label: 'Tümünü Gör', to: '/markalar', underline: true },
        ],
      },
    ],
    banner: {
      image: '/images/heartbeat/mega-erkek.jpg',
      label: 'Tüm Erkek Ürünleri',
      to: '/kategori/erkek',
    },
  },
  RUNNING: {
    columns: [
      {
        title: 'Yol Koşusu',
        links: [
          { label: 'Yol Koşusu Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Giyim', to: '/kategori/giyim' },
          { label: 'Aksesuar', to: '/arama?q=koşu' },
          { label: 'Tümünü Gör', to: '/kategori/kosu-ayakkabisi', underline: true },
        ],
      },
      {
        title: 'Trail',
        links: [
          { label: 'Trail Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Giyim', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/kosu-ayakkabisi', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'Asics', to: '/arama?q=asics' },
          { label: 'Brooks', to: '/arama?q=brooks' },
          { label: 'Hoka', to: '/arama?q=hoka' },
          { label: 'Mizuno', to: '/arama?q=mizuno' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'On', to: '/arama?q=on' },
          { label: 'Tümünü Gör', to: '/markalar', underline: true },
        ],
      },
    ],
    banner: {
      image: '/images/heartbeat/mega-running.jpg',
      label: 'Koşu Koleksiyonu',
      to: '/kategori/kosu-ayakkabisi',
    },
  },
}

const trainingColumns: MenuColumn[] = [
  {
    title: 'Erkek',
    links: [
      { label: 'Giyim', to: '/kategori/giyim' },
      { label: 'Aksesuar', to: '/arama?q=antrenman' },
      { label: 'Tümünü Gör', to: '/kategori/erkek', underline: true },
    ],
  },
  {
    title: 'Kadın',
    links: [
      { label: 'Training Ayakkabıları', to: '/kategori/kadin' },
      { label: 'Giyim', to: '/kategori/giyim' },
      { label: 'Aksesuar', to: '/arama?q=antrenman' },
      { label: 'Tümünü Gör', to: '/kategori/kadin', underline: true },
    ],
  },
]

const trainingCards: TrainingCard[] = [
  {
    title: 'adidas',
    image: '/images/heartbeat/mega-training-adidas.jpg',
    to: '/marka/adidas',
  },
  {
    title: 'Nike',
    image: '/images/heartbeat/mega-training-nike.jpg',
    to: '/marka/nike',
  },
]

const brandColumn1: MenuLink[] = [
  { label: 'adidas', to: '/marka/adidas' },
  { label: 'Asics', to: '/arama?q=asics' },
  { label: 'Brooks', to: '/arama?q=brooks' },
  { label: 'Hoka', to: '/arama?q=hoka' },
  { label: 'Merrell', to: '/arama?q=merrell' },
  { label: 'Mizuno', to: '/arama?q=mizuno' },
  { label: 'New Balance', to: '/marka/new-balance' },
  { label: 'Nike', to: '/marka/nike' },
  { label: 'On', to: '/arama?q=on' },
  { label: 'Puma', to: '/marka/puma' },
]

const brandColumn2: MenuLink[] = [
  { label: 'Salomon', to: '/arama?q=salomon' },
  { label: 'The North Face', to: '/arama?q=the-north-face' },
  { label: 'Under Armour', to: '/arama?q=under-armour' },
  { label: 'Tümünü Gör', to: '/markalar', underline: true },
]

const alphabetLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const mutedLetters = new Set(['I', 'Q', 'W', 'X', 'Y', 'Z'])

const collectionColumns: CollectionColumn[] = [
  {
    title: 'adidas',
    image: '/images/heartbeat/mega-col-adidas.jpg',
    to: '/marka/adidas',
    links: [
      { label: 'Adizero', to: '/arama?q=adizero' },
      { label: 'Ultraboost', to: '/arama?q=ultraboost' },
    ],
  },
  {
    title: 'Brooks',
    image: '/images/heartbeat/mega-col-brooks.jpg',
    to: '/arama?q=brooks',
    links: [
      { label: 'Ghost', to: '/arama?q=ghost' },
      { label: 'Glycerin', to: '/arama?q=glycerin' },
      { label: 'Hyperion', to: '/arama?q=hyperion' },
      { label: 'Giyim', to: '/kategori/giyim' },
    ],
  },
  {
    title: 'Hoka',
    image: '/images/heartbeat/mega-col-hoka.jpg',
    to: '/arama?q=hoka',
    links: [
      { label: 'Bondi', to: '/arama?q=bondi' },
      { label: 'Cielo', to: '/arama?q=cielo' },
      { label: 'Clifton', to: '/arama?q=clifton' },
      { label: 'Mach', to: '/arama?q=mach' },
    ],
  },
  {
    title: 'Nike',
    image: '/images/heartbeat/mega-col-nike.jpg',
    to: '/marka/nike',
    links: [
      { label: 'Alphafly', to: '/arama?q=alphafly' },
      { label: 'Dri-Fit', to: '/arama?q=dri-fit' },
      { label: 'Pegasus', to: '/arama?q=pegasus' },
      { label: 'Vomero', to: '/arama?q=vomero' },
      { label: 'Vaporfly', to: '/arama?q=vaporfly' },
    ],
  },
  {
    title: 'On',
    image: '/images/heartbeat/mega-col-on.jpg',
    to: '/arama?q=on',
    links: [
      { label: 'Cloudmonster', to: '/arama?q=cloudmonster' },
      { label: 'Giyim', to: '/kategori/giyim' },
    ],
  },
]

const currentStandard = computed<StandardPanelData | null>(
  () => standardPanels[props.activeKey] ?? null
)
</script>

<template>
  <div
    class="absolute inset-x-0 top-full z-40 hidden border-t border-neutral-100 bg-white shadow-[0_14px_32px_rgba(0,0,0,0.08)] xl:block"
    @mouseenter="emit('mouseenter')"
    @mouseleave="emit('mouseleave')"
  >
    <!-- 1-3. KADIN / ERKEK / RUNNING -->
    <div
      v-if="currentStandard"
      class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 pb-10 pt-8"
    >
      <div
        class="grid flex-1 gap-x-10 gap-y-6"
        :class="currentStandard.columns.length === 4 ? 'max-w-[920px] grid-cols-4' : 'max-w-[680px] grid-cols-3'"
      >
        <div v-for="col in currentStandard.columns" :key="col.title">
          <h3 class="text-[14px] font-bold text-neutral-950">
            {{ col.title }}
          </h3>
          <ul class="mt-3.5 space-y-2.5">
            <li v-for="item in col.links" :key="item.label">
              <RouterLink
                :to="item.to"
                class="text-[13px] leading-snug text-neutral-800 transition-colors hover:text-black"
                :class="item.underline ? 'underline underline-offset-4' : ''"
                @click="emit('close')"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <RouterLink
        :to="currentStandard.banner.to"
        class="group relative block h-[299px] w-[216px] shrink-0 overflow-hidden rounded-xl bg-neutral-100"
        @click="emit('close')"
      >
        <img
          :src="currentStandard.banner.image"
          :alt="currentStandard.banner.label"
          class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-4 pb-4 pt-12">
          <span class="flex items-center justify-center gap-1.5 text-[12px] font-semibold text-white">
            <span>{{ currentStandard.banner.label }}</span>
            <ArrowRight :size="13" />
          </span>
        </div>
      </RouterLink>
    </div>

    <!-- 4. TRAINING & GYM -->
    <div
      v-else-if="activeKey === 'TRAINING & GYM'"
      class="mx-auto flex max-w-[1440px] items-start gap-12 px-8 pb-10 pt-8"
    >
      <div class="grid w-[340px] shrink-0 grid-cols-2 gap-8">
        <div v-for="col in trainingColumns" :key="col.title">
          <h3 class="text-[14px] font-bold text-neutral-950">
            {{ col.title }}
          </h3>
          <ul class="mt-3.5 space-y-2.5">
            <li v-for="item in col.links" :key="item.label">
              <RouterLink
                :to="item.to"
                class="text-[13px] leading-snug text-neutral-800 transition-colors hover:text-black"
                :class="item.underline ? 'underline underline-offset-4' : ''"
                @click="emit('close')"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex items-start gap-6">
        <RouterLink
          v-for="card in trainingCards"
          :key="card.title"
          :to="card.to"
          class="group block w-[236px]"
          @click="emit('close')"
        >
          <p class="mb-3 text-[14px] font-bold text-neutral-950">
            {{ card.title }}
          </p>
          <div class="h-[150px] w-[236px] overflow-hidden rounded-xl bg-neutral-100">
            <img
              :src="card.image"
              :alt="card.title"
              class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </RouterLink>
      </div>
    </div>

    <!-- 5. MARKALAR -->
    <div
      v-else-if="activeKey === 'MARKALAR'"
      class="mx-auto max-w-[1440px] px-8 pb-8 pt-8"
    >
      <h3 class="text-[14px] font-bold text-neutral-950">
        Tüm Markalar
      </h3>

      <div class="mt-4 grid max-w-[560px] grid-cols-2 gap-x-16">
        <ul class="space-y-2.5">
          <li v-for="item in brandColumn1" :key="item.label">
            <RouterLink
              :to="item.to"
              class="text-[13px] text-neutral-800 transition-colors hover:text-black"
              @click="emit('close')"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>

        <ul class="space-y-2.5">
          <li v-for="item in brandColumn2" :key="item.label">
            <RouterLink
              :to="item.to"
              class="text-[13px] text-neutral-800 transition-colors hover:text-black"
              :class="item.underline ? 'underline underline-offset-4' : ''"
              @click="emit('close')"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-neutral-100 pt-6">
        <span class="mr-3 text-[13px] font-medium text-neutral-900">
          Superstep Markalarımız
        </span>
        <RouterLink
          v-for="letter in alphabetLetters"
          :key="letter"
          to="/markalar"
          class="grid size-6 place-items-center rounded-full border text-[10px] font-medium transition-colors"
          :class="
            mutedLetters.has(letter)
              ? 'border-neutral-200 text-neutral-300'
              : 'border-neutral-300 text-neutral-800 hover:border-black hover:text-black'
          "
          @click="emit('close')"
        >
          {{ letter }}
        </RouterLink>
      </div>
    </div>

    <!-- 6. KOLEKSIYONLAR -->
    <div
      v-else-if="activeKey === 'KOLEKSİYONLAR'"
      class="mx-auto max-w-[1440px] px-8 pb-10 pt-8"
    >
      <div class="grid grid-cols-5 gap-6">
        <div v-for="col in collectionColumns" :key="col.title">
          <RouterLink
            :to="col.to"
            class="group block"
            @click="emit('close')"
          >
            <h3 class="mb-3 text-[14px] font-bold text-neutral-950">
              {{ col.title }}
            </h3>
            <div class="aspect-[236/150] w-full overflow-hidden rounded-xl bg-neutral-100">
              <img
                :src="col.image"
                :alt="col.title"
                class="size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </RouterLink>

          <ul class="mt-3.5 space-y-2">
            <li v-for="item in col.links" :key="item.label">
              <RouterLink
                :to="item.to"
                class="text-[12.5px] text-neutral-800 transition-colors hover:text-black"
                @click="emit('close')"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
