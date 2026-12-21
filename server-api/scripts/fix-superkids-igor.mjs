import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/superkids')
fs.mkdirSync(outDir, { recursive: true })

const ASSETS = {
  'igor-hero-wide.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/5a4670bc-158f-45b1-903a-9a7fa5d757c2_size1920_cropCenter.jpg',
  'igor-mendi-pinguino-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78791134/69cb445e-249d-4aec-9d93-1f24989dddbf_size640x640_cropCenter.jpg',
  'igor-mendi-jirafa-sari.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/08/78361169/4e1b16e7-3a1f-4597-a286-f36895d9d5fa_size640x640_cropCenter.jpg',
  'igor-verona-borreguito-pembe.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/11/05/76105996/338585cf-902b-4970-a512-c980a31fb909_size640x640_cropCenter.jpg',
  'igor-verona-borreguito-mavi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/11/05/76105995/e83b37c9-2969-45c0-9f0b-945b5f0782d1_size640x640_cropCenter.jpg',
  'igor-verona-pembe.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/10/75793281/a1b0c5de-45fb-44d0-b753-fa80f97a2c63_size640x640_cropCenter.jpg',
  'igor-verona-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/10/75793474/e14dbf7f-bc82-4b6b-a90d-7384e7291249_size640x640_cropCenter.jpg',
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
console.log('7 Igor gorseli indirildi.')

// 1) server-api/data/products.json icinde yalnizca Igor urunlerini 6 gercek botla guncelle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products

const tpl =
  list.find((p) => p.brand === 'Igor') ||
  list.find((p) => p.gender === 'Çocuk') ||
  list[0]

const colorHex = { Gri: '#6b7280', Sarı: '#d97706', Pembe: '#f4a6b8', Mavi: '#2563eb' }

function buildColors(names) {
  if (Array.isArray(tpl.colors) && tpl.colors.length > 0 && typeof tpl.colors[0] === 'object' && tpl.colors[0] !== null) {
    return names.map((name) => ({
      ...tpl.colors[0],
      name,
      ...('hex' in tpl.colors[0] ? { hex: colorHex[name] || '#9ca3af' } : {}),
      ...('code' in tpl.colors[0] ? { code: colorHex[name] || '#9ca3af' } : {}),
    }))
  }
  return names
}

function buildImages(url, alt) {
  if (Array.isArray(tpl.images) && tpl.images.length > 0 && typeof tpl.images[0] === 'object' && tpl.images[0] !== null) {
    return [{ ...tpl.images[0], url, alt }]
  }
  return [{ url, alt }]
}

const isNumericId = typeof tpl.id === 'number'
let nextNumericId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const IGOR_ITEMS = [
  {
    slug: 'igor-mendi-pinguino-cocuk-gri-bot',
    name: 'Igor Mendi Pinguino Çocuk Gri Bot',
    price: 2649,
    colors: ['Gri'],
    image: '/images/superkids/igor-mendi-pinguino-gri.jpg',
  },
  {
    slug: 'igor-mendi-jirafa-cocuk-sari-bot',
    name: 'Igor Mendi Jirafa Çocuk Sarı Bot',
    price: 2649,
    colors: ['Sarı'],
    image: '/images/superkids/igor-mendi-jirafa-sari.jpg',
  },
  {
    slug: 'igor-verona-borreguito-kurklu-bebek-pembe-bot',
    name: 'Igor Verona Borreguito Kürklü Bebek Pembe Bot',
    price: 2399,
    colors: ['Pembe', 'Mavi'],
    image: '/images/superkids/igor-verona-borreguito-pembe.jpg',
  },
  {
    slug: 'igor-verona-borreguito-kurklu-bebek-mavi-bot',
    name: 'Igor Verona Borreguito Kürklü Bebek Mavi Bot',
    price: 2399,
    colors: ['Mavi', 'Pembe'],
    image: '/images/superkids/igor-verona-borreguito-mavi.jpg',
  },
  {
    slug: 'igor-verona-bebek-pembe-bot',
    name: 'Igor Verona Bebek Pembe Bot',
    price: 1999,
    colors: ['Pembe', 'Gri'],
    image: '/images/superkids/igor-verona-pembe.jpg',
  },
  {
    slug: 'igor-verona-bebek-gri-bot',
    name: 'Igor Verona Bebek Gri Bot',
    price: 1999,
    colors: ['Gri', 'Pembe'],
    image: '/images/superkids/igor-verona-gri.jpg',
  },
]

const filtered = list.filter((p) => p.brand !== 'Igor')
const newIgorProducts = IGOR_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextNumericId++ : `igor-kids-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: 'Igor',
  ...('brandSlug' in tpl ? { brandSlug: 'igor' } : {}),
  gender: 'Çocuk',
  ...('category' in tpl ? { category: 'Bot' } : {}),
  ...('categorySlug' in tpl ? { categorySlug: 'bot' } : {}),
  price: item.price,
  originalPrice: item.price,
  discountRate: 0,
  lowestPrice10Days: false,
  isFeatured: true,
  images: buildImages(item.image, item.name),
  colors: buildColors(item.colors),
}))

const updatedList = [...filtered, ...newIgorProducts]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updatedList : { ...raw, products: updatedList }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (${newIgorProducts.length} gercek Igor urunu eklendi).`)

// 2) app/pages/superkids.vue icinde yalnizca Igor basligi, alt metni ve hero gorselini guncelle
const kidsPath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

src = src
  .replace(
    '<h3 class="mt-2 text-2xl font-black uppercase text-neutral-950">{{ collectionTab }}</h3>',
    '<h3 class="mt-2 text-2xl font-black text-neutral-950">{{ collectionTab }}</h3>'
  )
  .replace(
    "'Minik adımlara renkli konfor'",
    "'Koş, Oyna, Keşfet'"
  )

const igorBlockRe = /<div v-else class="flex aspect-\[3\.3\/1\] items-center justify-center overflow-hidden rounded-2xl bg-\[#f7f7f7\] p-4">[\s\S]*?<\/div>/
if (!igorBlockRe.test(src)) {
  throw new Error('superkids.vue icinde Igor hero blogu bulunamadi')
}

src = src.replace(
  igorBlockRe,
  `<div v-else class="aspect-[3.3/1] overflow-hidden rounded-2xl bg-[#f7f7f7]">
            <img
              src="/images/superkids/igor-hero-wide.jpg"
              alt="Igor koleksiyonu"
              class="size-full object-cover object-bottom"
            />
          </div>`
)

fs.writeFileSync(kidsPath, src, 'utf8')
console.log('TAMAM: Sadece SuperKids Igor alani ve Igor botlari guncellendi.')
