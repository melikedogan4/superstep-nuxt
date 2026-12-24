import fs from 'node:fs'
import path from 'node:path'

function replaceExact(src, target, replacement, label) {
  if (!src.includes(target)) {
    throw new Error(`Eslesme bulunamadi: ${label}`)
  }
  return src.replace(target, replacement)
}

// 1) AppHeader.vue -> Mobil/tablette ust marka seridini gizle, hamburgeri xl'ye kadar ac
{
  const file = path.resolve('app/components/organisms/AppHeader.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto hidden max-w-[1440px] items-center justify-between bg-white px-4 pb-0.5 pt-2 text-[11px] font-medium text-neutral-800 sm:flex sm:px-8"',
    'class="mx-auto hidden max-w-[1440px] items-center justify-between bg-white px-4 pb-0.5 pt-2 text-[11px] font-medium text-neutral-800 xl:flex xl:px-8"',
    'AppHeader top brand bar'
  )

  src = replaceExact(
    src,
    'class="grid size-10 shrink-0 place-items-center md:hidden"',
    'class="grid size-10 shrink-0 place-items-center xl:hidden"',
    'AppHeader hamburger button'
  )

  src = replaceExact(
    src,
    'class="block h-[27px] w-auto object-contain object-left"',
    'class="block h-[21px] w-auto object-contain object-left sm:h-[23px] xl:h-[27px]"',
    'AppHeader main logo size'
  )

  src = replaceExact(
    src,
    'class="w-[310px] rounded-2xl border border-neutral-100 bg-white p-5 shadow-[0_10px_34px_rgba(0,0,0,0.12)]"',
    'class="w-[280px] sm:w-[310px] rounded-2xl border border-neutral-100 bg-white p-5 shadow-[0_10px_34px_rgba(0,0,0,0.12)]"',
    'AppHeader account dropdown width'
  )

  src = replaceExact(
    src,
    'class="w-[370px] rounded-2xl border border-neutral-100 bg-white p-6 shadow-[0_10px_34px_rgba(0,0,0,0.12)]"',
    'class="w-[370px] max-w-[calc(100vw-24px)] rounded-2xl border border-neutral-100 bg-white p-6 shadow-[0_10px_34px_rgba(0,0,0,0.12)]"',
    'AppHeader cart dropdown width'
  )

  const mobileDrawerRe = /<div v-if="menuOpen" class="fixed inset-0 z-50 bg-black\/40 md:hidden"[\s\S]*?<\/nav><\/div>/
  if (!mobileDrawerRe.test(src)) {
    throw new Error('Eslesme bulunamadi: AppHeader mobile drawer')
  }
  const newDrawer = `<div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/40 xl:hidden" @click.self="menuOpen = false">
      <nav class="flex h-full w-[min(86vw,360px)] flex-col overflow-y-auto bg-white p-5" aria-label="Mobil menü">
        <div class="mb-5 flex items-center justify-between border-b border-neutral-100 pb-4">
          <RouterLink :to="logoTo" class="text-xl font-black" @click="menuOpen = false">{{ logoLabel }}</RouterLink>
          <button type="button" class="grid size-10 place-items-center" aria-label="Menüyü kapat" @click="menuOpen = false">
            <X :size="22" />
          </button>
        </div>

        <div class="mb-4 grid grid-cols-2 gap-2">
          <RouterLink to="/" class="flex h-9 items-center justify-center rounded-full border border-neutral-200 bg-[#f7f7f7] px-3" @click="menuOpen = false">
            <img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="h-[13px] w-auto object-contain" />
          </RouterLink>
          <RouterLink to="/superkids" class="flex h-9 items-center justify-center rounded-full border border-neutral-200 bg-[#f7f7f7] px-3" @click="menuOpen = false">
            <img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-[15px] w-auto object-contain" />
          </RouterLink>
          <RouterLink to="/house-of-superstep" class="flex h-9 items-center justify-center rounded-full border border-neutral-200 bg-[#f7f7f7] px-3" @click="menuOpen = false">
            <img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="h-[13px] w-auto object-contain" />
          </RouterLink>
          <RouterLink to="/heartbeat" class="flex h-9 items-center justify-center rounded-full border border-neutral-200 bg-[#f7f7f7] px-3" @click="menuOpen = false">
            <img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="h-[13px] w-auto object-contain" />
          </RouterLink>
        </div>

        <div class="flex-1">
          <RouterLink
            v-for="link in links"
            :key="link.label"
            :to="link.to"
            class="block border-b border-neutral-200 py-3.5 text-sm font-medium"
            :class="link.sale ? 'text-rose-600' : 'text-neutral-900'"
            @click="menuOpen = false"
          >
            {{ link.label.toLocaleUpperCase('tr-TR') }}
          </RouterLink>
        </div>

        <div class="mt-5 flex items-center gap-4 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-700">
          <RouterLink to="/magazalar" class="hover:text-black" @click="menuOpen = false">Mağazalar</RouterLink>
          <span class="text-neutral-300">|</span>
          <RouterLink to="/sss" class="hover:text-black" @click="menuOpen = false">Yardım &amp; Destek</RouterLink>
        </div>
      </nav>
    </div>`
  src = src.replace(mobileDrawerRe, newDrawer)

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: AppHeader.vue guncellendi.')
}

