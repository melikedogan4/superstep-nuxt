import fs from 'node:fs'
import path from 'node:path'

const kidsImgDir = path.resolve('public/images/superkids')
const catImgDir = path.resolve('public/images/catalog')
fs.mkdirSync(kidsImgDir, { recursive: true })
fs.mkdirSync(catImgDir, { recursive: true })

async function downloadFile(urls, targetPath) {
  const list = Array.isArray(urls) ? urls : [urls]
  let lastErr = ''
  for (const url of list) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: 'https://www.superstep.com.tr/superkids/',
      },
    })
    if (res.ok) {
      fs.writeFileSync(targetPath, Buffer.from(await res.arrayBuffer()))
      return
    }
    lastErr = `${path.basename(targetPath)}: HTTP ${res.status}`
  }
  throw new Error(lastErr)
}

// 1) Mega menu gorsellerini indir
const MEGA_IMAGES = {
  'mega-kiz-ayakkabi.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/047d3485-c16d-400b-8f2e-06837726b194_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/047d3485-c16d-400b-8f2e-06837726b194_size236_cropCenter.jpg',
  ],
  'mega-kiz-giyim.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/d82e356c-b875-494d-a6d6-a924bce20d17_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/d82e356c-b875-494d-a6d6-a924bce20d17_size236_cropCenter.jpg',
  ],
  'mega-kiz-yas.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/8fec0ca3-5b2d-44f2-bae1-7f05b01b5e06_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/8fec0ca3-5b2d-44f2-bae1-7f05b01b5e06_size236_cropCenter.jpg',
  ],
  'mega-kiz-markalar.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/87964af2-cf2f-4e95-ac3c-aebd437d2cb8_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/87964af2-cf2f-4e95-ac3c-aebd437d2cb8_size236_cropCenter.jpg',
  ],
  'mega-kiz-promo.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/ccd6cdcd-892b-4904-b095-ea6a13c60592_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/ccd6cdcd-892b-4904-b095-ea6a13c60592_size256_cropCenter.jpg',
  ],
  'mega-erkek-ayakkabi.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/beb595f8-6292-4b22-8b68-7e670ad4073b_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/beb595f8-6292-4b22-8b68-7e670ad4073b_size236_cropCenter.jpg',
  ],
  'mega-erkek-giyim.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/ebfac95e-6b93-48fe-9cc8-0fe97652cb7f_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/ebfac95e-6b93-48fe-9cc8-0fe97652cb7f_size236_cropCenter.jpg',
  ],
  'mega-erkek-yas.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/b1a267e2-0cef-4c7b-888f-d6c3df4e0366_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/b1a267e2-0cef-4c7b-888f-d6c3df4e0366_size236_cropCenter.jpg',
  ],
  'mega-erkek-markalar.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/70857ca9-5a73-4c59-9929-8253fd4f1088_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/70857ca9-5a73-4c59-9929-8253fd4f1088_size236_cropCenter.jpg',
  ],
  'mega-erkek-promo.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/18ce7479-a18b-4f0b-8c44-a629ea3da8b3_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/18ce7479-a18b-4f0b-8c44-a629ea3da8b3_size256_cropCenter.jpg',
  ],
  'mega-aks-cocuk.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/23/fc0420a6-ef5f-4478-a779-b680fba69667_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/23/fc0420a6-ef5f-4478-a779-b680fba69667_size236_cropCenter.jpg',
  ],
  'mega-aks-markalar.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/06/29/72bba2b9-b3c6-42fd-beb6-88b8b7d955f5_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/06/29/72bba2b9-b3c6-42fd-beb6-88b8b7d955f5_size236_cropCenter.jpg',
  ],
  'mega-aks-promo.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/e747d7e5-0f61-4cd6-ae52-612e3d32921c_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/e747d7e5-0f61-4cd6-ae52-612e3d32921c_size256_cropCenter.jpg',
  ],
  'mega-markalar-top.jpg': [
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/9846cf04-4aa8-4b7f-abe2-5570a25a1026_size384_cropCenter.jpg',
    'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/9846cf04-4aa8-4b7f-abe2-5570a25a1026_size256_cropCenter.jpg',
  ],
}

for (const [filename, urls] of Object.entries(MEGA_IMAGES)) {
  await downloadFile(urls, path.join(kidsImgDir, filename))
}

