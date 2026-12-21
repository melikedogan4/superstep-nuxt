<script setup lang="ts">
interface FeaturedBrand {
  label: string
  subtitle: string
  slug: string
  image: string
}

const brands: FeaturedBrand[] = [
  { label: 'Nike', subtitle: "Seçili Modeller", slug: 'nike', image: '/images/catalog/nike-af1-beyaz.jpg' },
  { label: 'adidas Originals', subtitle: "%50'ye Varan İndirim", slug: 'adidas', image: '/images/catalog/adidas-samba-beyaz.jpg' },
  { label: 'New Balance', subtitle: 'Trend Koleksiyon', slug: 'new-balance', image: '/images/catalog/nb-9060-gri.jpg' },
  { label: 'Puma', subtitle: "%50'ye Varan İndirim", slug: 'puma', image: '/images/catalog/puma-speedcat-kirmizi.jpg' },
  { label: 'Vans', subtitle: "%50'ye Varan İndirim", slug: 'vans', image: '/images/catalog/vans-krem.jpg' },
  { label: 'Converse', subtitle: "%40'a Varan İndirim", slug: 'converse', image: '/images/catalog/converse-siyah.jpg' },
  { label: 'Lacoste', subtitle: 'Avantajlı Fiyatlar', slug: 'lacoste', image: '/images/catalog/lacoste-backcourt.jpg' },
  { label: 'UGG', subtitle: 'Kış Koleksiyonu', slug: 'ugg', image: '/images/catalog/ugg-ultra-mini.jpg' },
]

const fallbackImage = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 400%22%3E%3Crect width=%22400%22 height=%22400%22 fill=%22%23f5f5f5%22/%3E%3C/svg%3E'

function handleImageError(event: Event): void {
  const target = event.currentTarget
  if (target instanceof HTMLImageElement) target.src = fallbackImage
}
</script>

<template>
  <section class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14">
    <h2 class="mb-6 text-2xl font-black sm:text-3xl">İndirimli Markalar</h2>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
      <RouterLink
        v-for="brand in brands"
        :key="brand.label"
        :to="`/marka/${brand.slug}`"
        class="group block"
      >
        <div class="aspect-square overflow-hidden rounded-xl bg-[#f5f5f5] p-3">
          <img
            :src="brand.image"
            :alt="brand.label"
            class="size-full object-contain transition-transform duration-500 group-hover:scale-105"
            @error="handleImageError"
          />
        </div>
        <p class="mt-2.5 text-center text-xs font-black uppercase text-neutral-900">{{ brand.label }}</p>
        <p class="mt-0.5 text-center text-[11px] font-medium text-neutral-500">{{ brand.subtitle }}</p>
      </RouterLink>
    </div>
  </section>
</template>
