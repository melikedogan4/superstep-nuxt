import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/superkids')
fs.mkdirSync(outDir, { recursive: true })

const ASSETS = {
  'banner-yilsonu-kids.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/14/2d89dc4e-21f4-445e-a6f6-35b8a33da72f_size1920x635_cropCenter.jpg',
  'ugg-hero-wide.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/f1f0e741-3cca-4160-88e2-bd653072e8f9_size1920_cropCenter.jpg',
}

for (const [filename, url] of Object.entries(ASSETS)) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/superkids/',
    },
  })
  if (!res.ok) throw new Error(`${filename}: HTTP ${res.status}`)
  fs.writeFileSync(path.join(outDir, filename), Buffer.from(await res.arrayBuffer()))
}

const filePath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n')

// 1) Yalnizca ustteki Avantajli Fiyatlar banner'ini Yil Sonu Indirimleri ile degistir
if (!src.includes('/images/superkids/banner-avantajli.jpg')) {
  throw new Error('banner-avantajli.jpg bulunamadi')
}
src = src
  .replace('/images/superkids/banner-avantajli.jpg', '/images/superkids/banner-yilsonu-kids.jpg')
  .replace('alt="Avantajlı Fiyatlar"', 'alt="Yıl Sonu İndirimleri"')

// 2) Yalnizca One Cikan Koleksiyonlar icindeki UGG/Igor banner satirini gercek panoramik orana cek
const uggGridRe = /<div class="grid overflow-hidden rounded-2xl bg-\[#f7f7f7\] lg:grid-cols-\[0\.8fr_1\.2fr\]">[\s\S]*?<\/div>\s*<\/div>/
if (!uggGridRe.test(src)) {
  throw new Error('UGG/Igor hero blogu bulunamadi')
}

const uggGridNew = `<div class="grid items-center gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div class="flex flex-col justify-center bg-white py-2">
            <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">SUPERKIDS</p>
            <h3 class="mt-2 text-2xl font-black uppercase text-neutral-950">{{ collectionTab }}</h3>
            <p class="mt-1.5 text-sm text-neutral-600">
              {{ collectionTab === 'UGG' ? 'Hep Sıcak Kal' : 'Minik adımlara renkli konfor' }}
            </p>
            <RouterLink
              :to="collectionTab === 'UGG' ? '/marka/ugg' : '/arama?q=Igor'"
              class="mt-5 inline-flex min-h-10 w-fit items-center rounded-full bg-neutral-900 px-6 text-xs font-semibold text-white transition-colors hover:bg-neutral-700"
            >
              Koleksiyonu Keşfet
            </RouterLink>
          </div>

          <div v-if="collectionTab === 'UGG'" class="aspect-[3.3/1] overflow-hidden rounded-2xl bg-[#f7f7f7]">
            <img
              src="/images/superkids/ugg-hero-wide.jpg"
              alt="UGG koleksiyonu"
              class="size-full object-cover object-bottom"
            />
          </div>
          <div v-else class="flex aspect-[3.3/1] items-center justify-center overflow-hidden rounded-2xl bg-[#f7f7f7] p-4">
            <img
              src="/images/superkids/igor-verona-bebek-pembe.jpg"
              alt="Igor koleksiyonu"
              class="h-full w-auto object-contain"
            />
          </div>
        </div>`

src = src.replace(uggGridRe, uggGridNew)
fs.writeFileSync(filePath, src, 'utf8')
console.log('TAMAM: Sadece SuperKids ust banner ve UGG alani guncellendi.')
