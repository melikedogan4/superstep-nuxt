import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/catalog')
fs.mkdirSync(outDir, { recursive: true })

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Referer: 'https://www.superstep.com.tr/',
}

async function downloadFile(filename, url) {
  const target = path.join(outDir, filename)
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) return `/images/catalog/${filename}`
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`${filename}: HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 1000) throw new Error(`${filename}: kucuk dosya`)
  fs.writeFileSync(target, buf)
  return `/images/catalog/${filename}`
}

async function fetchSuperStepPool(paths, limit = 6) {
  const seen = new Set()
  const urls = []
  for (const p of paths) {
    if (urls.length >= limit) break
    try {
      const rJson = await fetch(`https://www.superstep.com.tr${p}?format=json`, {
        headers: { ...HEADERS, Accept: 'application/json' },
      })
      if (rJson.ok && (rJson.headers.get('content-type') || '').includes('json')) {
        const data = await rJson.json()
        const items = data.products || data.results || data.data?.products || []
        for (const item of items) {
          const u = item.productimage_set?.[0]?.image || item.images?.[0]?.image || item.image || ''
          if (u && u.includes('/products/') && !seen.has(u)) {
            seen.add(u)
            urls.push(u)
            if (urls.length >= limit) break
          }
        }
      }
    } catch {}
    if (urls.length >= limit) break
    try {
      const rHtml = await fetch(`https://www.superstep.com.tr${p}`, { headers: HEADERS })
      if (rHtml.ok) {
        const raw = (await rHtml.text()).replace(/\\\//g, '/').replace(/\\"/g, '"')
        const matches = raw.match(/https:\/\/[^"'\s<>]*akinoncloudcdn\.com\/products\/[^"'\s<>]+?\.(?:jpg|jpeg|png|webp)/gi) || []
        for (const u of matches) {
          if (!seen.has(u)) {
            seen.add(u)
            urls.push(u)
            if (urls.length >= limit) break
          }
        }
      }
    } catch {}
  }
  return urls
}

// 1) Daha once cektigimiz kullanilmamis dogrulanmis SuperStep gorsellerini indir
const GUARANTEED = {
  'nb-204-bej.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268678/83a8f36d-822f-4e51-85e2-43016ddcd5c6_size640x640_cropCenter.jpg',
  'vans-oldskool-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/11/77329532/1c107fbf-c321-444e-a6d3-0573776d04b7_size640x640_cropCenter.jpg',
  'adidas-samba-beyaz-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278326/f6ee7691-60f9-4fa5-8379-4c051da848aa_size640x640_cropCenter.jpg',
  'adidas-samba-siyah-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/51957469/d8b9116e-9c3c-4cc9-ae09-6ab4ef893ff2_size640x640_cropCenter.jpg',
  'puma-capro-sport.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/02/15/21896945/2ff23e1d-1691-489d-a0f2-6c5304e46e75.jpg',
  'puma-mayze-lth.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/20/21894468/7de8de39-a600-4b50-b068-a07052b7fa2b.jpg',
  'sweat-nike-tech-2.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/28/41901863/27ac79ac-35a9-4a3f-82c8-3a18050e37cc_size640x640_cropCenter.jpg',
  'terlik-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/08/02/33186670/50694f6f-b7d6-452c-9913-6e776730501f.jpg',
  'salomon-phantasm.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76814487/c3224c3c-6055-4c04-91f7-89fe65e56de6.jpg',
  'ugg-micro-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/11/14/76260604/faeb1917-9888-44c0-8bd4-27eeed2d2da0_size640x640_cropCenter.jpg',
  'ugg-micro-sari.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/19/75574901/0124f1aa-a09e-43e6-9af1-f3d5fa6a9b36_size640x640_cropCenter.jpg',
  'ugg-tazz-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1eeb2ef2-6df3-46b6-9bd3-73042c80b95a_size384x384_cropCenter.jpg',
  'sapka-yesil.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/03/19/161889/7f2407f4-2f03-48f5-9799-57c961d9ffed.jpg',
  'sapka-kirmizi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/03/19/161987/fc301dcf-5d38-437f-b1a7-2e8224bf480f.jpg',
  'skechers-gorun-kadin.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/16/77625701/a823be45-c55f-4064-a6a1-c5e9fc4c2b28.jpg',
}
for (const [name, url] of Object.entries(GUARANTEED)) {
  await downloadFile(name, url)
}

// 2) Bere, Canta, Bot, Converse ve Nike icin canli ek gorseller cek (engellenirse yedek kullanilir)
const [bereUrls, cantaUrls, botUrls, converseUrls, nikeUrls] = await Promise.all([
  fetchSuperStepPool(['/bere/', '/aksesuar/bere/'], 5),
  fetchSuperStepPool(['/canta/', '/sirt-cantasi/', '/aksesuar/canta/'], 6),
  fetchSuperStepPool(['/bot/', '/kadin-bot/', '/cizme-bot/'], 5),
  fetchSuperStepPool(['/converse/'], 6),
  fetchSuperStepPool(['/nike-ayakkabi/', '/nike/'], 6),
])

const pickLive = async (urls, prefix, count) => {
  const saved = []
  for (let i = 0; i < urls.length && saved.length < count; i++) {
    try {
      saved.push(await downloadFile(`${prefix}-${saved.length + 1}.jpg`, urls[i]))
    } catch {}
  }
  return saved
}

const liveBere = await pickLive(bereUrls, 'live-bere', 3)
const liveCanta = await pickLive(cantaUrls, 'live-canta', 5)
const liveBot = await pickLive(botUrls, 'live-bot', 3)
const liveConverse = await pickLive(converseUrls, 'live-converse', 4)
const liveNike = await pickLive(nikeUrls, 'live-nike', 2)

console.log(`Canli cekilen ek gorseller -> bere:${liveBere.length}, canta:${liveCanta.length}, bot:${liveBot.length}, converse:${liveConverse.length}, nike:${liveNike.length}`)

// 3) Tekrar eden 17 urunun tamamini farkli gorsellere bagla
const UNIQUE_OVERRIDES = {
  'ss-046': liveNike[0] || '/images/catalog/salomon-phantasm.jpg',
  'ss-049': '/images/catalog/terlik-kahve.jpg',
  'ss-051': '/images/catalog/adidas-samba-siyah-2.jpg',
  'ss-053': '/images/catalog/adidas-samba-beyaz-2.jpg',
  'ss-058': liveCanta[0] || '/images/superkids/category-canta.jpg',
  'ss-059': liveBere[0] || '/images/catalog/sapka-yesil.jpg',
  'ss-060': '/images/catalog/nb-204-bej.jpg',
  'ss-068': '/images/catalog/vans-oldskool-2.jpg',
  'ss-071': liveBot[0] || '/images/catalog/ugg-micro-sari.jpg',
  'ss-072': liveCanta[1] || '/images/superkids/category-canta.jpg',
  'ss-075': liveConverse[0] || '/images/superkids/brand-converse-card.jpg',
  'ss-076': liveConverse[1] || '/images/superkids/brand-converse-card-alt.jpg',
  'ss-078': liveBot[1] || '/images/catalog/ugg-tazz-siyah.jpg',
  'ss-079': liveConverse[2] || '/images/superkids/converse-cocuk-kirmizi.jpg',
  'ss-080': liveCanta[2] || '/images/catalog/cat-canta.jpg',
  'ss-083': '/images/catalog/puma-capro-sport.jpg',
  'ss-085': '/images/catalog/puma-mayze-lth.jpg',
  'ss-086': '/images/catalog/sweat-nike-tech-2.jpg',
  'ss-087': liveCanta[3] || '/images/catalog/cat-canta.jpg',
  'ss-089': liveBot[2] || '/images/catalog/ugg-micro-kahve.jpg',
  'ss-092': liveBere[1] || '/images/catalog/sapka-kirmizi.jpg',
  'ss-105': liveNike[1] || '/images/catalog/skechers-gorun-kadin.jpg',
}

const genPath = path.resolve('server-api/scripts/generate-data.mjs')
let genSrc = fs.readFileSync(genPath, 'utf8').replace(/\r\n/g, '\n')
genSrc = genSrc.replace(/\/\/ === UNIQUE_IMG_PATCH_START ===[\s\S]*?\/\/ === UNIQUE_IMG_PATCH_END ===\n?/g, '')
const patchBlock = `// === UNIQUE_IMG_PATCH_START ===
Object.assign(PRODUCT_IMGS_BY_ID, ${JSON.stringify(
  Object.fromEntries(Object.entries(UNIQUE_OVERRIDES).map(([k, v]) => [k, [v]])),
  null,
  2
)})
// === UNIQUE_IMG_PATCH_END ===
`
const targetLoop = 'for (const p of products) {'
if (!genSrc.includes(targetLoop)) throw new Error('generate-data.mjs icinde product dongusu bulunamadi')
genSrc = genSrc.replace(targetLoop, patchBlock + targetLoop)
fs.writeFileSync(genPath, genSrc, 'utf8')

// 4) app/pages/kategori/[slug].vue: sol menude baska kategori secilince 0 urun donmesini onle ve slug degisince filtreleri sifirla
const catPagePath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPagePath, 'utf8').replace(/\r\n/g, '\n')
const oldCatBlock = `const category = computed<Category | null>((): Category | null => data.value?.category ?? null)
const products = computed<Product[]>((): Product[] => data.value?.products ?? [])
const {
  filters,
  sortBy,
  currentPage,
  filteredProducts,
  visibleProducts,
  totalPages,
  changeFilter,
  clearFilters,
  setPage,
} = useProductListing(products)`

