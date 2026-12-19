<script setup lang="ts">
interface FeaturedBrand {
  label: string
  slug: string
  image: string
}

const brands: FeaturedBrand[] = [
  { label: 'Nike', slug: 'nike', image: 'photo-1542291026-7eec264c27ff' },
  { label: 'adidas Originals', slug: 'adidas', image: 'photo-1608231387042-66d1773070a5' },
  { label: 'New Balance 9060', slug: 'new-balance', image: 'photo-1552346154-21d32810aba3' },
  { label: 'Puma Speedcat', slug: 'puma', image: 'photo-1600185365926-3a2ce3cdb9eb' },
  { label: 'Converse', slug: 'converse', image: 'photo-1495555961986-6d4c1ecb7be3' },
  { label: 'Vans', slug: 'vans', image: 'photo-1525966222134-fcfa99b8ae77' },
  { label: 'Lacoste', slug: 'lacoste', image: 'photo-1549298916-b41d501d3772' },
  { label: 'UGG', slug: 'ugg', image: 'photo-1520256862855-398228c41684' },
]

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 500%22%3E%3Crect width=%22400%22 height=%22500%22 fill=%22%23eeeeee%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:py-16">
    <h2 class="mb-6 text-2xl font-black uppercase sm:text-3xl">Öne Çıkan Markalar & Koleksiyonlar</h2>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
      <RouterLink v-for="brand in brands" :key="brand.label" :to="`/marka/${brand.slug}`" class="group relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <img :src="`https://images.unsplash.com/${brand.image}?auto=format&fit=crop&w=700&q=80`" :alt="brand.label" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" @error="handleImageError" />
        <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-10 text-xs font-black uppercase text-white">{{ brand.label }}</span>
      </RouterLink>
    </div>
  </section>
</template>