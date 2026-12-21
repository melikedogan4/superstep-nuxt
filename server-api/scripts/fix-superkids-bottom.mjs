import fs from 'node:fs'
import path from 'node:path'

const kidsPath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

// 1) Check ikonunu Truck ile degistir
src = src.replace(
  'ArrowLeft, ArrowRight, Check, RotateCcw, ShieldCheck',
  'ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, Truck'
)

// 2) trusted metinlerini ve ikonunu gercek siteyle birebir guncelle
const trustedRe = /const trusted = \[[\s\S]*?\]/
if (!trustedRe.test(src)) {
  throw new Error('trusted dizisi bulunamadi')
}
src = src.replace(
  trustedRe,
  `const trusted = [
  { title: 'Kolay İade', detail: 'Yurtiçi Kargo ile ücretsiz iade imkanı.', icon: RotateCcw },
  { title: 'Teslimat', detail: 'Siparişin 2-5 iş günü içerisinde kargoya verilecektir.', icon: Truck },
  { title: 'Güvenli Ödeme', detail: 'SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.', icon: ShieldCheck },
]`
)

// 3) Alt boslugu kaldir (gri marka seridi footer'a sifir otursun)
src = src.replace('<div class="bg-white pb-10">', '<div class="bg-white">')

// 4) Eski gri kutuyu kaldirip yerine ust beyaz 3'lu guvence + alt tam genislik 4'lu marka seridini ekle
const oldTrustBlockRe = /\s*<section class="grid gap-3 rounded-2xl bg-\[#f7f7f7\][^>]*aria-label="Alışveriş güvenceleri">[\s\S]*?<\/section>\s*<\/div>\s*<\/div>/
if (!oldTrustBlockRe.test(src)) {
  throw new Error('Alisveris guvenceleri section blogu bulunamadi')
}

const newBottomBlock = `
    </div>

    <!-- Guvence Seridi -->
    <section class="bg-white py-10 sm:py-14" aria-label="Alışveriş güvenceleri">
      <div class="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 sm:grid-cols-3 sm:px-8">
        <div
          v-for="item in trusted"
          :key="item.title"
          class="flex flex-col items-center text-center"
        >
          <div class="flex items-center justify-center gap-2.5 text-neutral-950">
            <component :is="item.icon" :size="22" :stroke-width="1.6" />
            <h3 class="text-[17px] font-bold tracking-tight">{{ item.title }}</h3>
          </div>
          <p class="mt-2.5 max-w-[235px] text-[13px] leading-5 text-neutral-700">
            {{ item.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-neutral-200 px-5 py-8 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:py-12">
        <RouterLink
          to="/"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-8 items-center text-[22px] font-extrabold tracking-tight text-[#d71920]">
            SuperStep
          </span>
          <p class="mt-4 max-w-[260px] text-[12px] leading-5 text-neutral-700">
            Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!
          </p>
        </RouterLink>

        <RouterLink
          to="/superkids"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-8 items-center">
            <img
              src="/images/superkids/logo-superkids.png"
              alt="SuperKids"
              class="h-7 w-auto object-contain"
            />
          </span>
          <p class="mt-4 max-w-[250px] text-[12px] leading-5 text-neutral-700">
            Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!
          </p>
        </RouterLink>

        <RouterLink
          to="/house-of-superstep"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-8 items-baseline gap-1">
            <span class="text-[13px] font-extrabold tracking-tight text-neutral-950">House of</span>
            <span class="text-[22px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          </span>
          <p class="mt-4 max-w-[255px] text-[12px] leading-5 text-neutral-700">
            Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!
          </p>
        </RouterLink>

        <RouterLink
          to="/heartbeat"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-8 items-center gap-1.5 text-[22px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z"
                fill="#b8c3e8"
              />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-4 max-w-[230px] text-[12px] leading-5 text-neutral-700">
            Performansın kalbi burada atıyor!
          </p>
        </RouterLink>
      </div>
    </section>
  </div>`

src = src.replace(oldTrustBlockRe, newBottomBlock)
fs.writeFileSync(kidsPath, src, 'utf8')
console.log('TAMAM: SuperKids alt guvence ve grup markalari seridi guncellendi.')