const newCatBlock = `const category = computed<Category | null>((): Category | null => data.value?.category ?? null)
const activeCategoryFilterCount = ref<number>(0)
const products = computed<Product[]>((): Product[] => {
  if (!genderBySlug[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length) {
    return productStore.products
  }
  return data.value?.products ?? []
})
const {
  filters,
  sortBy,
  currentPage,
  filteredProducts,
  visibleProducts,
  totalPages,
  changeFilter,
  clearFilters,
  setPage,
} = useProductListing(products)

watch(
  (): number => filters.categories.length,
  (count: number): void => {
    activeCategoryFilterCount.value = count
  },
  { immediate: true }
)

watch(slug, (): void => {
  clearFilters()
})`

if (catSrc.includes(oldCatBlock)) {
  catSrc = catSrc.replace(oldCatBlock, newCatBlock)
  fs.writeFileSync(catPagePath, catSrc, 'utf8')
  console.log('Guncellendi: app/pages/kategori/[slug].vue')
} else if (!catSrc.includes('activeCategoryFilterCount')) {
  throw new Error('kategori/[slug].vue icinde hedef blok bulunamadi')
}

// 5) app/composables/useProductListing.ts: giyim / yeni / trend aramalarini genislet
const listPath = path.resolve('app/composables/useProductListing.ts')
let listSrc = fs.readFileSync(listPath, 'utf8').replace(/\r\n/g, '\n')
const oldSearchLine = 'const searchable = normalizeText(`${product.brand} ${product.name} ${product.category} ${product.tags.join(\' \')}`)'
const newSearchLine = `const extraKeywords = [
        product.isNew ? 'yeni' : '',
        product.isFeatured || product.isBestseller ? 'trend' : '',
        ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(product.categorySlug) ? 'giyim' : '',
      ].join(' ')
      const searchable = normalizeText(\`\${product.brand} \${product.name} \${product.category} \${product.tags.join(' ')} \${extraKeywords}\`)`
if (listSrc.includes(oldSearchLine)) {
  listSrc = listSrc.replace(oldSearchLine, newSearchLine)
  fs.writeFileSync(listPath, listSrc, 'utf8')
  console.log('Guncellendi: app/composables/useProductListing.ts')
}

// 6) server-api/index.mjs: /api/categories/giyim tum giyim alt kategorilerini (mont, sweatshirt, esofman, tisort) dondursun
const apiPath = path.resolve('server-api/index.mjs')
let apiSrc = fs.readFileSync(apiPath, 'utf8').replace(/\r\n/g, '\n')
const oldApiLine = 'const categoryProducts = products.filter((p) => p.categorySlug === category.slug)'
const newApiLine = `const categoryProducts =
    category.slug === 'giyim'
      ? products.filter((p) => ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(p.categorySlug))
      : products.filter((p) => p.categorySlug === category.slug)`
if (apiSrc.includes(oldApiLine)) {
  apiSrc = apiSrc.replace(oldApiLine, newApiLine)
  fs.writeFileSync(apiPath, apiSrc, 'utf8')
  console.log('Guncellendi: server-api/index.mjs')
}