// 2) HeroSlider.vue -> 3'lu adidas/Puma/Vans kartlari tablette yan yana [1fr_2fr_1fr], dar telefonda kompakt yatay serit
{
  const file = path.resolve('app/components/organisms/HeroSlider.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  // Eger ratioClass icinde md:aspect- varsa tablette (480px+) de calismasi icin ac
  src = src.replace(/md:(aspect-\[[^\]]+\])/g, 'min-[480px]:$1')

  const templateRe = /<template>[\s\S]*?<\/template>/
  const newTemplate = `<template>
  <section class="mx-auto max-w-[1440px] space-y-3 px-3 pt-1 sm:space-y-4 sm:px-5 lg:px-8 lg:pt-1">
    <RouterLink
      to="/kampanyalar"
      class="block overflow-hidden rounded-xl bg-[#d6001c] sm:rounded-2xl"
      aria-label="Yıl Sonu İndirimleri Sepette %50'ye Varan İndirim"
    >
      <img
        src="/images/catalog/home-hero-yilsonu.gif"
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
          :alt="\`\${card.brand} \${card.subtitle}\`"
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
</template>`

  if (!templateRe.test(src)) throw new Error('HeroSlider template bulunamadi')
  src = src.replace(templateRe, newTemplate)

  if (!src.includes('.no-scrollbar')) {
    src += `\n<style scoped>\n.no-scrollbar::-webkit-scrollbar { display: none; }\n.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }\n</style>\n`
  }

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: HeroSlider.vue guncellendi.')
}

