import fs from 'node:fs'
import path from 'node:path'

function replaceExact(src, target, replacement, label) {
  if (!src.includes(target)) {
    throw new Error(`Eslesme bulunamadi: ${label}`)
  }
  return src.replace(target, replacement)
}

// 1) HeroSlider.vue -> Ust afis ile 3'lu kartlar arasi dikey bosluk + 3 kart arasi yatay bosluk + kenar hizasi
{
  const file = path.resolve('app/components/organisms/HeroSlider.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-5 px-5 pt-3 sm:space-y-7 sm:px-8 sm:pt-4 lg:space-y-4 lg:px-8 lg:pt-1"',
    'class="mx-auto max-w-[1440px] space-y-8 px-6 pt-3 sm:space-y-9 sm:px-9 sm:pt-4 lg:space-y-4 lg:px-8 lg:pt-1"',
    'HeroSlider outer spacing'
  )

  src = replaceExact(
    src,
    'class="no-scrollbar flex gap-3.5 overflow-x-auto pb-1 min-[480px]:grid min-[480px]:grid-cols-[1fr_2fr_1fr] min-[480px]:gap-3.5 min-[480px]:overflow-visible min-[480px]:pb-0 sm:gap-4 lg:gap-4"',
    'class="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 min-[480px]:grid min-[480px]:grid-cols-[1fr_2fr_1fr] min-[480px]:gap-2.5 min-[480px]:overflow-visible min-[480px]:pb-0 sm:gap-3 lg:gap-4"',
    'HeroSlider 3-card gap'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: HeroSlider.vue araliklari guncellendi.')
}

// 2) app/pages/index.vue -> 3'lu kartlar ile Lacoste arasi (pt-16 sm:pt-20) ve afis araliklari
{
  const file = path.resolve('app/pages/index.vue')
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-6 px-5 pt-6 sm:space-y-7 sm:px-8 sm:pt-7 lg:space-y-5 lg:px-8 lg:pt-1"',
    'class="mx-auto max-w-[1440px] space-y-9 px-6 pt-16 sm:space-y-11 sm:px-9 sm:pt-20 lg:space-y-5 lg:px-8 lg:pt-1"',
    'index.vue Lacoste section spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] space-y-6 px-5 pt-8 sm:space-y-7 sm:px-8 sm:pt-9 lg:space-y-5 lg:px-8 lg:pt-8"',
    'class="mx-auto max-w-[1440px] space-y-9 px-6 pt-12 sm:space-y-10 sm:px-9 sm:pt-14 lg:space-y-5 lg:px-8 lg:pt-8"',
    'index.vue APP15/SuperKids section spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 pb-6 pt-2 sm:px-8 lg:px-8 lg:pb-4 lg:pt-0"',
    'class="mx-auto max-w-[1440px] px-6 pb-8 pt-4 sm:px-9 sm:pb-10 lg:px-8 lg:pb-4 lg:pt-0"',
    'index.vue newdrop spacing'
  )

  src = replaceExact(
    src,
    'class="mx-auto max-w-[1440px] px-5 pt-4 sm:px-8 sm:pt-5 lg:px-8 lg:pt-2"',
    'class="mx-auto max-w-[1440px] px-6 pt-6 sm:px-9 sm:pt-8 lg:px-8 lg:pt-2"',
    'index.vue bottomHighlights spacing'
  )

  fs.writeFileSync(file, src, 'utf8')
  console.log('OK: app/pages/index.vue araliklari guncellendi.')
}

// 3) Diger vitrinlerin yan kenar bosluklarini ayni hizaya (px-6 sm:px-9) al
const sideAlignFixes = [
  [
    'app/components/organisms/ShopTheLookSection.vue',
    'class="mx-auto max-w-[1440px] px-5 sm:px-8"',
    'class="mx-auto max-w-[1440px] px-6 sm:px-9 lg:px-8"',
  ],
  [
    'app/components/organisms/BrandShowcase.vue',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-12"',
    'class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-12"',
  ],
  [
    'app/components/organisms/TrendCollectionsSection.vue',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-14"',
  ],
  [
    'app/components/organisms/CategoryStrip.vue',
    'class="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-8 lg:py-14"',
    'class="mx-auto max-w-[1440px] px-6 py-10 sm:px-9 lg:px-8 lg:py-14"',
  ],
]

for (const [relPath, target, replacement] of sideAlignFixes) {
  const file = path.resolve(relPath)
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  src = replaceExact(src, target, replacement, relPath)
  fs.writeFileSync(file, src, 'utf8')
  console.log(`OK: ${relPath} kenar bosluklari guncellendi.`)
}

console.log('TAMAM: Lacoste ve tum mobil/tablet araliklari guncellendi.')
