import fs from 'node:fs'
import path from 'node:path'

// 1) SuperKidsProductCard.vue -> Mavi emojiye donusen ↘ yerine ince kirmizi SVG ok
const cardPath = path.resolve('app/components/molecules/SuperKidsProductCard.vue')
let cardSrc = fs.readFileSync(cardPath, 'utf8').replace(/\r\n/g, '\n')

cardSrc = cardSrc.replace(
  /<p v-if="product\.lowestPrice10Days"[^>]*>[\s\S]*?<\/p>/,
  `<p v-if="product.lowestPrice10Days" class="mt-1 flex items-center gap-1 text-[10px] font-medium leading-4 text-rose-600">
        <svg class="size-3 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 5l4 4 3-3 5 5" />
          <path d="M10.5 11H14V7.5" />
        </svg>
        <span>Son 10 Günün En Düşük Fiyatı</span>
      </p>`
)
fs.writeFileSync(cardPath, cardSrc, 'utf8')

// 2) superkids.vue -> Yatay kaydirma cubuklarini gizle (kaydirma ve oklar calismaya devam eder)
const kidsPath = path.resolve('app/pages/superkids.vue')
let kidsSrc = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

kidsSrc = kidsSrc.replace(/overflow-x-auto(?! no-scrollbar)/g, 'overflow-x-auto no-scrollbar')

if (!kidsSrc.includes('.no-scrollbar')) {
  kidsSrc += `
<style scoped>
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
`
}
fs.writeFileSync(kidsPath, kidsSrc, 'utf8')
console.log('TAMAM: Scrollbar gizlendi ve mavi emoji ince kirmizi SVG ok ile degistirildi.')
