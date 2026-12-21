import fs from 'node:fs'
import path from 'node:path'

const indexPath = path.resolve('app/pages/index.vue')
let src = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n')

// Alt gri serit siyah footer'a tam otursun diye sadece dis kapsayicidan pb-12 kaldir
src = src.replace('<div class="pb-12">', '<div>')

// trustItems dizisini ikon anahtarlariyla guncelle (baska hicbir degiskene dokunma)
const trustArrayRe = /const trustItems = \[[\s\S]*?\](?:\s*const brandStripItems = \[[\s\S]*?\])?/
if (!trustArrayRe.test(src)) {
  throw new Error('index.vue icinde trustItems bulunamadi')
}
src = src.replace(
  trustArrayRe,
  `const trustItems = [
  { key: 'return', title: 'Kolay İade', detail: 'Yurtiçi Kargo ile ücretsiz iade imkanı.' },
  { key: 'shipping', title: 'Teslimat', detail: 'Siparişin 2-5 iş günü içerisinde kargoya verilecektir.' },
  { key: 'payment', title: 'Güvenli Ödeme', detail: 'SSL-Tabanlı 256-Bit kodlama ile güvenli alışveriş.' },
]`
)

// Yalnizca 10. bolumu (en alt serit) guncelle
const section10Re = /<!-- 10\. Kolay Iade[\s\S]*?<\/section>/
if (!section10Re.test(src)) {
  throw new Error('index.vue icinde 10. bolum bulunamadi')
}

const newSection10 = `<!-- 10. Kolay Iade / Teslimat / Guvenli Odeme + 4'lu Marka Seridi -->
    <section class="mt-14 bg-white">
      <div class="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-10 text-center sm:grid-cols-3 sm:px-8">
        <div v-for="trust in trustItems" :key="trust.key" class="flex flex-col items-center px-4">
          <div class="flex items-center justify-center gap-2">
            <svg
              v-if="trust.key === 'return'"
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <svg
              v-else-if="trust.key === 'shipping'"
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 17H3v-5h1" />
              <path d="M2 9h4" />
              <path d="M4 12h3" />
              <path d="M7 6h8v11H7z" />
              <path d="M15 9h4l3 3v5h-2" />
              <circle cx="9.5" cy="17.5" r="2" />
              <circle cx="18.5" cy="17.5" r="2" />
            </svg>
            <svg
              v-else
              class="size-6 shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
              <path d="m9.5 12 1.8 1.8 3.5-3.6" />
            </svg>
            <h3 class="text-lg font-bold text-neutral-950">{{ trust.title }}</h3>
          </div>
          <p class="mt-2 max-w-[245px] text-[13px] leading-5 text-neutral-700">{{ trust.detail }}</p>
        </div>
      </div>

      <div class="bg-[#f8f8f8] py-10">
        <div class="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200">
          <RouterLink
            to="/"
            class="flex flex-col items-center justify-center px-6 py-2 text-center transition-opacity hover:opacity-80"
          >
            <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
            <p class="mt-4 max-w-[255px] text-[13px] leading-5 text-neutral-700">
              Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!
            </p>
          </RouterLink>

          <RouterLink
            to="/superkids"
            class="flex flex-col items-center justify-center px-6 py-2 text-center transition-opacity hover:opacity-80"
          >
            <span class="inline-flex items-center gap-1">
              <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">Super</span>
              <span class="inline-flex items-center gap-0.5 text-[13px] font-black leading-none text-white">
                <span class="inline-flex size-5 -rotate-6 items-center justify-center rounded-[4px] bg-[#009b4d]">K</span>
                <span class="inline-flex size-5 rotate-3 items-center justify-center rounded-[4px] bg-[#008bd2]">I</span>
                <span class="inline-flex size-5 -rotate-3 items-center justify-center rounded-[4px] bg-[#f5c400]">D</span>
                <span class="inline-flex size-5 rotate-6 items-center justify-center rounded-[4px] bg-[#e21f26]">S</span>
              </span>
            </span>
            <p class="mt-4 max-w-[255px] text-[13px] leading-5 text-neutral-700">
              Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!
            </p>
          </RouterLink>

          <RouterLink
            to="/kategori/giyim"
            class="flex flex-col items-center justify-center px-6 py-2 text-center transition-opacity hover:opacity-80"
          >
            <span class="inline-flex items-baseline gap-1.5">
              <span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span>
              <span class="text-[24px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
            </span>
            <p class="mt-4 max-w-[260px] text-[13px] leading-5 text-neutral-700">
              Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!
            </p>
          </RouterLink>

          <RouterLink
            to="/kategori/sneaker"
            class="flex flex-col items-center justify-center px-6 py-2 text-center transition-opacity hover:opacity-80"
          >
            <span class="inline-flex items-center gap-1.5">
              <span class="text-[24px] font-extrabold tracking-tight text-neutral-950">HeartBeat</span>
              <svg class="size-6 shrink-0" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 3.5c2.2 0 4.2.9 5.7 2.2 1.8 1.5 3.8 3.2 4.3 5.8.6 3.1-.5 6.8-3 9.1-2.2 2-5.1 3.4-7 3.4-1.9 0-4.8-1.4-7-3.4-2.5-2.3-3.6-6-3-9.1.5-2.6 2.5-4.3 4.3-5.8C9.8 4.4 11.8 3.5 14 3.5Z"
                  stroke="#b8c3e8"
                  stroke-width="3.6"
                  fill="#eef1fb"
                />
              </svg>
            </span>
            <p class="mt-4 max-w-[250px] text-[13px] leading-5 text-neutral-700">
              Performansın kalbi burada atıyor!
            </p>
          </RouterLink>
        </div>
      </div>
    </section>`

src = src.replace(section10Re, newSection10)
fs.writeFileSync(indexPath, src, 'utf8')
console.log('TAMAM: Sadece app/pages/index.vue alt guven ve 4lu marka seridi guncellendi.')
