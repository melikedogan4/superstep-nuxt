import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/superkids')
fs.mkdirSync(outDir, { recursive: true })

const POSTERS = {
  'brand-converse-card.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/3d07b603-3e7f-4f10-bf4a-e015bafb1907_size384_cropCenter.jpg',
  'brand-puma-card.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/a43af3a6-2b5e-4848-b92f-07a2ba9676a2_size384_cropCenter.jpg',
  'brand-vans-card.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/14/23f21af5-713f-42b9-86c8-0b5f3e97437b_size384_cropCenter.jpg',
}

const ITEMS = [
  // CONVERSE (12)
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-1.jpg', slug: 'converse-chuck-taylor-eva-lift-hi-siyah', name: 'Converse Chuck Taylor All Star EVA Lift Çocuk Siyah Sneaker', originalPrice: 3599, price: 2519, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/08/42450058/b36c6e8d-0acb-482f-a05f-7f215d2bf96b_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-2.jpg', slug: 'converse-chuck-taylor-eva-lift-low-siyah', name: 'Converse Chuck Taylor All Star Eva Lift Çocuk Siyah Sneaker', originalPrice: 3299, price: 2309, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2023/11/06/15502375/5080a82f-26d7-422d-a9f7-2620d06c7dd2_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-3.jpg', slug: 'converse-chuck-taylor-bebek-pembe', name: 'Converse Chuck Taylor All Star Bebek Pembe Sneaker', originalPrice: 2999, price: 2999, discountRate: 0, lowestPrice10Days: false, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/143227/f6b310b8-77ce-4009-aa8e-6b8f24aaaebf_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-4.jpg', slug: 'converse-chuck-taylor-high-kirmizi', name: 'Converse Chuck Taylor All Star High Kırmızı Çocuk Sneaker', originalPrice: 3399, price: 2379, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/10/12/173504/173dafc6-2e41-4e81-ac4b-1685743820eb_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-5.jpg', slug: 'converse-chuck-taylor-bebek-kirmizi', name: 'Converse Chuck Taylor All Star Bebek Kırmızı Sneaker', originalPrice: 2999, price: 2099, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/143205/b393a61c-e142-4288-a95c-8d8d81500d30_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-6.jpg', slug: 'converse-chuck-taylor-hi-lacivert', name: 'Converse Chuck Taylor All Star Hi Çocuk Lacivert Sneaker', originalPrice: 3399, price: 2379, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/11/30/142711/49fb40b1-a2a6-4c23-b86d-b8ba11797d14_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-7.jpg', slug: 'converse-chuck-taylor-cocuk-mavi', name: 'Converse Chuck Taylor All Star Çocuk Mavi Sneaker', originalPrice: 3199, price: 2239, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142753/7a0eccfb-d5b6-4a27-b8ed-39d810a2d632_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-8.jpg', slug: 'converse-chuck-taylor-cocuk-pembe', name: 'Converse Chuck Taylor All Star Çocuk Pembe Sneaker', originalPrice: 3199, price: 2239, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142762/8b2af3aa-c8c5-48da-b444-02402a6146b3_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-9.jpg', slug: 'converse-chuck-taylor-cocuk-kirmizi', name: 'Converse Chuck Taylor All Star Çocuk Kırmızı Sneaker', originalPrice: 3199, price: 2239, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142739/773f0313-38ce-4a7b-bcf7-f0ca10cf95cc_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-10.jpg', slug: 'converse-chuck-taylor-hi-bebek-beyaz', name: 'Converse Chuck Taylor All Star Hi Bebek Beyaz Sneaker', originalPrice: 3699, price: 2589, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/01/10/142787/37387974-b17b-4c8b-9b06-5e1765f66091_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-11.jpg', slug: 'converse-chuck-taylor-cocuk-beyaz', name: 'Converse Chuck Taylor All Star Çocuk Beyaz Sneaker', originalPrice: 3499, price: 3499, discountRate: 0, lowestPrice10Days: false, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142780/55b38ae4-125f-4ef3-afd3-c7c89f292665_size640x640_cropCenter.jpg' },
  { brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-converse-12.jpg', slug: 'converse-chuck-taylor-bebek-beyaz', name: 'Converse Chuck Taylor All Star Bebek Beyaz Sneaker', originalPrice: 3299, price: 2309, discountRate: 30, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/143234/34c0f69e-3794-4bed-b3b5-e8ce7ebfb055_size640x640_cropCenter.jpg' },

  // PUMA (12)
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-1.jpg', slug: 'puma-rebound-v6-low-cocuk-beyaz', name: 'Puma Rebound V6 Low Çocuk Beyaz Spor Ayakkabı', originalPrice: 3099, price: 1550, discountRate: 50, lowestPrice10Days: true, colorCount: 7, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/20/49401020/eef39f72-4285-4cd4-9643-6c54f06b2106_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-2.jpg', slug: 'puma-rebl-ac-ps-cocuk-beyaz-siyah', name: 'Puma Reb-L Ac+ Ps Çocuk Beyaz Spor Ayakkabı', originalPrice: 2899, price: 1450, discountRate: 50, lowestPrice10Days: true, colorCount: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/13/76808289/8012a445-967f-4d03-8f25-307fe517b206_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-3.jpg', slug: 'puma-speedcat-og-v-cocuk-siyah', name: 'Puma Speedcat Og V Çocuk Siyah Spor Ayakkabı', originalPrice: 4299, price: 2150, discountRate: 50, lowestPrice10Days: true, colorCount: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78277063/a17db975-843f-4870-a2f1-edf26ae0cf44_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-4.jpg', slug: 'puma-caven-20-hotwheels-cocuk-siyah', name: 'Puma Caven 2.0 Hotwheelsac+Ps Çocuk Siyah Spor Ayakkabı', originalPrice: 4299, price: 2149, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/15/49403054/c2e328d7-b0c7-47b6-b3b6-e767de46a254_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-5.jpg', slug: 'puma-caven-20-hotwheels-bebek-beyaz', name: 'Puma Caven 2.0 Hotwheelsac Bebek Beyaz Spor Ayakkabı', originalPrice: 4299, price: 2149, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/15/49403199/2b70b6a7-b926-4ed1-bd94-fbda07eca454_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-6.jpg', slug: 'puma-anzarun-vivid-ac-cocuk-pembe', name: 'Puma Anzarun Vivid Ac Çocuk Pembe Spor Ayakkabı', originalPrice: 2499, price: 1250, discountRate: 50, lowestPrice10Days: true, colorCount: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78277219/14f8d6ae-a66e-4858-9832-27b30248358f_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-7.jpg', slug: 'puma-anzarun-vivid-ac-cocuk-lacivert', name: 'Puma Anzarun Vivid Ac Çocuk Lacivert Spor Ayakkabı', originalPrice: 2499, price: 1250, discountRate: 50, lowestPrice10Days: true, colorCount: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/14/78277214/3a97d74b-423e-41ce-8efa-4bbbb513a901_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-8.jpg', slug: 'puma-smash-30-hearty-cocuk-beyaz', name: 'Puma Smash 3.0 Hearty Çocuk Beyaz Spor Ayakkabı', originalPrice: 2699, price: 1350, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78277056/b4c61878-0994-4525-b8f0-2fbe25d3165a_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-9.jpg', slug: 'puma-rebl-ac-ps-cocuk-beyaz-pembe', name: 'Puma Reb-L Ac+ Ps Çocuk Beyaz Spor Ayakkabı', originalPrice: 2899, price: 1450, discountRate: 50, lowestPrice10Days: true, colorCount: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78276075/b67f8f25-0879-4814-83ea-9c2917520cc3_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-10.jpg', slug: 'puma-smash-30-dino-cocuk-beyaz', name: 'Puma Smash 3.0 Dino Çocuk Beyaz Spor Ayakkabı', originalPrice: 2699, price: 1350, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/14/78277052/128d908a-cf21-4424-979b-3066b216afc7_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-11.jpg', slug: 'puma-smash-30-badges-cocuk-beyaz', name: 'Puma Smash 3.0 Badges Çocuk Beyaz Spor Ayakkabı', originalPrice: 2699, price: 1350, discountRate: 50, lowestPrice10Days: true, colorCount: 5, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/14/78276063/c56952d3-9acd-46e3-9e90-811793c1a0e0_size640x640_cropCenter.jpg' },
  { brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-puma-12.jpg', slug: 'puma-milenio-tech-lt-cocuk-gri', name: 'Puma Milenio Tech Lt Çocuk Gri Spor Ayakkabı', originalPrice: 3699, price: 1850, discountRate: 50, lowestPrice10Days: true, colorCount: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/78277264/7c339a70-6e54-474e-a317-a6a98744c1b3_size640x640_cropCenter.jpg' },

  // VANS (8)
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-1.jpg', slug: 'vans-uy-old-skool-v-cocuk-siyah', name: 'Vans Uy Old Skool V Çocuk Siyah Sneaker', originalPrice: 3399, price: 1699, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2023/05/30/872952/fbfccda2-9787-4a26-ac7f-a9719df6479a_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-2.jpg', slug: 'vans-jr-old-skool-v-cocuk-siyah', name: 'Vans Jr Old Skool V Çocuk Siyah Sneaker', originalPrice: 3999, price: 1999, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/10/9516366/5fe15b35-9f8f-422f-afa8-135374acad86_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-3.jpg', slug: 'vans-old-skool-cocuk-lacivert', name: 'Vans Old Skool Çocuk Lacivert Sneaker', originalPrice: 3399, price: 1699, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/03/22/26059344/e2d8c112-c4ea-4af0-8cf7-7fc7aec188c7_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-4.jpg', slug: 'vans-mary-jane-bebek-mavi-babet', name: 'Vans Mary Jane Bebek Mavi Babet', originalPrice: 1319, price: 1100, discountRate: 17, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/29/51808029/a42ded43-bf9e-4437-92a0-f95c374b9ca7_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-5.jpg', slug: 'vans-sk8-mid-reissue-cocuk-siyah', name: 'Vans Sk-8 Mid Reissue Çocuk Siyah Spor Ayakkabı', originalPrice: 3699, price: 1849, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/25/75180822/79b8c4b4-5ea9-4cff-bbf6-da1a5b8d5363_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Giyim', categorySlug: 'giyim', file: 'kids-vans-6.jpg', slug: 'vans-pizza-me-ss-cocuk-siyah-tshirt', name: 'Vans Pizza Me Ss Çocuk Siyah T-Shirt', originalPrice: 1125, price: 749, discountRate: 33, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/28/51798926/4f760cf5-bcb0-40f2-a2a4-83e6857e4c5a_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Giyim', categorySlug: 'giyim', file: 'kids-vans-7.jpg', slug: 'vans-primary-checkerboard-cocuk-sort', name: 'Vans Primary Checkerboard Çocuk Siyah Deniz Şortu', originalPrice: 1599, price: 799, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/29/51798836/f76e0062-4b84-4eeb-9faa-c198bca650dc_size640x640_cropCenter.jpg' },
  { brand: 'Vans', brandSlug: 'vans', category: 'Sneaker', categorySlug: 'sneaker', file: 'kids-vans-8.jpg', slug: 'vans-slip-on-v-crib-bebek-beyaz', name: 'Vans Slip On V-Crib Checkered Bebek Beyaz Spor Ayakkabı', originalPrice: 2999, price: 1499, discountRate: 50, lowestPrice10Days: true, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/29/75332592/6ac901ca-6adb-4352-90e4-ba291c6932e5_size640x640_cropCenter.jpg' },
]

