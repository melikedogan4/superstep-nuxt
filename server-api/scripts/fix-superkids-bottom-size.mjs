import fs from 'node:fs'
import path from 'node:path'

const kidsPath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

const bottomRe = /<!-- Guvence Seridi -->[\s\S]*?<!-- Grup Markalari Seridi -->[\s\S]*?<\/section>/
if (!bottomRe.test(src)) {
  throw new Error('Alt serit bloklari bulunamadi')
}

const resizedBottom = `<!-- Guvence Seridi -->
    <section class="bg-white py-10 sm:py-12" aria-label="Alışveriş güvenceleri">
      <div class="mx-auto grid max-w-[1620px] grid-cols-1 gap-8 px-6 sm:grid-cols-3 lg:px-12">
        <div
          v-for="item in trusted"
          :key="item.title"
          class="flex flex-col items-center text-center"
        >
          <div class="flex items-center justify-center gap-2.5 text-neutral-950">
            <component :is="item.icon" :size="26" :stroke-width="1.65" />
            <h3 class="text-[21px] font-semibold tracking-tight">{{ item.title }}</h3>
          </div>
          <p class="mt-2.5 max-w-[240px] text-[14.5px] leading-[1.45] text-neutral-900">
            {{ item.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink
          to="/"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">
            SuperStep
          </span>
          <p class="mt-4 max-w-[300px] text-[13.5px] leading-[1.5] text-neutral-900">
            Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!
          </p>
        </RouterLink>

        <RouterLink
          to="/superkids"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center">
            <img
              src="/images/superkids/logo-superkids.png"
              alt="SuperKids"
              class="h-9 w-auto object-contain"
            />
          </span>
          <p class="mt-4 max-w-[285px] text-[13.5px] leading-[1.5] text-neutral-900">
            Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!
          </p>
        </RouterLink>

        <RouterLink
          to="/house-of-superstep"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-baseline gap-1.5">
            <span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span>
            <span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          </span>
          <p class="mt-4 max-w-[295px] text-[13.5px] leading-[1.5] text-neutral-900">
            Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!
          </p>
        </RouterLink>

        <RouterLink
          to="/heartbeat"
          class="flex flex-col items-center justify-start px-6 py-5 text-center transition-opacity hover:opacity-80 lg:py-2"
        >
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z"
                fill="#b8c3e8"
              />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-4 max-w-[260px] text-[13.5px] leading-[1.5] text-neutral-900">
            Performansın kalbi burada atıyor!
          </p>
        </RouterLink>
      </div>
    </section>`

src = src.replace(bottomRe, resizedBottom)
fs.writeFileSync(kidsPath, src, 'utf8')
console.log('TAMAM: Alt guvence ve grup markalari seridinin boyutlari guncellendi.')
