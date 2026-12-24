import fs from 'node:fs'
import path from 'node:path'

function replaceExact(src, target, replacement, label) {
  if (!src.includes(target)) {
    throw new Error(`Eslesme bulunamadi: ${label}`)
  }
  return src.replace(target, replacement)
}

// 1) HeroSlider.vue -> Ust bosluk, yan kenar boslugu, afis-kart arasi ve kartlar arasi bosluk
{
  const file = path.resolve('app/components/organisms/HeroSlider.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-3 px-3 pt-1 sm:space-y-4 sm:px-5 lg:px-8 lg:pt-1"',
    'class="mx-auto max-w-[1440px] space-y-5 px-5 pt-3 sm:space-y-7 sm:px-8 sm:pt-4 lg:space-y-4 lg:px-8 lg:pt-1"',
    'HeroSlider outer spacing'
  )

  src = replaceExact(
    src,
    'class="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 min-[480px]:grid min-[480px]:grid-cols-[1fr_2fr_1fr] min-[480px]:gap-2.5 min-[480px]:overflow-visible min-[480px]:pb-0 sm:gap-3 lg:gap-4"',
    'class="no-scrollbar flex gap-3.5 overflow-x-auto pb-1 min-[480px]:grid min-[480px]:grid-cols-[1fr_2fr_1fr] min-[480px]:gap-3.5 min-[480px]:overflow-visible min-[480px]:pb-0 sm:gap-4 lg:gap-4"',
    'HeroSlider 3-card gap'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: HeroSlider.vue bosluklari guncellendi.')
}

// 2) app/pages/index.vue -> 3'lu kartlar ile Lacoste arasi ve tum afislerin dikey/yatay bosluklari
{
  const file = path.resolve('app/pages/index.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-3 px-3 pt-2 sm:space-y-4 sm:px-5 lg:space-y-5 lg:px-8 lg:pt-1"',
    'class="mx-auto max-w-[1440px] space-y-6 px-5 pt-6 sm:space-y-7 sm:px-8 sm:pt-7 lg:space-y-5 lg:px-8 lg:pt-1"',
    'index.vue section 2 spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-3 px-3 pt-6 sm:space-y-4 sm:px-5 lg:space-y-5 lg:px-8 lg:pt-8"',
    'class="mx-auto max-w-[1440px] space-y-6 px-5 pt-8 sm:space-y-7 sm:px-8 sm:pt-9 lg:space-y-5 lg:px-8 lg:pt-8"',
    'index.vue section 4 spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-3 pb-4 sm:px-5 lg:px-8"',
    'class="mx-auto max-w-[1440px] px-5 pb-6 pt-2 sm:px-8 lg:px-8 lg:pb-4 lg:pt-0"',
    'index.vue newdrop spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-3 pt-2 sm:px-5 lg:px-8"',
    'class="mx-auto max-w-[1440px] px-5 pt-4 sm:px-8 sm:pt-5 lg:px-8 lg:pt-2"',
    'index.vue bottomHighlights section spacing'
  )

  src = replaceExact(
    src,
    'class="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 sm:gap-3.5 lg:gap-4"',
    'class="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-3 sm:gap-4 lg:gap-4"',
    'index.vue bottomHighlights gap'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: app/pages/index.vue bosluklari guncellendi.')
}

// 3) Diger ana sayfa vitrinlerinin yan bosluklarini AppHeader ile hizala
const sectionSpacingFixes = [
  [
    'app/components/organisms/ShopTheLookSection.vue',
    'class="mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-8"',
    'class="mx-auto max-w-[1440px] px-5 sm:px-8"',
  ],
  [
    'app/components/organisms/BrandShowcase.vue',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-12"',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-12"',
  ],
  [
    'app/components/organisms/TrendCollectionsSection.vue',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-14"',
  ],
  [
    'app/components/organisms/CategoryStrip.vue',
    'class="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-14"',
  ],
]

for (const [relPath, target, replacement] of sectionSpacingFixes) {
  const file = path.resolve(relPath)
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  src = replaceExact(src, target, replacement, relPath)
  fs.writeFileSync(file, src, 'utf8')
  console.log(`OK: ${relPath} bosluklari guncellendi.`)
}

console.log('TAMAM: Mobil ve tablet bosluklari gercek siteyle esitlendi.')