async function downloadFile(url, filename) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/superkids/',
    },
  })
  if (!res.ok) throw new Error(`${filename}: HTTP ${res.status}`)
  fs.writeFileSync(path.join(outDir, filename), Buffer.from(await res.arrayBuffer()))
}

for (const [filename, url] of Object.entries(POSTERS)) {
  await downloadFile(url, filename)
}
for (const item of ITEMS) {
  await downloadFile(item.url, item.file)
}
console.log('3 afis + 32 urun gorseli indirildi.')

// 1) products.json -> Yalnizca cocuk Converse, Puma, Vans kayitlarini guncelle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products

const tpl =
  list.find((p) => p.gender === 'Çocuk' && p.brand === 'Converse') ||
  list.find((p) => p.gender === 'Çocuk') ||
  list[0]

const colorPalette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Lacivert', hex: '#1e3a8a' },
  { name: 'Kırmızı', hex: '#dc2626' },
  { name: 'Pembe', hex: '#f472b6' },
  { name: 'Gri', hex: '#6b7280' },
  { name: 'Yeşil', hex: '#16a34a' },
]

function buildColors(count) {
  const slice = colorPalette.slice(0, Math.max(1, count))
  if (Array.isArray(tpl.colors) && tpl.colors.length > 0 && typeof tpl.colors[0] === 'object' && tpl.colors[0] !== null) {
    return slice.map((c) => ({
      ...tpl.colors[0],
      name: c.name,
      ...('hex' in tpl.colors[0] ? { hex: c.hex } : {}),
      ...('code' in tpl.colors[0] ? { code: c.hex } : {}),
    }))
  }
  return slice.map((c) => c.name)
}

