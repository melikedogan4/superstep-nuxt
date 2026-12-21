<script setup lang="ts">
interface PromoCard {
  subtitle: string
  brand: string
  cta: string
  to: string
  image: string
  ratioClass: string
}

const promoCards: PromoCard[] = [
  {
    subtitle: "Seçili ürünlerde Sepette %50'ye varan indirim",
    brand: 'adidas',
    cta: 'Alışverişe Başla',
    to: '/marka/adidas',
    image: '/images/catalog/home-promo-adidas.jpg',
    ratioClass: 'aspect-[392/654]',
  },
  {
    subtitle: 'İndirimlere Ek Sepette %15 İndirim',
    brand: 'Puma',
    cta: 'Alışverişe Başla',
    to: '/marka/puma',
    image: '/images/catalog/home-promo-puma.jpg',
    ratioClass: 'aspect-[784/654]',
  },
  {
    subtitle: 'İndirimlere Ek Sepette %15 İndirim',
    brand: 'Vans',
    cta: 'Alışverişe Başla',
    to: '/marka/vans',
    image: '/images/catalog/home-promo-vans.jpg',
    ratioClass: 'aspect-[392/654]',
  },
]
</script>

<template>
  <section class="mx-auto max-w-[1440px] space-y-4 px-5 pt-4 sm:px-8 sm:pt-6">
    <RouterLink
      to="/kampanyalar"
      class="block overflow-hidden rounded-2xl bg-[#d6001c]"
      aria-label="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
    >
      <img
        src="/images/catalog/home-hero-yilsonu.gif"
        alt="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
        class="block h-auto w-full"
      />
    </RouterLink>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr_1fr]">
      <RouterLink
        v-for="card in promoCards"
        :key="card.brand"
        :to="card.to"
        class="group relative block overflow-hidden rounded-2xl bg-[#d6001c]"
        :class="card.ratioClass"
      >
        <img
          :src="card.image"
          :alt="`${card.brand} ${card.subtitle}`"
          class="block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div class="pointer-events-none absolute inset-x-3 bottom-[8%] flex flex-col items-center text-center sm:bottom-[9%]">
          <p class="text-[11px] font-semibold leading-tight text-white drop-shadow-sm lg:text-xs">
            {{ card.subtitle }}
          </p>
          <h3 class="mt-1 text-2xl font-bold leading-none text-white drop-shadow-sm lg:text-[28px]">
            {{ card.brand }}
          </h3>
          <span class="mt-3 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-neutral-900 shadow-sm transition-transform duration-300 group-hover:scale-105 lg:px-7 lg:py-2.5 lg:text-sm">
            {{ card.cta }}
          </span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
