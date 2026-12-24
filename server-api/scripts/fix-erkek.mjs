import fs from 'node:fs'
import path from 'node:path'

const imgDir = path.resolve('public/images/catalog')
fs.mkdirSync(imgDir, { recursive: true })

async function downloadFile(urls, filename) {
  const list = Array.isArray(urls) ? urls : [urls]
  let lastErr = ''
  for (const url of list) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://www.superstep.com.tr/erkek/',
      },
    })
    if (res.ok) {
      fs.writeFileSync(path.join(imgDir, filename), Buffer.from(await res.arrayBuffer()))
      return
    }
    lastErr = `${filename}: HTTP ${res.status}`
  }
  throw new Error(lastErr)
}

// 1) Erkek mega menu afisi + koyu hizli filtre arka plan seridi
await downloadFile(
  [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/9bfd81f0-e4d9-4a2b-b9d8-f35f741a4fb4_size640_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/9bfd81f0-e4d9-4a2b-b9d8-f35f741a4fb4_size256_cropCenter.jpg',
  ],
  'mega-erkek-bestsellers.jpg'
)
await downloadFile(
  'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/21/ec47d721-3ed6-41d2-8115-0d83a135f494_size1920x240_cropCenter.png',
  'erkek-strip-bg.png'
)

const ERKEK_ITEMS = [
  { file: 'erkek-1-puma-palermo-beyaz.jpg', slug: 'puma-palermo-leather-unisex-beyaz-erkek', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Palermo Leather Unisex Beyaz Spor Ayakkabı', originalPrice: 6478, price: 3239, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 6, rating: 3.5, reviewCount: 4, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/24/59327903/4a20e46c-4b84-4db7-bfad-a67a5cc38c69_size640x640_cropCenter.jpg' },
  { file: 'erkek-2-puma-morphic-gri.jpg', slug: 'puma-morphic-base-unisex-gri', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Morphic Base Unisex Gri Spor Ayakkabı', originalPrice: 4439, price: 3700, discountRate: 17, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/05/70829543/19842bb2-47fa-4b8b-9c07-8a9b98d1269e_size640x640_cropCenter.jpg' },
  { file: 'erkek-3-adidas-superstar-kahve.jpg', slug: 'adidas-superstar-ii-erkek-kahverengi', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Superstar Ii Erkek Kahverengi Spor Ayakkabı', originalPrice: 8849, price: 4424, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/05/78368382/c38d21a3-b817-4f5e-98e3-ff6fa7988783_size640x640_cropCenter.jpg' },
  { file: 'erkek-4-adidas-spezial-beyaz.jpg', slug: 'adidas-handball-spezial-unisex-beyaz', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Handball Spezial Unisex Beyaz Spor Ayakkabı', originalPrice: 6599, price: 3299, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/11/76805539/10d892d0-ba81-41c9-9ad7-28d863477f6b_size640x640_cropCenter.jpg' },
  { file: 'erkek-5-nb-9060-siyah.jpg', slug: 'new-balance-9060-unisex-siyah', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Unisex Siyah Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 4.0, reviewCount: 9, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78268960/2e95414f-330e-475a-9049-b20bc3c61fc6_size640x640_cropCenter.jpg' },
  { file: 'erkek-6-nb-9060-gri.jpg', slug: 'new-balance-9060-unisex-gri', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Unisex Gri Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/25/78269298/d2f1e087-0e2d-4ff1-8e13-5c8cfe85d42b_size640x640_cropCenter.jpg' },
  { file: 'erkek-7-adidas-adistar-beyaz.jpg', slug: 'adidas-adistar-control-5-unisex-beyaz-erkek', brand: 'adidas', brandSlug: 'adidas', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'adidas Adistar Control 5 Unisex Beyaz Koşu Ayakkabısı', originalPrice: 7499, price: 3749, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 4.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/10/78301535/388e9ebb-1e54-43cb-9100-41bcec484a46_size640x640_cropCenter.jpg' },
  { file: 'erkek-8-puma-speedcat-siyah.jpg', slug: 'puma-speedcat-og-unisex-siyah', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Speedcat Og Unisex Siyah Spor Ayakkabı', originalPrice: 5919, price: 3700, discountRate: 37, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 8, rating: 3.5, reviewCount: 15, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/49402851/6a77e9f9-9971-4e77-908a-8ca48a8542ef_size640x640_cropCenter.jpg' },
  { file: 'erkek-9-puma-palermo-gri.jpg', slug: 'puma-palermo-moda-tongue-unisex-gri-erkek', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Palermo Moda Tongue Unisex Gri Spor Ayakkabı', originalPrice: 4799, price: 2999, discountRate: 38, cartDiscountRate: 20, lowestPrice10Days: true, colorCount: 4, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/17/49403166/7fe0c9f1-e24c-4bc8-bfb2-a9ab3b239e17_size640x640_cropCenter.jpg' },
  { file: 'erkek-10-nb-740-kahve.jpg', slug: 'new-balance-740-unisex-kahverengi', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Unisex Kahverengi Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 4.0, reviewCount: 2, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/22/78269209/f92aa947-7cbc-40bb-a0ff-f3bbbe80f525_size640x640_cropCenter.jpg' },
  { file: 'erkek-11-puma-easy-rider.jpg', slug: 'puma-easy-rider-mix-unisex-beyaz', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Easy Rider Mix Unisex Beyaz Spor Ayakkabı', originalPrice: 7399, price: 3700, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/49402908/80c2bb71-9505-45ac-ad4c-3185e19d1046_size640x640_cropCenter.jpg' },
  { file: 'erkek-12-nike-tech-fleece.jpg', slug: 'nike-tech-fleece-erkek-siyah-sweatshirt', brand: 'Nike', brandSlug: 'nike', category: 'Sweatshirt', categorySlug: 'sweatshirt', name: 'Nike Tech Fleece Erkek Siyah Sweatshirt', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 50, lowestPrice10Days: false, colorCount: 8, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/07/48586833/3bb0fad5-3026-4744-8d21-12738e7bbb87_size640x640_cropCenter.jpg' },
  { file: 'erkek-13-lacoste-lacivert-mont.jpg', slug: 'lacoste-erkek-hakim-yaka-kapitone-lacivert-mont', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Mont', categorySlug: 'mont', name: 'Erkek Hakim Yaka Kapitone Lacivert Mont', originalPrice: 29999, price: 7999, discountRate: 73, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/02/13/23766842/30b054d0-24fb-4d5f-85c2-a427142c4d74_size640x640_cropCenter.jpg' },
  { file: 'erkek-14-lacoste-kahve-mont.jpg', slug: 'lacoste-erkek-gomlek-yaka-kahverengi-mont', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Mont', categorySlug: 'mont', name: 'Erkek Gömlek Yaka Renk Bloklu Kahverengi Mont', originalPrice: 29999, price: 5999, discountRate: 80, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/07/12/31699569/5e721d7c-b5af-4825-900d-228ed9d1bf9c_size640x640_cropCenter.jpg' },
  { file: 'erkek-15-nb-9060-lifestyle-gri.jpg', slug: 'new-balance-9060-lifestyle-unisex-gri', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Lifestyle Unisex Gri Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770764/856f9cb5-3c49-46b9-b4f3-c0caf1ec9021_size640x640_cropCenter.jpg' },
  { file: 'erkek-16-nb-740-siyah.jpg', slug: 'new-balance-740-unisex-siyah', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Unisex Siyah Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78268896/12b60722-2fad-497d-ad4b-09d203d3feb9_size640x640_cropCenter.jpg' },
  { file: 'erkek-17-adidas-gazelle-yesil.jpg', slug: 'adidas-gazelle-indoor-unisex-yesil', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Gazelle Indoor Unisex Yeşil Spor Ayakkabı', originalPrice: 8149, price: 4074, discountRate: 50, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 2.0, reviewCount: 2, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/01/32162145/6567345d-4f1d-47d3-8f05-dbe9a4090979_size640x640_cropCenter.jpg' },
  { file: 'erkek-18-puma-ca-pro-beyaz.jpg', slug: 'puma-ca-pro-classic-2-unisex-beyaz-erkek', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Ca Pro Classic II Unisex Beyaz Spor Ayakkabı', originalPrice: 5599, price: 3500, discountRate: 37, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 7, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/75072885/338f723d-5cfb-4883-bef3-67e60df8d766_size640x640_cropCenter.jpg' },
  { file: 'erkek-19-puma-ca-pro-gri.jpg', slug: 'puma-ca-pro-classic-2-unisex-gri-erkek', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Ca Pro Classic II Unisex Beyaz Spor Ayakkabı', originalPrice: 6999, price: 3499, discountRate: 50, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 7, rating: 5.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/15/49403243/66446379-dcda-4346-b547-e8c341ce5592_size640x640_cropCenter.jpg' },
  { file: 'erkek-20-puma-army-trainer.jpg', slug: 'puma-army-trainer-unisex-siyah', brand: 'Puma', brandSlug: 'puma', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Army Trainer Unisex Siyah Spor Ayakkabı', originalPrice: 4200, price: 2800, discountRate: 33, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 4, rating: 1.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/01/16/2785708/de6c59d3-b98c-4a07-9bf2-8a15bbfc1fc8_size640x640_cropCenter.jpg' },
  { file: 'erkek-21-adidas-gazelle-bej.jpg', slug: 'adidas-gazelle-indoor-unisex-bej', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Gazelle Indoor Unisex Bej Spor Ayakkabı', originalPrice: 4319, price: 3600, discountRate: 17, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 1, rating: 1.0, reviewCount: 1, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76837182/e4383e51-dfc8-43e5-a1f0-b78741fc51b5_size640x640_cropCenter.jpg' },
  { file: 'erkek-22-anta-walking-beyaz.jpg', slug: 'anta-walking-3-erkek-beyaz', brand: 'Anta', brandSlug: 'anta', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'Anta Walking-3 Erkek Beyaz Spor Ayakkabı', originalPrice: 3999, price: 1599, discountRate: 60, cartDiscountRate: 0, lowestPrice10Days: true, colorCount: 3, rating: 5.0, reviewCount: 4, isBestseller: false, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/02/77640605/e72f55b9-1fd4-43e0-be2f-e0c256804a91_size640x640_cropCenter.jpg' },
  { file: 'erkek-23-nb-9060-gri-2.jpg', slug: 'new-balance-9060-lifestyle-unisex-gri-2', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Lifestyle Unisex Gri Spor Ayakkabı', originalPrice: 11990, price: 11990, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/5781456/d8a9c46c-9ddd-429b-8a3e-5b32d72920bb_size640x640_cropCenter.jpg' },
  { file: 'erkek-24-nb-740-beyaz.jpg', slug: 'new-balance-740-lifestyle-unisex-beyaz', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Lifestyle Unisex Beyaz Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 2.5, reviewCount: 2, isBestseller: true, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/26/75072435/e4a0bdb3-f95d-4455-b783-1ac23eed8bfc_size640x640_cropCenter.jpg' },
]

for (const item of ERKEK_ITEMS) {
  await downloadFile(item.url, item.file)
}
console.log('Erkek mega afisi, koyu serit arka plani ve 24 urun gorseli indirildi.')

// 2) products.json -> 24 gercek Erkek urununu Kadin urunlerine dokunmadan ekle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.gender === 'Erkek') || list[0]

const existingSalomon = list.find((p) => String(p.brand || '').toLowerCase() === 'salomon')
const salomonImgUrl = existingSalomon?.images?.[0]?.url || '/images/catalog/erkek-7-adidas-adistar-beyaz.jpg'

const palette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Gri', hex: '#6b7280' },
  { name: 'Kahverengi', hex: '#78350f' },
  { name: 'Lacivert', hex: '#1e3a8a' },
  { name: 'Yeşil', hex: '#166534' },
  { name: 'Bej', hex: '#d6c7b2' },
  { name: 'Krem', hex: '#e7e5e4' },
]

function buildColors(count) {
  const slice = palette.slice(0, Math.max(1, count))
  if (Array.isArray(tpl.colors) && tpl.colors[0] && typeof tpl.colors[0] === 'object') {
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
  if (Array.isArray(tpl.images) && tpl.images[0] && typeof tpl.images[0] === 'object') {
    return [{ ...tpl.images[0], url, alt }]
  }
  return [{ url, alt }]
}

const newSlugs = new Set(ERKEK_ITEMS.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const added = ERKEK_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `erkek-real-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: item.brand,
  ...('brandSlug' in tpl ? { brandSlug: item.brandSlug } : {}),
  gender: 'Erkek',
  ...('category' in tpl ? { category: item.category } : {}),
  ...('categorySlug' in tpl ? { categorySlug: item.categorySlug } : {}),
  price: item.price,
  originalPrice: item.originalPrice,
  discountRate: item.discountRate,
  cartDiscountRate: item.cartDiscountRate,
  lowestPrice10Days: item.lowestPrice10Days,
  isBestseller: item.isBestseller,
  isFeatured: true,
  isNew: false,
  rating: item.rating,
  reviewCount: item.reviewCount,
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

// Salomon kartina tiklandiginda Erkek listesinde mutlaka Salomon ciksin
const hasErkekSalomon = kept.some(
  (p) => String(p.brand || '').toLowerCase() === 'salomon' && (p.gender === 'Erkek' || p.gender === 'Unisex')
)
if (!hasErkekSalomon && existingSalomon) {
  added.push({
    ...existingSalomon,
    id: isNumericId ? nextId++ : 'erkek-salomon-1',
    slug: `${existingSalomon.slug}-erkek`,
    gender: 'Erkek',
  })
}

const kadinHead = kept.filter((p) => String(p.id).startsWith('kadin-real-'))
const rest = kept.filter((p) => !String(p.id).startsWith('kadin-real-'))
const updated = [...kadinHead, ...added, ...rest]

fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (${added.length} gercek Erkek urunu eklendi, Salomon gorseli: ${salomonImgUrl}).`)

// 3) CatalogProductCard.vue -> Indirimsiz urunde "SEPETTE %50 INDIRIM", indirimlide "SEPETTE EK %15 INDIRIM"
const cardPath = path.resolve('app/components/molecules/CatalogProductCard.vue')
let cardSrc = fs.readFileSync(cardPath, 'utf8').replace(/\r\n/g, '\n')
cardSrc = cardSrc.replace(
  'SEPETTE EK %{{ cartDiscountRate }} İNDİRİM :',
  '{{ product.discountRate ? `SEPETTE EK %${cartDiscountRate} İNDİRİM :` : `SEPETTE %${cartDiscountRate} İNDİRİM :` }}'
)
fs.writeFileSync(cardPath, cardSrc, 'utf8')

// 4) AppHeader.vue -> Yalnizca Erkek Mega Menu icerigini ve gercek afisini guncelle
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let headerSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

if (!headerSrc.includes('promoHideOverlay?: boolean')) {
  headerSrc = headerSrc.replace(
    '  promoTo: string\n  pills: MegaLink[]',
    '  promoTo: string\n  promoHideOverlay?: boolean\n  pills: MegaLink[]'
  )
}

headerSrc = headerSrc.replace(
  '<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">',
  '<div v-if="!activeMega.promoHideOverlay" class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">'
)

const erkekMegaRe = /  Erkek: \{[\s\S]*?\n  \},\n  Çocuk:/
if (!erkekMegaRe.test(headerSrc)) {
  throw new Error('AppHeader.vue icinde Erkek mega menu blogu bulunamadi')
}

const erkekMegaNew = `  Erkek: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/sneaker' },
          { label: 'Bot & Çizme', to: '/kategori/bot' },
          { label: 'Outdoor Ayakkabı', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yürüyüş Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Sandalet & Terlik', to: '/arama?q=terlik' },
          { label: 'Tümünü Gör', to: '/kategori/erkek', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Polar', to: '/kategori/giyim' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Triko & Kazak', to: '/kategori/giyim' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Pantolon', to: '/kategori/giyim' },
          { label: 'Gömlek', to: '/kategori/giyim' },
          { label: 'Boxer', to: '/kategori/giyim' },
          { label: 'Deniz Şortu', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Şapka & Bere', to: '/kategori/canta' },
          { label: 'Çanta & Cüzdan', to: '/kategori/canta' },
          { label: 'Çorap', to: '/kategori/canta' },
          { label: 'Spor Aksesuarları', to: '/kategori/canta' },
          { label: 'Valiz', to: '/kategori/canta' },
          { label: 'Figür', to: '/kategori/canta' },
          { label: 'Basketbol Topu', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Tüm Markalar', to: '/marka/nike', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/mega-erkek-bestsellers.jpg',
    promoLabel: 'BESTSELLERS',
    promoTo: '/kategori/erkek',
    promoHideOverlay: true,
    pills: [
      { label: 'New Balance 740', to: '/arama?q=740' },
      { label: 'Vans Sk8', to: '/arama?q=sk8' },
      { label: 'Puma Speedcat', to: '/arama?q=speedcat' },
      { label: 'adidas Spezial', to: '/arama?q=spezial' },
    ],
  },
  Çocuk:`

headerSrc = headerSrc.replace(erkekMegaRe, erkekMegaNew)
fs.writeFileSync(headerPath, headerSrc, 'utf8')
console.log('AppHeader.vue Erkek mega menusu guncellendi.')

// 5) app/pages/kategori/[slug].vue -> Yalnizca slug === "erkek" icin koyu 4 kartli hizli filtre seridi
const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

if (!catSrc.includes('interface QuickCard')) {
  catSrc = catSrc.replace(
    'interface QuickPill {\n  label: string\n  type: \'brand\' | \'category\'\n  targets: string[]\n}',
    `interface QuickPill {
  label: string
  type: 'brand' | 'category'
  targets: string[]
}

interface QuickCard extends QuickPill {
  image: string
}`
  )
}

const erkekCardsBlock = `const erkekQuickCards: QuickCard[] = [
  { label: 'New Balance', type: 'brand', targets: ['New Balance'], image: '/images/catalog/erkek-5-nb-9060-siyah.jpg' },
  { label: 'Salomon', type: 'brand', targets: ['Salomon'], image: '${salomonImgUrl}' },
  { label: 'Ceket & Mont', type: 'category', targets: ['Mont', 'Ceket', 'Dış Giyim'], image: '/images/catalog/erkek-13-lacoste-lacivert-mont.jpg' },
  { label: 'Sweatshirt & Hoodie', type: 'category', targets: ['Sweatshirt', 'Giyim'], image: '/images/catalog/erkek-12-nike-tech-fleece.jpg' },
]`

if (!catSrc.includes('const erkekQuickCards')) {
  catSrc = catSrc.replace(
    'const quickPills = computed<QuickPill[]>(() => [',
    `${erkekCardsBlock}\n\nconst quickPills = computed<QuickPill[]>(() => [`
  )
}

catSrc = catSrc.replace('<div class="bg-white">', '<div class="overflow-x-clip bg-white">')

const pillsBlockRe = /<!-- Hizli Filtre Hap Butonlari -->[\s\S]*?<!-- Soldan Acilan Filtre Cekmecesi -->/
if (!pillsBlockRe.test(catSrc)) {
  throw new Error('kategori/[slug].vue icinde Hizli Filtre blogu bulunamadi')
}

const newQuickFiltersBlock = `<!-- Hizli Filtre Alani (Erkek: Koyu 4 Kartli Serit, Digerleri: Hap Butonlar) -->
        <div v-if="slug === 'erkek'" class="relative left-1/2 mt-5 w-screen -translate-x-1/2">
          <div class="relative pb-5 pt-4">
            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 top-6 bg-[#24272c] bg-cover bg-center"
              style="background-image: url('/images/catalog/erkek-strip-bg.png')"
              aria-hidden="true"
            />
            <div class="relative mx-auto max-w-[1440px] px-4 sm:px-8">
              <div class="flex flex-wrap items-center gap-3">
                <button
                  v-for="card in erkekQuickCards"
                  :key="card.label"
                  type="button"
                  class="group flex h-[142px] w-[142px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-md bg-[#f5f5f5] px-2.5 pb-2.5 pt-2 transition-all sm:h-[148px] sm:w-[150px]"
                  :class="isPillActive(card) ? 'ring-2 ring-black shadow-md' : 'hover:shadow-md'"
                  @click="toggleQuickPill(card)"
                >
                  <div class="flex h-[102px] w-full items-center justify-center overflow-hidden">
                    <img
                      :src="card.image"
                      :alt="card.label"
                      class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span class="text-[11px] font-medium text-neutral-900 underline underline-offset-2">
                    {{ card.label }}
                  </span>
                </button>

                <button
                  v-if="activeFilterTotal"
                  type="button"
                  class="ml-2 cursor-pointer rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-neutral-950 shadow-xs hover:bg-white"
                  @click="clearFilters"
                >
                  Filtreleri Temizle
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            v-for="pill in quickPills"
            :key="pill.label"
            type="button"
            class="cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors"
            :class="
              isPillActive(pill)
                ? 'border-black bg-black text-white'
                : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
            "
            @click="toggleQuickPill(pill)"
          >
            {{ pill.label }}
          </button>

          <button
            v-if="activeFilterTotal"
            type="button"
            class="ml-1 cursor-pointer text-xs font-semibold text-neutral-500 underline underline-offset-4 hover:text-black"
            @click="clearFilters"
          >
            Filtreleri Temizle
          </button>
        </div>

        <!-- Soldan Acilan Filtre Cekmecesi -->`

catSrc = catSrc.replace(pillsBlockRe, newQuickFiltersBlock)
fs.writeFileSync(catPath, catSrc, 'utf8')
console.log('TAMAM: Erkek Mega Menu, 4 farkli fotografli koyu hizli filtre seridi ve 24 urun uygulandi.')