function buildImages(url, alt) {
  if (Array.isArray(tpl.images) && tpl.images.length > 0 && typeof tpl.images[0] === 'object' && tpl.images[0] !== null) {
    return [{ ...tpl.images[0], url, alt }]
  }
  return [{ url, alt }]
}

const isNumericId = typeof tpl.id === 'number'
let nextNumericId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const kept = list.filter((p) => !(p.gender === 'Çocuk' && ['Converse', 'Puma', 'Vans'].includes(p.brand)))
const added = ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextNumericId++ : `kids-${item.brandSlug}-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: item.brand,
  ...('brandSlug' in tpl ? { brandSlug: item.brandSlug } : {}),
  gender: 'Çocuk',
  ...('category' in tpl ? { category: item.category } : {}),
  ...('categorySlug' in tpl ? { categorySlug: item.categorySlug } : {}),
  price: item.price,
  originalPrice: item.originalPrice,
  discountRate: item.discountRate,
  lowestPrice10Days: item.lowestPrice10Days,
  isFeatured: true,
  images: buildImages(`/images/superkids/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updatedList = [...kept, ...added]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updatedList : { ...raw, products: updatedList }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (${added.length} cocuk Converse/Puma/Vans urunu eklendi).`)

// 2) SuperKidsProductCard.vue -> Gercek sitedeki kart boyutu, renk rozeti ve fiyat duzeni
const cardVue = `<script setup lang="ts">
import { computed } from 'vue'
import { Heart, Plus } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Product } from '~/types'

