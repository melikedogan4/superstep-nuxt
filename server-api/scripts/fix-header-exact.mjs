import fs from 'node:fs'
import path from 'node:path'

const brandDir = path.resolve('public/images/brands')
fs.mkdirSync(brandDir, { recursive: true })

// Gercek 128x28 ana SuperStep SVG logosunu indir (basarisiz olursa mevcut logo-superstep.svg kullanilir)
let mainSuperstepLogo = '/images/brands/logo-superstep.svg'
try {
  const res = await fetch('https://www.superstep.com.tr/logo.svg', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/',
    },
  })
  if (res.ok) {
    const svg = await res.text()
    if (/<svg[\s>]/i.test(svg)) {
      fs.writeFileSync(path.join(brandDir, 'logo-superstep-main.svg'), svg, 'utf8')
      mainSuperstepLogo = '/images/brands/logo-superstep-main.svg'
      console.log('OK: Ana SuperStep logosu indirildi -> public/images/brands/logo-superstep-main.svg')
    }
  }
} catch {
  // mevcut logo-superstep.svg ile devam et
}

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let src = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

// 1) Ust marka gecis cubugunu gercek sitedeki gri hap + 4 gercek logo + max-w-[1440px] hizasina getir
const switcherRe =
  /<div class="hidden min-h-9 items-center justify-between bg-white[^>]*>[\s\S]*?aria-label="Yardım bağlantıları"[\s\S]*?<\/div>/

if (!switcherRe.test(src)) {
  throw new Error('Ust marka gecis cubugu bulunamadi — hicbir degisiklik yapilmadi.')
}

const newSwitcher = `<div class="mx-auto hidden max-w-[1440px] items-center justify-between bg-white px-4 pb-1 pt-2.5 text-[11px] font-medium text-neutral-800 sm:flex sm:px-8">
      <nav class="inline-flex items-center gap-1 rounded-full bg-[#f5f5f5] p-1" aria-label="Grup markaları">
        <RouterLink to="/" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'superstep' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="h-[13px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/superkids" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'kids' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-[16px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/house-of-superstep" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'house' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="h-[14px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/heartbeat" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'heartbeat' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="h-[14px] w-auto object-contain" /></RouterLink>
      </nav>
      <nav class="flex items-center gap-4 text-[11px] text-neutral-700" aria-label="Yardım bağlantıları"><RouterLink to="/magazalar" class="hover:text-black">Mağazalar</RouterLink><span class="text-neutral-300">|</span><RouterLink to="/sss" class="hover:text-black">Yardım & Destek</RouterLink></nav>
    </div>`

src = src.replace(switcherRe, newSwitcher)

// 2) Ana header satirini kompakt hale getir (banner ile logo arasi bosluk gercek siteyle eslesir)
src = src.replace(
  `<div class="mx-auto flex min-h-[76px] max-w-[1440px] items-center gap-2 px-4 sm:px-7">`,
  `<div class="mx-auto flex min-h-[56px] max-w-[1440px] items-center gap-2 px-4 sm:px-8">`
)

// 3) House of SuperStep (21px) ve SuperStep (27px) ana logolarini birebir boyuta getir
src = src.replace(
  /<template v-else-if="channel === 'house'">[\s\S]*?<\/template>/,
  `<template v-else-if="channel === 'house'"><img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="block h-[21px] w-auto object-contain object-left" /></template>`
)

src = src.replace(
  /<template v-else><img src="\/images\/brands\/logo-superstep[^"]*" alt="SuperStep"[^>]*\/><\/template>/,
  `<template v-else><img src="${mainSuperstepLogo}" alt="SuperStep" class="block h-[27px] w-auto object-contain object-left" /></template>`
)

fs.writeFileSync(headerPath, src, 'utf8')
console.log('TAMAM: Ust marka hap cubugu, header yuksekligi ve ana logolar birebir guncellendi.')
