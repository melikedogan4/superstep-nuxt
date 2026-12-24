<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { directoryBrands, featuredBrands, type DirectoryBrandItem } from '../data/brandsDirectory'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'

const route = useRoute()
const productStore = useProductStore()
const searchQuery = ref<string>('')
const selectedLetter = ref<string>('')

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

applyPageSeo({
  title: 'Markalar | SuperStep',
  description: 'Dünyaca ünlü markaların en trend sneaker, giyim ve aksesuar modellerini SuperStep Markalar sayfasında keşfet.',
  ogTitle: 'Markalar | SuperStep',
  ogDescription: 'SuperStep ile her adımında fark edilir ol!',
})

const availableLetters = computed<Set<string>>(
  () => new Set(directoryBrands.map((b) => b.name.charAt(0).toUpperCase()))
)

const filteredBrands = computed<DirectoryBrandItem[]>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return directoryBrands.filter((brand) => {
    if (selectedLetter.value && brand.name.charAt(0).toUpperCase() !== selectedLetter.value) {
      return false
    }
    if (!q) return true
    return (
      brand.name.toLowerCase().includes(q) ||
      brand.tags.some((t) => t.toLowerCase().includes(q))
    )
  })
})

const groupedBrands = computed<Array<{ letter: string; items: DirectoryBrandItem[] }>>(() => {
  const map = new Map<string, DirectoryBrandItem[]>()
  for (const brand of filteredBrands.value) {
    const letter = brand.name.charAt(0).toUpperCase()
    const bucket = map.get(letter) ?? []
    bucket.push(brand)
    map.set(letter, bucket)
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([letter, items]) => ({ letter, items }))
})

const catalogBrandSlugs = computed<Set<string>>(
  () =>
    new Set(
      productStore.products.flatMap((p) => {
        const list = [p.brand.toLowerCase()]
        if ('brandSlug' in p && typeof (p as { brandSlug?: string }).brandSlug === 'string') {
          list.push(((p as { brandSlug?: string }).brandSlug || '').toLowerCase())
        }
        return list
      })
    )
)

function brandHref(brand: { name: string; slug: string }): string {
  if (
    catalogBrandSlugs.value.has(brand.slug.toLowerCase()) ||
    catalogBrandSlugs.value.has(brand.name.toLowerCase())
  ) {
    return `/marka/${brand.slug}`
  }
  return `/arama?q=${encodeURIComponent(brand.name)}`
}

function tagHref(tag: string, brand: DirectoryBrandItem): string {
  const t = tag.toLowerCase()
  if (t.includes('ayakkab')) return '/kategori/sneaker'
  if (t.includes('giyim')) return '/kategori/giyim'
  if (t.includes('aksesuar')) return '/kategori/canta'
  return brandHref(brand)
}

function jumpToLetter(letter: string): void {
  if (!availableLetters.value.has(letter)) return
  selectedLetter.value = ''
  searchQuery.value = ''
  const target = document.getElementById(`brand-letter-${letter}`)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(async (): Promise<void> => {
  if (productStore.products.length === 0) await productStore.loadProducts()
  const qLetter = typeof route.query.letter === 'string' ? route.query.letter.toUpperCase() : ''
  if (qLetter && availableLetters.value.has(qLetter)) {
    setTimeout(() => jumpToLetter(qLetter), 120)
  }
})
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-8">
      <!-- Ust Gri Arama & A-Z Hero Karti -->
      <section class="rounded-md bg-[#f5f5f5] px-6 py-12 text-center sm:py-16">
        <h1 class="text-[22px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
          SuperStep ile her adımında fark edilir ol!
        </h1>
        <p class="mt-2 text-xs text-neutral-600 sm:text-[13.5px]">
          Dünyaca ünlü markaların en trend modelleri ile tarzını konuştur, sınırları aş.
        </p>

        <div class="mx-auto mt-6 max-w-[330px]">
          <label class="relative flex items-center">
            <Search :size="17" class="pointer-events-none absolute left-3.5 text-neutral-600" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Aramak istediğin markayı yaz"
              class="h-11 w-full rounded-md border border-neutral-400 bg-white pl-10 pr-4 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none sm:text-[13px]"
            />
          </label>
        </div>

        <div class="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <button
            v-for="letter in alphabet"
            :key="letter"
            type="button"
            :disabled="!availableLetters.has(letter)"
            class="grid size-8 place-items-center rounded-full border text-xs font-medium transition-colors"
            :class="
              availableLetters.has(letter)
                ? 'cursor-pointer border-neutral-200 bg-white text-neutral-800 hover:border-black hover:bg-black hover:text-white'
                : 'cursor-default border-neutral-100 bg-transparent text-neutral-300'
            "
            @click="jumpToLetter(letter)"
          >
            {{ letter }}
          </button>
        </div>
      </section>

      <!-- One Cikan Favori Markalar (6 Kart) -->
      <section v-if="!searchQuery.trim()" class="mt-12">
        <h2 class="text-[20px] font-bold tracking-tight text-neutral-950">
          Öne çıkan favori markalar
        </h2>
        <div class="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <RouterLink
            v-for="brand in featuredBrands"
            :key="brand.slug"
            :to="brandHref(brand)"
            class="group block aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100"
          >
            <img
              :src="brand.image"
              :alt="brand.name"
              class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </RouterLink>
        </div>
      </section>

      <!-- Tum Markalar (Alfabetik 2 Sutunlu Kartlar) -->
      <section class="mt-14">
        <h2 class="text-[20px] font-bold tracking-tight text-neutral-950">
          Tüm markalar
        </h2>

        <div v-if="groupedBrands.length" class="mt-7 space-y-10">
          <div
            v-for="group in groupedBrands"
            :id="`brand-letter-${group.letter}`"
            :key="group.letter"
            class="flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:items-start sm:gap-8"
          >
            <div class="w-10 shrink-0 pt-2 text-[28px] font-bold leading-none text-neutral-950 sm:w-12 sm:pt-4">
              {{ group.letter }}
            </div>

            <div class="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
              <div
                v-for="brand in group.items"
                :key="brand.name"
                class="flex items-center gap-4 rounded-md bg-[#f5f5f5] px-5 py-4 transition-colors hover:bg-[#efefef]"
              >
                <RouterLink
                  :to="brandHref(brand)"
                  class="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-2 shadow-2xs"
                >
                  <img
                    :src="brand.logo"
                    :alt="brand.name"
                    class="size-full object-contain"
                  />
                </RouterLink>

                <div class="min-w-0">
                  <RouterLink
                    :to="brandHref(brand)"
                    class="block text-sm font-bold text-neutral-950 hover:underline"
                  >
                    {{ brand.name }}
                  </RouterLink>
                  <div v-if="brand.tags.length" class="mt-2 flex flex-wrap items-center gap-1.5">
                    <RouterLink
                      v-for="tag in brand.tags"
                      :key="tag"
                      :to="tagHref(tag, brand)"
                      class="rounded-full border border-neutral-200 bg-white px-3 py-0.5 text-[11px] font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                    >
                      {{ tag }}
                    </RouterLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p v-else class="mt-8 text-sm text-neutral-500">
          Aramana uygun marka bulunamadı.
        </p>
      </section>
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