const props = withDefaults(defineProps<{
  product: Product
  favorite?: boolean
  showCartDiscount?: boolean
}>(), {
  favorite: false,
  showCartDiscount: false,
})

const emit = defineEmits<{
  'toggle-favorite': [product: Product]
  'add-to-cart': [product: Product]
}>()

const numFormat = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 })
const formatPrice = (value: number): string => \`\${numFormat.format(value)} TL\`
const cartDiscountPrice = computed<number>((): number => Math.floor(props.product.price * 0.85))
</script>

<template>
  <article class="w-[235px] shrink-0 snap-start text-left sm:w-[252px] lg:w-[260px]">
    <div class="relative aspect-square overflow-hidden rounded-md bg-[#f5f5f5]">
      <RouterLink :to="\`/urun/\${product.slug}\`" class="block size-full">
        <img :src="product.images[0]?.url" :alt="\`\${product.brand} \${product.name}\`" class="size-full object-contain p-3 transition-transform duration-300 hover:scale-[1.03]" />
      </RouterLink>

      <button
        type="button"
        class="absolute right-2.5 top-2.5 grid size-8 cursor-pointer place-items-center text-neutral-900 transition-transform hover:scale-110"
        :aria-label="favorite ? 'Favoriden çıkar' : 'Favoriye ekle'"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', product)"
      >
        <Heart :size="19" :stroke-width="1.6" :fill="favorite ? 'currentColor' : 'none'" />
      </button>

      <span
        v-if="product.colors.length > 1"
        class="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 shadow-xs"
      >
        <span class="size-3 rounded-full bg-gradient-to-tr from-rose-500 via-amber-400 to-sky-500" />
        {{ product.colors.length }}
      </span>

      <button
        type="button"
        class="absolute bottom-2.5 right-2.5 grid size-8 cursor-pointer place-items-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-700"
        :aria-label="\`\${product.name} sepete ekle\`"
        @click="emit('add-to-cart', product)"
      >
        <Plus :size="17" />
      </button>
    </div>

    <div class="pt-3">
      <p class="text-xs font-bold text-neutral-950">{{ product.brand }}</p>
      <RouterLink :to="\`/urun/\${product.slug}\`" class="mt-0.5 line-clamp-2 min-h-9 text-xs leading-4 text-neutral-600 hover:text-black">
        {{ product.name }}
      </RouterLink>

      <div class="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span v-if="product.discountRate" class="text-[11px] font-bold text-rose-600">
          ▾ %{{ product.discountRate }}
        </span>
        <span v-if="product.originalPrice > product.price" class="text-xs text-neutral-400 line-through">
          {{ formatPrice(product.originalPrice) }}
        </span>
        <span class="text-sm font-bold" :class="product.discountRate && !showCartDiscount ? 'text-rose-600' : 'text-neutral-950'">
          {{ formatPrice(product.price) }}
        </span>
      </div>

      <p v-if="product.lowestPrice10Days" class="mt-1 text-[10px] font-medium leading-4 text-rose-600">
        ↘ Son 10 Günün En Düşük Fiyatı
      </p>

      <p v-if="showCartDiscount && product.discountRate" class="mt-1 text-[11px] font-semibold leading-4 text-neutral-900">
        SEPETTE EK %15 İNDİRİM : <span class="font-bold text-rose-600">{{ formatPrice(cartDiscountPrice) }}</span>
      </p>
    </div>
  </article>
</template>
`
fs.writeFileSync(path.resolve('app/components/molecules/SuperKidsProductCard.vue'), cardVue, 'utf8')