// 3) ShopTheLookSection.vue -> Tablet/mobilde kart orani ve kaydirma okları
{
  const file = path.resolve('app/components/organisms/ShopTheLookSection.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 sm:px-8"',
    'class="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-8"',
    'ShopTheLook container padding'
  )
  src = replaceExact(
    src,
    'w-[78vw] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[calc((100%-16px)/2.15)] lg:w-[calc((100%-32px)/2.45)]',
    'w-[72vw] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:w-[calc((100%-24px)/2.25)] lg:w-[calc((100%-32px)/2.45)]',
    'ShopTheLook card width'
  )
  src = src.replace(/md:grid"/g, 'sm:grid"')

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: ShopTheLookSection.vue guncellendi.')
}

// 4) BrandShowcase.vue -> Tablet/mobilde 3.35'lu gorunum + typo duzeltmesi + oklar
{
  const file = path.resolve('app/components/organisms/BrandShowcase.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-12"',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-12"',
    'BrandShowcase section padding'
  )
  src = replaceExact(
    src,
    'class="group block w-[58vw] shrink-0 sm:w-[calc((100%-32px)/3.2)] lg:w-[calc((100%-64px)/4.45)]"',
    'class="group block w-[45vw] shrink-0 sm:w-[calc((100%-36px)/3.35)] lg:w-[calc((100%-64px)/4.45)]"',
    'BrandShowcase card width'
  )
  src = replaceExact(
    src,
    'class="mt-3 text-center text-[15px] font-bold tracking-tight text-neutral-950 sm:text-[18px]"',
    'class="mt-2.5 text-center text-[13px] font-bold tracking-tight text-neutral-950 sm:mt-3 sm:text-[15px] lg:text-[18px]"',
    'BrandShowcase caption'
  )
  src = src.replace('shadow-mdtransition-colors', 'shadow-md transition-colors')
  src = src.replace(/md:grid"/g, 'sm:grid"')

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: BrandShowcase.vue guncellendi.')
}

// 5) TrendCollectionsSection.vue -> Tablette solda baslik/CTA + sagda 2 buyuk kart ve kare ok
{
  const file = path.resolve('app/components/organisms/TrendCollectionsSection.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-14"',
    'TrendCollections section padding'
  )
  src = replaceExact(
    src,
    'class="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-[260px_minmax(0,1fr)]"',
    'class="mt-6 grid grid-cols-1 items-center gap-6 sm:mt-8 sm:grid-cols-[195px_minmax(0,1fr)] md:grid-cols-[225px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)]"',
    'TrendCollections bottom grid'
  )
  src = replaceExact(
    src,
    '<div class="grid grid-cols-2 gap-4 sm:grid-cols-4">',
    '<div class="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth pb-1 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0">',
    'TrendCollections cards container'
  )
  src = replaceExact(
    src,
    'class="group block"',
    'class="group block w-[56vw] shrink-0 sm:w-[calc((100%-14px)/2)] lg:w-auto"',
    'TrendCollections card sizing'
  )
  src = replaceExact(
    src,
    'class="absolute right-2 top-[38%] hidden size-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-transform hover:scale-105 sm:flex"',
    'class="absolute right-2 top-[38%] flex size-9 cursor-pointer items-center justify-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md transition-transform hover:scale-105 lg:rounded-full"',
    'TrendCollections next button'
  )

  if (!src.includes('.no-scrollbar')) {
    src += `\n<style scoped>\n.no-scrollbar::-webkit-scrollbar { display: none; }\n.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }\n</style>\n`
  }

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: TrendCollectionsSection.vue guncellendi.')
}

// 6) CategoryStrip.vue -> Mobil/tablette yatay kaydirmali 3.5'lu serit + sag ok (masaustu 6'li grid ayni)
{
  const file = path.resolve('app/components/organisms/CategoryStrip.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  if (!src.includes('catTrackRef')) {
    const scriptOpen = '<script setup lang="ts">'
    if (!src.includes(scriptOpen)) throw new Error('CategoryStrip script tag bulunamadi')
    src = src.replace(
      scriptOpen,
      `${scriptOpen}\nimport { ref as vueRef } from 'vue'\nconst catTrackRef = vueRef<HTMLElement | null>(null)\nfunction scrollCategoriesRight(): void {\n  const el = catTrackRef.value\n  if (!el) return\n  el.scrollBy({ left: Math.max(240, Math.floor(el.clientWidth * 0.7)), behavior: 'smooth' })\n}`
    )
  }

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-14"',
    'CategoryStrip section padding'
  )

  src = replaceExact(
    src,
    `<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      <RouterLink
        v-for="category in visibleCategories"
        :key="category.id"
        :to="{ path: \`/kategori/\${category.slug}\`, query: { gender } }"
        class="group block"
      >`,
    `<div class="relative">
      <div
        ref="catTrackRef"
        class="no-scrollbar flex gap-3.5 overflow-x-auto scroll-smooth pb-1 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0"
      >
      <RouterLink
        v-for="category in visibleCategories"
        :key="category.id"
        :to="{ path: \`/kategori/\${category.slug}\`, query: { gender } }"
        class="group block w-[42vw] shrink-0 sm:w-[calc((100%-36px)/3.35)] lg:w-auto"
      >`,
    'CategoryStrip track wrapper'
  )

  src = replaceExact(
    src,
    `        <p class="mt-3 text-center text-sm font-bold text-neutral-900">{{ category.name }}</p>
      </RouterLink>
    </div>`,
    `        <p class="mt-3 text-center text-sm font-bold text-neutral-900">{{ category.name }}</p>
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
    </div>`,
    'CategoryStrip closing and arrow'
  )

  if (!src.includes('.no-scrollbar')) {
    src += `\n<style scoped>\n.no-scrollbar::-webkit-scrollbar { display: none; }\n.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }\n</style>\n`
  }

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: CategoryStrip.vue guncellendi.')
}

// 7) app/pages/index.vue -> Mobil/tablet padding, 3'lu alt kartlar ve 4'lu marka seridinde yatay cizgili tek sutun
{
  const file = path.resolve('app/pages/index.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-5 px-5 pt-1 sm:px-8"',
    'class="mx-auto max-w-[1440px] space-y-3 px-3 pt-2 sm:space-y-4 sm:px-5 lg:space-y-5 lg:px-8 lg:pt-1"',
    'index.vue section 2 banners'
  )
  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-5 px-5 pt-8 sm:px-8"',
    'class="mx-auto max-w-[1440px] space-y-3 px-3 pt-6 sm:space-y-4 sm:px-5 lg:space-y-5 lg:px-8 lg:pt-8"',
    'index.vue section 4 banners'
  )
  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 pb-4 sm:px-8"',
    'class="mx-auto max-w-[1440px] px-3 pb-4 sm:px-5 lg:px-8"',
    'index.vue newdrop banner'
  )
  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 pt-2 sm:px-8"',
    'class="mx-auto max-w-[1440px] px-3 pt-2 sm:px-5 lg:px-8"',
    'index.vue bottomHighlights section'
  )
  src = replaceExact(
    src,
    'class="grid grid-cols-1 gap-4 md:grid-cols-3"',
    'class="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 sm:gap-3.5 lg:gap-4"',
    'index.vue bottomHighlights grid'
  )
  src = replaceExact(
    src,
    'class="pointer-events-none absolute inset-x-0 bottom-5 text-center text-2xl font-bold text-white drop-shadow-sm lg:bottom-7 lg:text-[26px]"',
    'class="pointer-events-none absolute inset-x-0 bottom-3.5 text-center text-lg font-bold text-white drop-shadow-sm min-[480px]:text-base sm:bottom-4 sm:text-xl md:text-2xl lg:bottom-7 lg:text-[26px]"',
    'index.vue bottomHighlights label'
  )
  src = replaceExact(
    src,
    'class="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-10 text-center sm:grid-cols-3 sm:px-8"',
    'class="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-8 text-center sm:grid-cols-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8 lg:py-10"',
    'index.vue trust grid'
  )
  src = replaceExact(
    src,
    'class="text-lg font-bold text-neutral-950"',
    'class="text-[15px] font-bold text-neutral-950 sm:text-base lg:text-lg"',
    'index.vue trust title'
  )
  src = replaceExact(
    src,
    'class="mt-2 max-w-[245px] text-[13px] leading-5 text-neutral-700"',
    'class="mt-2 max-w-[245px] text-[12px] leading-5 text-neutral-700 lg:text-[13px]"',
    'index.vue trust detail'
  )
  src = replaceExact(
    src,
    'class="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200"',
    'class="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-neutral-200 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0"',
    'index.vue 4-brand strip grid'
  )
  src = src.replace(
    /class="flex flex-col items-center justify-center px-6 py-2 text-center transition-opacity hover:opacity-80"/g,
    'class="flex flex-col items-center justify-center px-6 py-7 text-center transition-opacity hover:opacity-80 first:pt-2 last:pb-2 lg:py-2"'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: app/pages/index.vue guncellendi.')
}

