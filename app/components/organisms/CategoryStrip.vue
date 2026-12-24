<script setup lang="ts">
import { ref as vueRef } from 'vue'
const catTrackRef = vueRef<HTMLElement | null>(null)
function scrollCategoriesRight(): void {
  const el = catTrackRef.value
  if (!el) return
  el.scrollBy({ left: Math.max(240, Math.floor(el.clientWidth * 0.7)), behavior: 'smooth' })
}
import { computed, ref } from 'vue'

interface CategoryCard {
  id: string
  name: string
  slug: string
  image: string
}

const gender = ref<'Kadın' | 'Erkek'>('Kadın')

const categoriesByGender: Record<'Kadın' | 'Erkek', CategoryCard[]> = {
  Kadın: [
    { id: 'k-bere', name: 'Bere', slug: 'bere', image: '/images/catalog/cat-bere.jpg' },
    { id: 'k-sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/cat-sneaker.jpg' },
    { id: 'k-bot', name: 'Bot', slug: 'bot', image: '/images/catalog/cat-bot.jpg' },
    { id: 'k-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/esofman-siyah-kadin.jpg' },
    { id: 'k-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/sweat-nike-kadin.jpg' },
    { id: 'k-mont', name: 'Mont', slug: 'mont', image: '/images/catalog/mont-adidas-krem.jpg' },
  ],
  Erkek: [
    { id: 'e-sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/adidas-gazelle.jpg' },
    { id: 'e-bot', name: 'Bot', slug: 'bot', image: '/images/catalog/ugg-tasman-erkek.jpg' },
    { id: 'e-esofman', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/cat-esofman.jpg' },
    { id: 'e-sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/cat-sweatshirt.jpg' },
    { id: 'e-canta', name: 'Çanta', slug: 'canta', image: '/images/catalog/cat-canta.jpg' },
    { id: 'e-bere', name: 'Bere', slug: 'bere', image: '/images/catalog/live-bere-1.jpg' },
  ],
}

const visibleCategories = computed<CategoryCard[]>((): CategoryCard[] => categoriesByGender[gender.value])
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-14">
    <div class="mb-6 flex items-center justify-between gap-4">
      <h2 class="text-2xl font-black sm:text-3xl">Kategorilere Göz At</h2>
      <div class="flex items-center gap-5 text-sm font-bold">
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="gender === 'Kadın' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="gender = 'Kadın'"
        >
          Kadın
        </button>
        <button
          type="button"
          class="cursor-pointer border-b-2 pb-1 transition-colors"
          :class="gender === 'Erkek' ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
          @click="gender = 'Erkek'"
        >
          Erkek
        </button>
      </div>
    </div>

    <div class="relative">
      <div
        ref="catTrackRef"
        class="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth pb-1 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0"
      >
      <RouterLink
        v-for="category in visibleCategories"
        :key="category.id"
        :to="{ path: `/kategori/${category.slug}`, query: { gender } }"
        class="group block w-[42vw] shrink-0 sm:w-[calc((100%-36px)/3.35)] lg:w-auto"
      >
        <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-2">
          <img
            :src="category.image"
            :alt="`${gender} ${category.name}`"
            class="size-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <p class="mt-3 text-center text-sm font-bold text-neutral-900">{{ category.name }}</p>
      </RouterLink>
      </div>
      <button
        type="button"
        aria-label="Sonraki kategoriler"
        class="absolute right-2 top-[38%] grid size-9 cursor-pointer place-items-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md transition-colors hover:bg-black lg:hidden"
        @click="scrollCategoriesRight"
      >
        →
      </button>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