// 3) app/pages/superkids.vue -> Yalnizca Sezonun Favori Markalari kismini guncelle
const kidsPath = path.resolve('app/pages/superkids.vue')
let src = fs.readFileSync(kidsPath, 'utf8').replace(/\r\n/g, '\n')

if (!src.includes('ArrowLeft')) {
  src = src.replace(
    "import { ArrowRight, Check, RotateCcw, ShieldCheck } from 'lucide-vue-next'",
    "import { ArrowLeft, ArrowRight, Check, RotateCcw, ShieldCheck } from 'lucide-vue-next'"
  )
}

if (!src.includes('const brandRail')) {
  src = src.replace(
    'const categoryRail = ref<HTMLElement | null>(null)',
    `const categoryRail = ref<HTMLElement | null>(null)
const brandRail = ref<HTMLElement | null>(null)
const brandPosters: Record<'Converse' | 'Puma' | 'Vans', string> = {
  Converse: '/images/superkids/brand-converse-card.jpg',
  Puma: '/images/superkids/brand-puma-card.jpg',
  Vans: '/images/superkids/brand-vans-card.jpg',
}
function selectBrandTab(tab: 'Converse' | 'Puma' | 'Vans'): void {
  brandTab.value = tab
  brandRail.value?.scrollTo({ left: 0, behavior: 'auto' })
}`
  )
}

const favSectionRe = /<section>\s*<header[^>]*>\s*<h2[^>]*>Sezonun Favori Markaları<\/h2>[\s\S]*?<\/section>/
if (!favSectionRe.test(src)) {
  throw new Error('Sezonun Favori Markalari bolumu bulunamadi')
}

const favSectionNew = `<section>
        <header class="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-3">
          <h2 class="text-xl font-black sm:text-2xl">Sezonun Favori Markaları</h2>
          <div class="flex gap-5" role="tablist" aria-label="Marka seçimi">
            <button
              v-for="tab in (['Converse', 'Puma', 'Vans'] as const)"
              :key="tab"
              type="button"
              role="tab"
              :aria-selected="brandTab === tab"
              class="cursor-pointer border-b-2 pb-2 text-sm font-bold"
              :class="brandTab === tab ? 'border-black text-black' : 'border-transparent text-neutral-400 hover:text-black'"
              @click="selectBrandTab(tab)"
            >
              {{ tab }}
            </button>
          </div>
        </header>

        <div class="relative">
          <div ref="brandRail" class="flex snap-x items-stretch gap-4 overflow-x-auto pb-2 scroll-smooth">
            <RouterLink
              :to="brandTab === 'Converse' ? '/marka/converse' : brandTab === 'Puma' ? '/marka/puma' : '/marka/vans'"
              class="block h-[395px] w-[235px] shrink-0 snap-start overflow-hidden rounded-md bg-[#f5f5f5] sm:h-[420px] sm:w-[252px] lg:w-[260px]"
            >
              <img
                :src="brandPosters[brandTab]"
                :alt="brandTab"
                class="size-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </RouterLink>

            <SuperKidsProductCard
              v-for="product in brandProducts"
              :key="product.id"
              :product="product"
              :favorite="favorites.isFavorite(product.id)"
              :show-cart-discount="brandTab !== 'Converse'"
              @toggle-favorite="toggleFavorite"
              @add-to-cart="addToCart"
            />
          </div>

          <button
            type="button"
            class="absolute left-2 top-[34%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Önceki ürünler"
            @click="brandRail?.scrollBy({ left: -540, behavior: 'smooth' })"
          >
            <ArrowLeft :size="17" />
          </button>

          <button
            type="button"
            class="absolute right-2 top-[34%] hidden size-9 cursor-pointer place-items-center rounded-lg bg-neutral-900 text-white shadow-md transition-transform hover:scale-105 sm:grid"
            aria-label="Sonraki ürünler"
            @click="brandRail?.scrollBy({ left: 540, behavior: 'smooth' })"
          >
            <ArrowRight :size="17" />
          </button>
        </div>
      </section>`

src = src.replace(favSectionRe, favSectionNew)
fs.writeFileSync(kidsPath, src, 'utf8')
console.log('TAMAM: Sezonun Favori Markalari (Converse, Puma, Vans) guncellendi.')
