import fs from 'node:fs'
import path from 'node:path'

const brandDir = path.resolve('public/images/brands')
fs.mkdirSync(brandDir, { recursive: true })

async function downloadSvg(urls, targetPath, name) {
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Referer: 'https://www.superstep.com.tr/',
        },
      })
      if (!res.ok) continue
      const text = await res.text()
      if (/<svg[\s>]/i.test(text)) {
        fs.writeFileSync(targetPath, text, 'utf8')
        console.log(`OK: ${name} indirildi -> ${path.relative(process.cwd(), targetPath)}`)
        return
      }
    } catch {
      // sonraki adresi dene
    }
  }
  throw new Error(`${name} SVG dosyasi indirilemedi.`)
}

await downloadSvg(
  [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/11/598b7611-b0db-4beb-9bde-4f42113c8430.svg',
    'https://www.superstep.com.tr/logo.svg',
  ],
  path.join(brandDir, 'logo-superstep.svg'),
  'SuperStep logosu'
)

await downloadSvg(
  [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/13/2c836f6f-8929-4d5a-b371-dfd628b04429.svg',
  ],
  path.join(brandDir, 'logo-house-of-superstep.svg'),
  'House of SuperStep logosu'
)

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let src = fs.readFileSync(headerPath, 'utf8')

const houseTarget = `<template v-else-if="channel === 'house'"><span class="text-[15px] tracking-normal">House of </span><span class="text-[#d71920]">SuperStep</span></template>`
const houseReplacement = `<template v-else-if="channel === 'house'"><img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="block h-[23px] w-auto object-contain object-left" /></template>`

const mainTarget = `<template v-else>{{ logoLabel }}</template>`
const mainReplacement = `<template v-else><img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="block h-[28px] w-auto object-contain object-left" /></template>`

if (!src.includes(houseTarget)) {
  throw new Error('House of SuperStep logo satiri bulunamadi — hicbir degisiklik yapilmadi.')
}
if (!src.includes(mainTarget)) {
  throw new Error('SuperStep ana logo satiri bulunamadi — hicbir degisiklik yapilmadi.')
}

src = src.replace(houseTarget, houseReplacement).replace(mainTarget, mainReplacement)
fs.writeFileSync(headerPath, src, 'utf8')
console.log('TAMAM: Yalnizca SuperStep ve House of SuperStep baslik logolari gercek SVG ile guncellendi.')
