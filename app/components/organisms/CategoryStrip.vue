<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Category, Gender } from '~/types'

const gender = ref<Gender>('Kadın')
const visibleCategories = computed<Category[]>((): Category[] => [
  { id: 'sneaker', name: 'Sneaker', slug: 'sneaker', image: 'photo-1495555961986-6d4c1ecb7be3', description: '' },
  { id: 'bot', name: 'Bot', slug: 'bot', image: 'photo-1520256862855-398228c41684', description: '' },
  { id: 'mont', name: 'Mont', slug: 'mont', image: 'photo-1556821840-3a63f95609a7', description: '' },
  { id: 'sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: 'photo-1556821840-3a63f95609a7', description: '' },
  { id: 'esofman-alti', name: 'Eşofman Altı', slug: 'esofman-alti', image: 'photo-1521572163474-6864f9cf17ab', description: '' },
  { id: 'bere', name: 'Bere', slug: 'bere', image: 'photo-1588850561407-ed78c282e89b', description: '' },
].map((category: Category): Category => ({ ...category, image: `https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=85` })))

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 480%22%3E%3Crect width=%22640%22 height=%22480%22 fill=%22%23f5f5f5%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:py-16">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <h2 class="text-2xl font-black uppercase sm:text-3xl">Kategorilere Göz At</h2>
      <div class="flex border-b border-neutral-300" role="tablist" aria-label="Cinsiyet seçimi">
        <button v-for="option in ['Kadın', 'Erkek']" :key="option" type="button" role="tab" :aria-selected="gender === option" class="px-4 py-2 text-xs font-bold uppercase" :class="gender === option ? 'border-b-2 border-black' : 'text-neutral-500'" @click="gender = option">{{ option }}</button>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <RouterLink v-for="category in visibleCategories" :key="category.id" :to="{ path: `/kategori/${category.slug}`, query: { gender } }" class="group relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img :src="category.image" :alt="category.name" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" @error="handleImageError" />
        <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-sm font-black uppercase text-white">{{ category.name }}</span>
      </RouterLink>
    </div>
  </section>
</template>