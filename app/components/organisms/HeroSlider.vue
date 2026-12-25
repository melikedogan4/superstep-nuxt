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
  <section class="mx-auto max-w-[1440px] space-y-8 px-6 pt-3 sm:space-y-9 sm:px-9 sm:pt-4 lg:space-y-4 lg:px-8 lg:pt-1">
    <RouterLink
      to="/kampanyalar"
      class="block overflow-hidden rounded-xl bg-[#d6001c] sm:rounded-2xl"
      aria-label="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
    >
      <img
        src="/images/catalog/home-hero-yilsonu.gif"
        width="2204"
        height="728"
        fetchpriority="high"
        alt="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
        class="block h-auto w-full"
      />
    </RouterLink>

    <div class="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 min-[480px]:grid min-[480px]:grid-cols-[1fr_2fr_1fr] min-[480px]:gap-2.5 min-[480px]:overflow-visible min-[480px]:pb-0 sm:gap-3 lg:gap-4">
      <RouterLink
        v-for="(card, idx) in promoCards"
        :key="card.brand"
        :to="card.to"
        class="group relative block h-[270px] shrink-0 overflow-hidden rounded-xl bg-[#d6001c] min-[480px]:h-auto min-[480px]:w-auto sm:rounded-2xl"
        :class="[idx === 1 ? 'w-[78vw]' : 'w-[58vw]', card.ratioClass]"
      >
        <img
          :src="card.image"
          :alt="`${card.brand} ${card.subtitle}`"
          class="block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div class="pointer-events-none absolute inset-x-1.5 bottom-[7%] flex flex-col items-center text-center sm:inset-x-2.5 sm:bottom-[8%] lg:inset-x-3 lg:bottom-[9%]">
          <p class="text-[9.5px] font-semibold leading-tight text-white drop-shadow-sm sm:text-[10.5px] md:text-[11px] lg:text-xs">
            {{ card.subtitle }}
          </p>
          <h3 class="mt-0.5 text-base font-bold leading-none text-white drop-shadow-sm sm:mt-1 sm:text-lg md:text-2xl lg:text-[28px]">
            {{ card.brand }}
          </h3>
          <span class="mt-2 inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-neutral-900 shadow-sm transition-transform duration-300 group-hover:scale-105 sm:mt-2.5 sm:px-4 sm:py-1.5 sm:text-[11px] md:px-5 md:py-2 md:text-xs lg:mt-3 lg:px-7 lg:py-2.5 lg:text-sm">
            {{ card.cta }}
          </span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
