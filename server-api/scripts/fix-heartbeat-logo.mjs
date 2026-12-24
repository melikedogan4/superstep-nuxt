import fs from 'node:fs'
import path from 'node:path'

const logoDir = path.resolve('public/images/heartbeat')
fs.mkdirSync(logoDir, { recursive: true })

const logoUrl = 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/12/85994838-cc65-4e4d-a249-71f6af2e157d.svg'
const res = await fetch(logoUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    Referer: 'https://www.superstep.com.tr/heartbeat/',
  },
})
if (!res.ok) throw new Error(`Logo indirilemedi: HTTP ${res.status}`)

const svgText = await res.text()
if (!/<svg[\s>]/i.test(svgText)) {
  throw new Error('Indirilen dosya gecerli SVG degil.')
}

fs.writeFileSync(path.join(logoDir, 'logo-heartbeat.svg'), svgText, 'utf8')
console.log('OK: Gercek HeartBeat SVG logosu indirildi -> public/images/heartbeat/logo-heartbeat.svg')

const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
const src = fs.readFileSync(headerPath, 'utf8')

const target = `<template v-else-if="channel === 'heartbeat'"><span class="italic tracking-normal">HeartBeat</span></template>`
const replacement = `<template v-else-if="channel === 'heartbeat'"><img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="block h-[25px] w-auto object-contain object-left" /></template>`

if (!src.includes(target)) {
  throw new Error('AppHeader.vue icinde hedef HeartBeat logo satiri bulunamadi — hicbir degisiklik yapilmadi.')
}

fs.writeFileSync(headerPath, src.replace(target, replacement), 'utf8')
console.log('TAMAM: Yalnizca HeartBeat ust logosu gercek SVG ile guncellendi.')
