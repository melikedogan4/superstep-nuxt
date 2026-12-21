import fs from 'node:fs'
import path from 'node:path'

const kidsPath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

// 1) Kullanilmayacak popularProducts computed blogunu kaldir
src = src.replace(
  /\nconst popularProducts = computed<Product\[\]>\(\(\): Product\[\] => \{[\s\S]*?\}\)\n/,
  '\n'
)

// 2) categories dizisine Sneaker ekle (varsa tekrar ekleme)
if (!src.includes("title: 'Sneaker'")) {
  src = src.replace(
    "{ title: 'Çanta', image: '/images/superkids/category-canta.jpg', to: '/kategori/canta' },",
    "{ title: 'Çanta', image: '/images/superkids/category-canta.jpg', to: '/kategori/canta' },\n  { title: 'Sneaker', image: '/images/catalog/adidas-samba-siyah.jpg', to: '/kategori/sneaker' },"
  )
}

// 3) UGG/Igor'dan sonra gelen ekstra "New Balance · adidas · Skechers" section'ini kaldir
const nbSectionRe = /\s*<section>\s*<header[^>]*>\s*<h2[^>]*>New Balance · adidas · Skechers<\/h2>[\s\S]*?<\/section>/
if (nbSectionRe.test(src)) {
  src = src.replace(nbSectionRe, '')
}

// 4) Yeni Gelenler banner'inda sol alttaki "Yapay zeka ile olusturulmustur" yazisini alttan kirparak gizle
const newArrivalsRe = /<RouterLink to="\/arama\?q=yeni" class="block overflow-hidden rounded-2xl bg-neutral-100">[\s\S]*?<\/RouterLink>/
if (!newArrivalsRe.test(src)) {
  throw new Error('Yeni Gelenler banner blogu bulunamadi')
}
src = src.replace(
  newArrivalsRe,
  `<RouterLink to="/arama?q=yeni" class="block overflow-hidden rounded-2xl bg-neutral-100">
        <picture>
          <source media="(max-width: 640px)" srcset="/images/superkids/banner-new-arrivals-mobile.jpg" />
          <img
            src="/images/superkids/banner-new-arrivals.jpg"
            alt="Yeni Gelenler"
            class="block h-auto w-full -mb-5 sm:-mb-7"
          />
        </picture>
      </RouterLink>`
)

// 5) Populer Kategoriler bolumunu gercek sitedeki buyuk kart + ortalanmis alt baslik + sag ok yapisina cevir
const popCatRe = /<section>\s*<div class="mb-4 flex items-center justify-between">\s*<h2[^>]*>Popüler Kategoriler<\/h2>[\s\S]*?<\/section>/
if (!popCatRe.test(src)) {
  throw new Error('Populer Kategoriler blogu bulunamadi')
}
src = src.replace(
  popCatRe,
  `<section class="relative">
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-xl font-black sm:text-2xl">Popüler Kategoriler</h2>
        </div>

        <div class="relative">
          <div ref="categoryRail" class="flex snap-x gap-4 overflow-x-auto pb-2 scroll-smooth">
            <RouterLink
              v-for="category in categories"
              :key="category.title"
              :to="category.to"
              class="group w-[240px] shrink-0 snap-start sm:w-[285px] lg:w-[305px]"
            >
              <div class="aspect-square overflow-hidden rounded-xl bg-[#f7f7f7] p-4">
                <img
                  :src="category.image"
                  :alt="category.title"
                  class="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span class="mt-3 block text-center text-sm font-bold text-neutral-950">{{ category.title }}</span>
            </RouterLink>
          </div>

          <button
            type="button"
            class="absolute right-2 top-[40%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Kategorileri kaydır"
            @click="categoryRail?.scrollBy({ left: 320, behavior: 'smooth' })"
          >
            <ArrowRight :size="17" />
          </button>
        </div>
      </section>`
)

fs.writeFileSync(kidsPath, src, 'utf8')
console.log('TAMAM: SuperKids Yeni Gelenler ve Populer Kategoriler duzeltildi.')