// 2) Kiz Cocuk (20) ve Erkek Cocuk (20) gercek urun listeleri (tekillestirilmis + sira korumali)
const KIDS_CATALOG = [
  // ORTAK & KIZ COCUK / ERKEK COCUK
  { slug: 'lacoste-l003-neo-shot-cocuk-siyah', file: 'cocuk-lacoste-l003-siyah.jpg', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Sneaker', categorySlug: 'sneaker', name: 'Lacoste L003 Neo Shot Çocuk Siyah Spor Ayakkabı', originalPrice: 4990, price: 3742, discountRate: 25, lowestPrice10Days: true, advantageousPrice: false, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 1, erkekOrder: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/11/77570216/5362aa67-70e2-4ae5-bbac-50e82c560b05_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-cocuk-pembe-1', file: 'cocuk-nb-9060-pembe-1.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Çocuk Pembe Spor Ayakkabı', originalPrice: 5299, price: 5299, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268267/ae08a026-7451-4dae-a436-b73fa93d02aa_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-cocuk-beyaz-mint', file: 'cocuk-nb-530-beyaz-mint.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Çocuk Beyaz Spor Ayakkabı', originalPrice: 4299, price: 4299, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/11/76771308/107fe4be-e1b4-452d-a85b-5fb5b66933d4_size640x640_cropCenter.jpg' },
  { slug: 'nb-740-lifestyle-cocuk-beyaz-pembe', file: 'cocuk-nb-740-beyaz-pembe.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Lifestyle Çocuk Beyaz Spor Ayakkabı', originalPrice: 3999, price: 3999, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 4, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770888/07db800b-df54-4062-a204-6b9ea4b0b18e_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-bebek-beyaz', file: 'cocuk-nb-530-bebek-beyaz.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Bebek Beyaz Spor Ayakkabı', originalPrice: 3799, price: 3799, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 5, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/17/75073557/233196be-dd4f-44d3-927d-1b5db709959d_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-cocuk-beyaz-mor', file: 'cocuk-nb-530-beyaz-mor.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Çocuk Beyaz Spor Ayakkabı', originalPrice: 3999, price: 3999, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/01/75333221/ab735549-3b56-4a7f-ae4d-e9a4d7e747bc_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-cf-el-bebek-gri', file: 'cocuk-adidas-samba-bebek-gri.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba Og Cf El I Bebek Gri Spor Ayakkabı', originalPrice: 3299, price: 3299, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 7, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/02/75024047/5879eadf-6b1a-4e2f-bed4-763a2bffc441_size640x640_cropCenter.jpg' },
  { slug: 'crocs-classic-glitter-bebek-pembe', file: 'cocuk-crocs-glitter-pembe.jpg', brand: 'Crocs', brandSlug: 'crocs', category: 'Terlik', categorySlug: 'terlik', name: 'Crocs Classic Glitter Clog Bebek Pembe Terlik', originalPrice: 2209, price: 2209, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 8, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/07/73427146/0a121bd2-4069-4506-b080-f6e17a76b6b8_size640x640_cropCenter.jpg' },
  { slug: 'adidas-flounder-bebek-sari-sandalet', file: 'cocuk-adidas-flounder-sari.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sandalet', categorySlug: 'sandalet', name: 'adidas Flounder Bebek Sarı Sandalet', originalPrice: 1499, price: 1499, discountRate: 0, lowestPrice10Days: false, advantageousPrice: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 9, erkekOrder: 5, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/31/51957172/6ec9a8d3-cd2f-4116-9f1c-262789ef857e_size640x640_cropCenter.jpg' },
  { slug: 'adidas-vl-court-30-bebek-beyaz', file: 'cocuk-adidas-vl-court-beyaz.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas VL Court 3.0 Bebek Beyaz Spor Ayakkabı', originalPrice: 2749, price: 1374, discountRate: 50, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 4.0, reviewCount: 1, isBestseller: true, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 10, erkekOrder: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/21/51957714/e069d11e-a0f9-4339-81e4-27d7fafaa6c1_size640x640_cropCenter.jpg' },
  { slug: 'crocs-crocband-clog-lacivert-cocuk', file: 'cocuk-crocs-crocband-lacivert.jpg', brand: 'Crocs', brandSlug: 'crocs', category: 'Terlik', categorySlug: 'terlik', name: 'Crocs Crocband Clog Lacivert Çocuk Terlik', originalPrice: 2574, price: 2574, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 7, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 11, erkekOrder: 10, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/10/24/408952/80e3d4c4-161d-4907-a682-6c553867abb7_size640x640_cropCenter.jpg' },
  { slug: 'crocs-crocband-clog-pembe-cocuk', file: 'cocuk-crocs-crocband-pembe.jpg', brand: 'Crocs', brandSlug: 'crocs', category: 'Terlik', categorySlug: 'terlik', name: 'Crocs Crocband Clog Çocuk Pembe Terlik', originalPrice: 2574, price: 2574, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 7, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 12, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/07/29/408951/545bd526-88b2-4ccd-a51d-9e70d552461b_size640x640_cropCenter.jpg' },
  { slug: 'birkenstock-arizona-nubuk-cocuk-kahve', file: 'cocuk-birkenstock-arizona-kahve.jpg', brand: 'Birkenstock', brandSlug: 'birkenstock', category: 'Terlik', categorySlug: 'terlik', name: 'Birkenstock Arizona Nubuk Unisex Kahverengi Terlik', originalPrice: 6999, price: 6999, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 13, erkekOrder: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/16/141716/4822d13b-e18c-40b8-97a8-e35c14158ea6_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-cocuk-pembe', file: 'cocuk-nb-530-pembe.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Çocuk Pembe Spor Ayakkabı', originalPrice: 4699, price: 4699, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 15, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/10/78268407/e4ac51b7-faae-4577-98f0-df090e2f7af9_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-cocuk-pembe-2', file: 'cocuk-nb-9060-pembe-2.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Çocuk Pembe Spor Ayakkabı', originalPrice: 5899, price: 5899, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: true, kidsGroups: ['kiz-cocuk'], kizOrder: 16, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268479/3bcc54ca-1fdc-4bb5-b5d2-1e015e46c607_size640x640_cropCenter.jpg' },
  { slug: 'lacoste-powercourt-cocuk-beyaz-1', file: 'cocuk-lacoste-powercourt-1.jpg', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Sneaker', categorySlug: 'sneaker', name: 'Lacoste Powercourt Çocuk Beyaz Spor Ayakkabı', originalPrice: 2618, price: 1999, discountRate: 24, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 17, erkekOrder: 14, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/23/78271300/ea8add5c-b0cb-49ac-a444-7b01ca557e0b_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-quickon-cocuk-beyaz', file: 'cocuk-adidas-samba-quickon.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba Quickon Çocuk Beyaz Spor Ayakkabı', originalPrice: 4749, price: 4749, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk', 'erkek-cocuk'], kizOrder: 18, erkekOrder: 16, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/10/78269574/009c5ff7-df3a-4803-a551-f9c520473976_size640x640_cropCenter.jpg' },
  { slug: 'lacoste-powercourt-cocuk-beyaz-2', file: 'cocuk-lacoste-powercourt-2.jpg', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Sneaker', categorySlug: 'sneaker', name: 'Lacoste Powercourt Çocuk Beyaz Spor Ayakkabı', originalPrice: 3490, price: 2617, discountRate: 25, lowestPrice10Days: true, advantageousPrice: false, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 19, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/14/77859571/bd86befb-6466-4a4f-aa78-dd02da7e0cf1_size640x640_cropCenter.jpg' },
  { slug: 'nb-740-lifestyle-cocuk-beyaz-2', file: 'cocuk-nb-740-beyaz-2.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Lifestyle Çocuk Beyaz Spor Ayakkabı', originalPrice: 4599, price: 4599, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['kiz-cocuk'], kizOrder: 20, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/12/76771402/7cf97115-1f75-4413-add6-41c2b24434a4_size640x640_cropCenter.jpg' },

  // ERKEK COCUK OZEL
  { slug: 'converse-chuck-taylor-cocuk-siyah-low', file: 'cocuk-converse-siyah-low.jpg', brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Chuck Taylor All Star Çocuk Siyah Sneaker', originalPrice: 3499, price: 3499, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142727/7ac76c55-5eea-401f-ab85-ec4711f160ac_size640x640_cropCenter.jpg' },
  { slug: 'adidas-tironoster-set-cocuk-yesil', file: 'cocuk-adidas-tironoster-yesil.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Giyim', categorySlug: 'giyim', name: 'adidas Tironoster Set Çocuk Yeşil Şort Takımı', originalPrice: 2099, price: 1679, discountRate: 20, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76804942/4fb81308-79bb-49af-8555-a4ce2d303464_size640x640_cropCenter.jpg' },
  { slug: 'converse-run-star-trainer-cocuk-krem', file: 'cocuk-converse-run-star-krem.jpg', brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Run Star Trainer Çocuk Krem Sneaker', originalPrice: 3999, price: 2399, discountRate: 40, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 4, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/04/02/77391001/e79e118b-f6a4-4dcc-9187-1ce53b170ee8_size640x640_cropCenter.jpg' },
  { slug: 'adidas-superstar-2-cf-cocuk-beyaz', file: 'cocuk-adidas-superstar-cf.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Superstar II Cf Çocuk Beyaz Spor Ayakkabı', originalPrice: 4749, price: 2374, discountRate: 50, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 7, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/12/52097877/ef66c332-151d-4fb7-97c9-f3206b5039cc_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-bebek-siyah', file: 'cocuk-adidas-samba-bebek-siyah.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba OG Bebek Siyah Spor Ayakkabı', originalPrice: 3399, price: 3399, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 8, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/02/48477098/65708994-6296-41d8-80f1-5d370184d183_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-cocuk-beyaz', file: 'cocuk-adidas-samba-cocuk-beyaz.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba OG Çocuk Beyaz Spor Ayakkabı', originalPrice: 4099, price: 3279, discountRate: 20, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 9, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/01/28/21589400/46bed8c4-7872-4b12-af50-177251aae1f5_size640x640_cropCenter.jpg' },
  { slug: 'converse-chuck-taylor-hi-cocuk-siyah', file: 'cocuk-converse-hi-siyah.jpg', brand: 'Converse', brandSlug: 'converse', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Chuck Taylor All Star Hi Çocuk Siyah Sneaker', originalPrice: 3699, price: 2589, discountRate: 30, lowestPrice10Days: true, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 13, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/142710/c1ae5e3c-b6c7-4cff-8a70-fda101ca2bec_size640x640_cropCenter.jpg' },
  { slug: 'adidas-grand-court-minnie-kirmizi', file: 'cocuk-adidas-grand-court-kirmizi.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Grand Court Minnie Comfort Çocuk Kırmızı Spor Ayakkabı', originalPrice: 3049, price: 3049, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 15, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278245/47b18b7e-c6e5-4c91-9bdd-d26f3de609d1_size640x640_cropCenter.jpg' },
  { slug: 'crocs-classic-glow-paint-cocuk-beyaz', file: 'cocuk-crocs-glow-paint-beyaz.jpg', brand: 'Crocs', brandSlug: 'crocs', category: 'Terlik', categorySlug: 'terlik', name: 'Crocs Classic Glow Paint Splattercgt Çocuk Beyaz Sandalet', originalPrice: 2934, price: 2934, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 17, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/06/29/78265090/6dd58c60-ca7e-4dea-9255-a2c46121d097_size640x640_cropCenter.jpg' },
  { slug: 'lacoste-cocuk-regular-fit-mavi-polo', file: 'cocuk-lacoste-mavi-polo.jpg', brand: 'Lacoste', brandSlug: 'lacoste', category: 'Giyim', categorySlug: 'giyim', name: 'Lacoste Çocuk Regular Fit Polo Yaka Mavi Polo', originalPrice: 4890, price: 3668, discountRate: 25, lowestPrice10Days: true, advantageousPrice: false, colorCount: 3, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 18, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/22/78061957/22fd2c67-c7a4-4af3-bc9f-24cdcfafc391_size640x640_cropCenter.jpg' },
  { slug: 'adidas-altaswim-3-cocuk-siyah-terlik', file: 'cocuk-adidas-altaswim-siyah.jpg', brand: 'adidas', brandSlug: 'adidas', category: 'Terlik', categorySlug: 'terlik', name: 'adidas Altaswim 3 Çocuk Siyah Terlik', originalPrice: 2099, price: 2099, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 19, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76803440/55916c77-6078-4a44-bfe0-23a9ad05056a_size640x640_cropCenter.jpg' },
  { slug: 'nb-1906-lifestyle-cocuk-yesil', file: 'cocuk-nb-1906-yesil.jpg', brand: 'New Balance', brandSlug: 'new-balance', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 1906 Lifestyle Çocuk Yeşil Spor Ayakkabı', originalPrice: 6299, price: 6299, discountRate: 0, lowestPrice10Days: false, advantageousPrice: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, kidsGroups: ['erkek-cocuk'], erkekOrder: 20, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/11/76770569/23ea9861-d73b-4ce2-96de-6986f4ccd8ac_size640x640_cropCenter.jpg' },
]

for (const item of KIDS_CATALOG) {
  await downloadFile(item.url, path.join(catImgDir, item.file))
}
console.log(`14 mega menu gorseli + ${KIDS_CATALOG.length} cocuk urun gorseli indirildi.`)

// 3) products.json -> Mevcut urunlere dokunmadan yalnizca yeni Kiz/Erkek Cocuk urunlerini ekle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.gender === 'Çocuk') || list[0]

const palette = [
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Siyah', hex: '#111827' },
  { name: 'Pembe', hex: '#f472b6' },
  { name: 'Lacivert', hex: '#1e3a8a' },
  { name: 'Mavi', hex: '#2563eb' },
  { name: 'Kırmızı', hex: '#dc2626' },
  { name: 'Yeşil', hex: '#16a34a' },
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

// Zaten products.json'da bulunan 2 Converse urunune Kiz/Erkek Cocuk sirasi ekle
for (const p of list) {
  if (p.slug === 'converse-chuck-taylor-cocuk-pembe') {
    p.kidsGroups = ['kiz-cocuk']
    p.kizOrder = 14
  }
  if (p.slug === 'converse-chuck-taylor-bebek-kirmizi') {
    p.kidsGroups = ['erkek-cocuk']
    p.erkekOrder = 12
  }
}

const newSlugs = new Set(KIDS_CATALOG.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const added = KIDS_CATALOG.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `kids-cat-${idx + 1}`,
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
  cartDiscountRate: 0,
  lowestPrice10Days: item.lowestPrice10Days,
  advantageousPrice: item.advantageousPrice,
  isBestseller: item.isBestseller,
  isFeatured: true,
  isNew: false,
  rating: item.rating,
  reviewCount: item.reviewCount,
  kidsGroups: item.kidsGroups,
  ...(item.kizOrder ? { kizOrder: item.kizOrder } : {}),
  ...(item.erkekOrder ? { erkekOrder: item.erkekOrder } : {}),
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updated = [...kept, ...added]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (${added.length} cocuk katalog urunu eklendi).`)

// 4) CatalogProductCard.vue -> "Avantajli Fiyat" etiketi destegi ekle
const cardPath = path.resolve('app/components/molecules/CatalogProductCard.vue')
let cardSrc = fs.readFileSync(cardPath, 'utf8').replace(/\r\n/g, '\n')
if (!cardSrc.includes('advantageousPrice')) {
  cardSrc = cardSrc.replace(
    '  cartDiscountRate?: number\n}',
    '  cartDiscountRate?: number\n  advantageousPrice?: boolean\n}'
  )
  cardSrc = cardSrc.replace(
    '        <span>Son 10 Günün En Düşük Fiyatı</span>\n      </p>',
    `        <span>Son 10 Günün En Düşük Fiyatı</span>
      </p>

      <p
        v-else-if="ext.advantageousPrice"
        class="mt-1 flex items-center gap-1 text-[10px] font-medium leading-4 text-rose-600"
      >
        <svg
          class="size-3 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M2 5l4 4 3-3 5 5" />
          <path d="M10.5 11H14V7.5" />
        </svg>
        <span>Avantajlı Fiyat</span>
      </p>`
  )
  fs.writeFileSync(cardPath, cardSrc, 'utf8')
}

// 5) AppHeader.vue -> SuperStep COCUK paneli + SuperKids (KIZ COCUK, ERKEK COCUK, AKSESUAR, MARKALAR) hover panelleri
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let headerSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

// a) Interface genisletmesi
if (!headerSrc.includes('image?: string')) {
  headerSrc = headerSrc.replace(
    'interface MegaColumn {\n  title: string\n  links: MegaLink[]\n}',
    `interface MegaColumn {
  title: string
  image?: string
  imageTo?: string
  links: MegaLink[]
}`
  )
}
if (!headerSrc.includes("layout?: 'columns' | 'brands'")) {
  headerSrc = headerSrc.replace(
    'interface MegaMenuData {\n  columns: MegaColumn[]',
    `interface MegaMenuData {
  layout?: 'columns' | 'brands'
  columns: MegaColumn[]`
  )
}

// b) channel -> /kategori/kiz-cocuk ve /kategori/erkek-cocuk sayfalarini kids kanali say
headerSrc = headerSrc.replace(
  "if (route.path.startsWith('/superkids')) return 'kids'",
  "if (route.path.startsWith('/superkids') || route.path.startsWith('/kategori/kiz-cocuk') || route.path.startsWith('/kategori/erkek-cocuk')) return 'kids'"
)

// c) kids links -> KIZ COCUK ve ERKEK COCUK kendi listeleme sayfalarina gitsin
headerSrc = headerSrc.replace(
  "{ label: 'KIZ ÇOCUK', to: '/superkids' },\n      { label: 'ERKEK ÇOCUK', to: '/superkids' },",
  "{ label: 'KIZ ÇOCUK', to: '/kategori/kiz-cocuk' },\n      { label: 'ERKEK ÇOCUK', to: '/kategori/erkek-cocuk' },"
)

// d) SuperStep COCUK mega menusunu gercek 4 resimli sutun + ONE CIKANLAR + 4 hap buton olarak guncelle
const cocukMegaRe = /  Çocuk: \{[\s\S]*?\n  \},\n  Giyim:/
if (!cocukMegaRe.test(headerSrc)) {
  throw new Error('AppHeader.vue icinde Cocuk mega menusu bulunamadi')
}

const cocukMegaNew = `  Çocuk: {
    columns: [
      {
        title: 'Kız Çocuk',
        image: '/images/superkids/mega-kiz-giyim.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/kiz-cocuk' },
          { label: 'Bot & Çizme', to: '/kategori/kiz-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/kiz-cocuk' },
          { label: 'Sweatshirt', to: '/kategori/kiz-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Erkek Çocuk',
        image: '/images/superkids/mega-erkek-yas.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/erkek-cocuk' },
          { label: 'Bot & Outdoor', to: '/kategori/erkek-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/erkek-cocuk' },
          { label: 'Sweatshirt', to: '/kategori/erkek-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        image: '/images/superkids/mega-aks-cocuk.jpg',
        imageTo: '/kategori/canta',
        links: [
          { label: 'Çanta', to: '/kategori/canta' },
          { label: 'Şapka & Bere', to: '/kategori/canta' },
          { label: 'Termos', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-kiz-markalar.jpg',
        imageTo: '/superkids',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Tüm Markalar', to: '/superkids', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-kiz-promo.jpg',
    promoLabel: 'ÖNE ÇIKANLAR',
    promoTo: '/superkids',
    promoHideOverlay: true,
    pills: [
      { label: 'UGG', to: '/marka/ugg' },
      { label: 'adidas Samba', to: '/arama?q=samba' },
      { label: 'New Balance 9060', to: '/arama?q=9060' },
      { label: 'İndirim', to: '/kampanyalar' },
    ],
  },
  Giyim:`

headerSrc = headerSrc.replace(cocukMegaRe, cocukMegaNew)

// e) SuperKids kanali mega menulerini ekle ve activeMega/openMega'yi kids kanalina ac
const kidsMegaDefs = `
const kidsBrandColumns: MegaLink[][] = [
  [
    { label: 'adidas', to: '/marka/adidas' },
    { label: 'Anta', to: '/arama?q=anta' },
    { label: 'Birkenstock', to: '/arama?q=birkenstock' },
    { label: 'Champion', to: '/arama?q=champion' },
    { label: 'Crocs', to: '/arama?q=crocs' },
    { label: 'Converse', to: '/marka/converse' },
    { label: 'Eastpak', to: '/kategori/canta' },
    { label: 'Funko', to: '/kategori/canta' },
    { label: 'GAP', to: '/superkids' },
    { label: 'Goorin Bros', to: '/kategori/canta' },
  ],
  [
    { label: 'Havaianas', to: '/superkids' },
    { label: 'Herschel', to: '/kategori/canta' },
    { label: 'Igor', to: '/superkids' },
    { label: 'Lacoste', to: '/marka/lacoste' },
    { label: 'New Balance', to: '/marka/new-balance' },
    { label: 'New Era', to: '/kategori/canta' },
    { label: 'Nike', to: '/marka/nike' },
    { label: 'Puma', to: '/marka/puma' },
    { label: 'Skechers', to: '/marka/skechers' },
    { label: 'Slipstop', to: '/superkids' },
  ],
  [
    { label: 'Stanley', to: '/kategori/canta' },
    { label: 'Timberland', to: '/marka/timberland' },
    { label: 'The North Face', to: '/marka/the-north-face' },
    { label: 'Tommy Hilfiger', to: '/superkids' },
    { label: 'UGG', to: '/marka/ugg' },
    { label: 'Vans', to: '/marka/vans' },
  ],
]

const kidsBrandLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const mutedBrandLetters = new Set(['Q', 'W', 'X', 'Y', 'Z'])

const kidsMegaMenus: Record<string, MegaMenuData> = {
  'KIZ ÇOCUK': {
    columns: [
      {
        title: 'Kız Çocuk Ayakkabı',
        image: '/images/superkids/mega-kiz-ayakkabi.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/kiz-cocuk' },
          { label: 'Bot & Çizme', to: '/kategori/kiz-cocuk' },
          { label: 'Sandalet & Terlik', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Kız Çocuk Giyim',
        image: '/images/superkids/mega-kiz-giyim.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Sweatshirt', to: '/kategori/kiz-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/kiz-cocuk' },
          { label: 'Eşofman', to: '/kategori/kiz-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/kiz-cocuk' },
          { label: 'Tayt & Şort', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Yaşa Göre Çocuk',
        image: '/images/superkids/mega-kiz-yas.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Bebek (0-3 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Küçük Çocuk (3-7 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Genç Çocuk (7-15 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-kiz-markalar.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-kiz-promo.jpg',
    promoLabel: 'Öne Çıkanlar',
    promoTo: '/kategori/kiz-cocuk',
    promoHideOverlay: true,
    pills: [],
  },
  'ERKEK ÇOCUK': {
    columns: [
      {
        title: 'Erkek Çocuk Ayakkabı',
        image: '/images/superkids/mega-erkek-ayakkabi.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/erkek-cocuk' },
          { label: 'Bot & Outdoor', to: '/kategori/erkek-cocuk' },
          { label: 'Sandalet & Terlik', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Erkek Çocuk Giyim',
        image: '/images/superkids/mega-erkek-giyim.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Sweatshirt', to: '/kategori/erkek-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/erkek-cocuk' },
          { label: 'Eşofman', to: '/kategori/erkek-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/erkek-cocuk' },
          { label: 'Şort', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Yaşa Göre Çocuk',
        image: '/images/superkids/mega-erkek-yas.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Bebek (0-3 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Küçük Çocuk (3-7 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Genç Çocuk (7-15 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-erkek-markalar.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-erkek-promo.jpg',
    promoLabel: 'Yeni Gelenler',
    promoTo: '/kategori/erkek-cocuk',
    promoHideOverlay: true,
    pills: [],
  },
  AKSESUAR: {
    columns: [
      {
        title: 'Çocuk Aksesuarları',
        image: '/images/superkids/mega-aks-cocuk.jpg',
        imageTo: '/kategori/canta',
        links: [
          { label: 'Şapka', to: '/kategori/canta' },
          { label: 'Termos', to: '/kategori/canta' },
          { label: 'Çanta', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-aks-markalar.jpg',
        imageTo: '/kategori/canta',
        links: [
          { label: 'Eastpak', to: '/kategori/canta' },
          { label: 'Funko', to: '/kategori/canta' },
          { label: 'Herschel', to: '/kategori/canta' },
          { label: 'New Era', to: '/kategori/canta' },
          { label: 'Slipstop', to: '/superkids' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-aks-promo.jpg',
    promoLabel: 'Yeni Gelenler',
    promoTo: '/kategori/canta',
    promoHideOverlay: true,
    pills: [],
  },
  MARKALAR: {
    layout: 'brands',
    columns: [],
    promoImage: '/images/superkids/mega-markalar-top.jpg',
    promoLabel: 'Markalar',
    promoTo: '/superkids',
    promoHideOverlay: true,
    pills: [],
  },
}
`

if (!headerSrc.includes('const kidsMegaMenus')) {
  headerSrc = headerSrc.replace(
    'const activeMega = computed<MegaMenuData | null>(() => {',
    `${kidsMegaDefs}\nconst activeMega = computed<MegaMenuData | null>(() => {`
  )
}

headerSrc = headerSrc.replace(
  `const activeMega = computed<MegaMenuData | null>(() => {
  if (channel.value !== 'superstep' || !activeMegaKey.value) return null
  return megaMenus[activeMegaKey.value] ?? null
})

function openMega(label: string): void {
  if (channel.value !== 'superstep') return`,
  `const activeMega = computed<MegaMenuData | null>(() => {
  if (!activeMegaKey.value) return null
  if (channel.value === 'superstep') return megaMenus[activeMegaKey.value] ?? null
  if (channel.value === 'kids') return kidsMegaMenus[activeMegaKey.value] ?? null
  return null
})

function openMega(label: string): void {
  if (channel.value !== 'superstep' && channel.value !== 'kids') return`
)

headerSrc = headerSrc.replace(
  "activeMegaKey === link.label && channel === 'superstep' ? 'border-black' : 'border-transparent',",
  "activeMegaKey === link.label && (channel === 'superstep' || channel === 'kids') ? 'border-black' : 'border-transparent',"
)

// f) Mega Menu template'ini gorselli sutunlar + SuperKids Markalar (A-Z + Populer Markalar) destegiyle guncelle
const megaTemplateRe = /<!-- SuperStep Hover Mega Menu -->[\s\S]*?<\/Transition>/
if (!megaTemplateRe.test(headerSrc)) {
  throw new Error('AppHeader.vue icinde Mega Menu template blogu bulunamadi')
}

const megaTemplateNew = `<!-- SuperStep & SuperKids Hover Mega Menu -->
    <Transition name="mega-panel">
      <div
        v-if="activeMega"
        class="absolute inset-x-0 top-full z-50 hidden border-t border-neutral-100 bg-white shadow-xl xl:block"
        @mouseenter="cancelCloseMega"
        @mouseleave="scheduleCloseMega"
      >
        <!-- MARKALAR ozel gorunumu (SuperKids) -->
        <template v-if="activeMega.layout === 'brands'">
          <div class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 pb-8 pt-8">
            <div class="flex-1">
              <h3 class="text-[14px] font-bold text-neutral-950">Tüm Markalar</h3>
              <div class="mt-4 grid grid-cols-3 gap-x-10">
                <ul v-for="(col, colIdx) in kidsBrandColumns" :key="colIdx" class="space-y-2.5">
                  <li v-for="item in col" :key="item.label">
                    <RouterLink
                      :to="item.to"
                      class="text-[12.5px] leading-5 text-neutral-800 transition-colors hover:text-black hover:underline"
                      @click="closeMegaNow"
                    >
                      {{ item.label }}
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </div>

            <div class="w-[225px] shrink-0 space-y-3">
              <RouterLink
                :to="activeMega.promoTo"
                class="block h-[132px] w-full overflow-hidden rounded-xl bg-neutral-100"
                @click="closeMegaNow"
              >
                <img
                  :src="activeMega.promoImage"
                  :alt="activeMega.promoLabel"
                  class="size-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </RouterLink>

              <div class="rounded-xl bg-[#f5f5f5] p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-neutral-950">POPÜLER MARKALAR</p>
                <div class="mt-3 flex items-center justify-between gap-2">
                  <RouterLink
                    to="/marka/adidas"
                    class="grid size-10 place-items-center rounded-full bg-white text-[9px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="adidas"
                    @click="closeMegaNow"
                  >
                    <svg class="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 4c-1.8 2.2-2.7 4.9-2.5 8 .9.4 1.8.8 2.5 1.3.7-.5 1.6-.9 2.5-1.3.2-3.1-.7-5.8-2.5-8ZM5.5 7.5c.3 2.7 1.4 4.9 3.3 6.5.6-.3 1.2-.5 1.9-.7-.5-2.6-2.2-4.6-5.2-5.8Zm13 0c-3 1.2-4.7 3.2-5.2 5.8.7.2 1.3.4 1.9.7 1.9-1.6 3-3.8 3.3-6.5ZM4 15.2h16v1.2H4v-1.2Zm1.4 2.1h13.2v1.2H5.4v-1.2Z" />
                    </svg>
                  </RouterLink>
                  <RouterLink
                    to="/marka/puma"
                    class="grid size-10 place-items-center rounded-full bg-white text-[9px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="Puma"
                    @click="closeMegaNow"
                  >
                    PUMA
                  </RouterLink>
                  <RouterLink
                    to="/marka/converse"
                    class="grid size-10 place-items-center rounded-full bg-white text-[8px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="Converse"
                    @click="closeMegaNow"
                  >
                    ★ CNV
                  </RouterLink>
                  <RouterLink
                    to="/superkids"
                    class="grid size-10 place-items-center rounded-full bg-neutral-900 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
                    aria-label="Tüm markalar"
                    @click="closeMegaNow"
                  >
                    •••
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>

          <div class="border-t border-neutral-100 bg-white">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-8 py-4">
              <span class="mr-3 text-xs font-medium text-neutral-800">Superstep Markalarımız</span>
              <RouterLink
                v-for="letter in kidsBrandLetters"
                :key="letter"
                :to="mutedBrandLetters.has(letter) ? '/superkids' : \`/arama?q=\${letter}\`"
                class="grid size-7 place-items-center rounded-full border text-[11px] font-medium transition-colors"
                :class="
                  mutedBrandLetters.has(letter)
                    ? 'pointer-events-none border-neutral-200 text-neutral-300'
                    : 'border-neutral-300 text-neutral-800 hover:border-black hover:bg-black hover:text-white'
                "
                @click="closeMegaNow"
              >
                {{ letter }}
              </RouterLink>
            </div>
          </div>
        </template>

        <!-- Standart 4 sutunlu (metin veya gorselli) Mega Menu -->
        <template v-else>
          <div class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 py-8">
            <div class="grid flex-1 grid-cols-4 gap-6">
              <div v-for="col in activeMega.columns" :key="col.title">
                <h3 class="text-[13px] font-bold text-neutral-950">{{ col.title }}</h3>
                <RouterLink
                  v-if="col.image"
                  :to="col.imageTo || col.links[col.links.length - 1]?.to || '/superkids'"
                  class="mt-3 block h-[112px] w-full overflow-hidden rounded-xl bg-neutral-100"
                  @click="closeMegaNow"
                >
                  <img
                    :src="col.image"
                    :alt="col.title"
                    class="size-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </RouterLink>
                <ul class="mt-3.5 space-y-2">
                  <li v-for="item in col.links" :key="item.label">
                    <RouterLink
                      :to="item.to"
                      class="text-[12.5px] leading-5 text-neutral-700 transition-colors hover:text-black"
                      :class="item.underline ? 'font-medium text-neutral-950 underline underline-offset-4' : ''"
                      @click="closeMegaNow"
                    >
                      {{ item.label }}
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </div>

            <RouterLink
              :to="activeMega.promoTo"
              class="group relative block h-[290px] w-[225px] shrink-0 overflow-hidden rounded-xl bg-neutral-100"
              @click="closeMegaNow"
            >
              <img
                :src="activeMega.promoImage"
                :alt="activeMega.promoLabel"
                class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                v-if="!activeMega.promoHideOverlay"
                class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4"
              >
                <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                  {{ activeMega.promoLabel }}
                  <ArrowRight :size="14" />
                </span>
              </div>
            </RouterLink>
          </div>

          <div v-if="activeMega.pills.length" class="border-t border-neutral-100 bg-[#f7f7f7]">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-8 py-4">
              <RouterLink
                v-for="pill in activeMega.pills"
                :key="pill.label"
                :to="pill.to"
                class="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-black hover:text-black"
                @click="closeMegaNow"
              >
                {{ pill.label }}
              </RouterLink>
            </div>
          </div>
        </template>
      </div>
    </Transition>`

headerSrc = headerSrc.replace(megaTemplateRe, megaTemplateNew)
fs.writeFileSync(headerPath, headerSrc, 'utf8')
console.log('AppHeader.vue SuperStep COCUK ve SuperKids 4 hover paneli guncellendi.')

// 6) app/pages/kategori/[slug].vue -> kiz-cocuk ve erkek-cocuk listeleme sayfalari (Kadin ve Erkek bozulmaz)
const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

// a) limit 100 -> 250 ve kiz-cocuk / erkek-cocuk veri cekimi
const asyncDataRe = /const genderBySlug: Partial<Record<string, Gender>> = \{ kadin: 'Kadın', erkek: 'Erkek' \}[\s\S]*?\{ watch: \[slug\] \}\n\)/
if (!asyncDataRe.test(catSrc)) {
  throw new Error('kategori/[slug].vue icinde useAsyncData blogu bulunamadi')
}

const asyncDataNew = `const genderBySlug: Partial<Record<string, Gender>> = { kadin: 'Kadın', erkek: 'Erkek' }
const kidsSubgroupMeta: Partial<Record<string, { name: string; orderKey: 'kizOrder' | 'erkekOrder' }>> = {
  'kiz-cocuk': { name: 'Kız Çocuk', orderKey: 'kizOrder' },
  'erkek-cocuk': { name: 'Erkek Çocuk', orderKey: 'erkekOrder' },
}
const isKidsSubgroup = computed<boolean>(() => Boolean(kidsSubgroupMeta[slug.value]))

type KidsProduct = Product & {
  kidsGroups?: string[]
  kizOrder?: number
  erkekOrder?: number
}

const { data, pending, error } = await useAsyncData<CategoryDetailData>(
  \`category-\${slug.value}\`,
  async (): Promise<CategoryDetailData> => {
    const kidsMeta = kidsSubgroupMeta[slug.value]
    if (kidsMeta) {
      const [response] = await Promise.all([
        api.getProducts({ gender: 'Çocuk', limit: 250 }),
        productStore.loadProducts(),
      ])
      const allKids = response.data as KidsProduct[]
      const matched = allKids
        .filter((item) => Array.isArray(item.kidsGroups) && item.kidsGroups.includes(slug.value))
        .sort((a, b) => (a[kidsMeta.orderKey] ?? 999) - (b[kidsMeta.orderKey] ?? 999))
      const rest = allKids.filter(
        (item) => !(Array.isArray(item.kidsGroups) && item.kidsGroups.includes(slug.value))
      )
      return {
        category: {
          id: slug.value,
          name: kidsMeta.name,
          slug: slug.value,
          image: '',
          description: \`SuperKids \${kidsMeta.name.toLowerCase()} sneaker, spor ayakkabı, terlik, sandalet ve giyim koleksiyonunu keşfet. New Balance, adidas, Lacoste, Converse ve Crocs modelleriyle her adımda konfor.\`,
        },
        products: [...matched, ...rest],
      }
    }

    const gender = genderBySlug[slug.value]
    if (gender) {
      const [response] = await Promise.all([
        api.getProducts({ gender, limit: 250 }),
        productStore.loadProducts(),
      ])
      const name = gender === 'Kadın' ? 'Kadın' : 'Erkek'
      return {
        category: {
          id: slug.value,
          name,
          slug: slug.value,
          image: '',
          description: \`Günlük stilini tamamlayacak \${name.toLowerCase()} sneaker ve spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep'te keşfet. Nike, adidas, Puma, New Balance, Converse ve daha birçok markanın farklı tarzlara hitap eden seçenekleriyle kendi görünümünü oluştur.\`,
        },
        products: response.data,
      }
    }

    const [detail] = await Promise.all([api.getCategoryBySlug(slug.value), productStore.loadProducts()])
    return detail
  },
  { watch: [slug] }
)`

catSrc = catSrc.replace(asyncDataRe, asyncDataNew)

// b) products computed: kidsSubgroup icin de tam urun havuzunu bozma
catSrc = catSrc.replace(
  'if (!genderBySlug[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length)',
  'if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length)'
)

// c) Breadcrumb: Superkids / Çocuk / Kız Çocuk (ve Erkek Çocuk)
catSrc = catSrc.replace(
  `<!-- Breadcrumb -->
        <nav class="text-xs text-neutral-500" aria-label="Sayfa yolu">
          <span>{{ category.name }}</span>
        </nav>`,
  `<!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-neutral-500" aria-label="Sayfa yolu">
          <template v-if="isKidsSubgroup">
            <RouterLink to="/superkids" class="hover:text-black">Superkids</RouterLink>
            <span>/</span>
            <RouterLink to="/superkids" class="hover:text-black">Çocuk</RouterLink>
            <span>/</span>
            <span class="font-semibold text-neutral-900">{{ category.name }}</span>
          </template>
          <span v-else>{{ category.name }}</span>
        </nav>`
)

// d) Kiz Cocuk ve Erkek Cocuk sayfalarinda ustteki hap filtreleri gizle (gercek sitedeki gibi dogrudan urunler baslasin)
catSrc = catSrc.replace(
  '<div v-else class="mt-5 flex flex-wrap items-center gap-2.5">',
  '<div v-else-if="!isKidsSubgroup" class="mt-5 flex flex-wrap items-center gap-2.5">'
)

fs.writeFileSync(catPath, catSrc, 'utf8')
console.log('TAMAM: Kiz Cocuk / Erkek Cocuk listeleme sayfalari ve tum cocuk mega menuleri kuruldu.')