// 8) AppFooter.vue -> Mobil/tablette + / - akordeon, masaustunde ayni 5 sutun
{
  const file = path.resolve('app/components/organisms/AppFooter.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  if (!src.includes('openGroups')) {
    src = replaceExact(
      src,
      "const selectedCountry = ref<string>('TR')",
      `const selectedCountry = ref<string>('TR')\nconst openGroups = ref<Record<string, boolean>>({})\n\nfunction toggleGroup(title: string): void {\n  openGroups.value[title] = !openGroups.value[title]\n}`,
      'AppFooter accordion state'
    )
  }

  src = replaceExact(
    src,
    `      <!-- Ust 5 Sutun -->
      <div class="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        <div v-for="group in groups" :key="group.title">
          <h2 class="mb-5 text-[15px] font-bold text-white">{{ group.title }}</h2>
          <ul class="space-y-2.5">`,
    `      <!-- Ust 5 Sutun (mobil/tablette akordeon, masaustunde 5 sutun) -->
      <div class="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-10 lg:divide-y-0">
        <div v-for="group in groups" :key="group.title">
          <button
            type="button"
            class="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[15px] font-medium text-white lg:hidden"
            :aria-expanded="Boolean(openGroups[group.title])"
            @click="toggleGroup(group.title)"
          >
            <span>{{ group.title }}</span>
            <span class="text-xl font-light leading-none text-white/90">{{ openGroups[group.title] ? '−' : '+' }}</span>
          </button>

          <h2 class="mb-5 hidden text-[15px] font-bold text-white lg:block">{{ group.title }}</h2>

          <div :class="openGroups[group.title] ? 'block pb-5' : 'hidden lg:block'">
          <ul class="space-y-2.5">`,
    'AppFooter accordion opening'
  )

  src = replaceExact(
    src,
    `              <span class="mt-0.5 text-[7.5px] font-bold tracking-tight text-[#b91c1c]">
                ETBİS'e Kayıtlıdır.
              </span>
            </div>
          </div>
        </div>
      </div>`,
    `              <span class="mt-0.5 text-[7.5px] font-bold tracking-tight text-[#b91c1c]">
                ETBİS'e Kayıtlıdır.
              </span>
            </div>
          </div>
          </div>
        </div>
      </div>`,
    'AppFooter accordion closing'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: AppFooter.vue guncellendi.')
}

console.log('TAMAM: Tum mobil ve tablet responsive duzenlemeleri uygulandi.')
