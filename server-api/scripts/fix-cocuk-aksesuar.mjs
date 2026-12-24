import fs from 'node:fs'
import path from 'node:path'

const imgDir = path.resolve('public/images/catalog')
fs.mkdirSync(imgDir, { recursive: true })

async function downloadFile(url, targetPath) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: 'https://www.superstep.com.tr/cocuk-aksesuar/',
    },
  })
  if (!res.ok) throw new Error(`${path.basename(targetPath)}: HTTP ${res.status}`)
  fs.writeFileSync(targetPath, Buffer.from(await res.arrayBuffer()))
}

async function runPool(items, concurrency, fn) {
  let idx = 0
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (idx < items.length) {
        const cur = items[idx++]
        await fn(cur)
      }
    })
  )
}

const AKS_ITEMS = [
  { order: 1, slug: 'herschel-pop-quiz-organizer-siyah-beslenme', file: 'aks-1-herschel-pop-quiz-org-siyah.jpg', brand: 'Herschel', name: 'Hershcel Pop Quiz Organizer Unisex Siyah Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457522/9a1f5c37-5ff7-4338-ab6a-6c8e732df030_size640x640_cropCenter.jpg' },
  { order: 2, slug: 'herschel-heritage-animals-mavi-beslenme', file: 'aks-2-herschel-heritage-mavi.jpg', brand: 'Herschel', name: 'Herschel Heritage Animals Çocuk Mini Mavi Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457499/012c9827-bea1-484e-9934-c96e8f2fcd61_size640x640_cropCenter.jpg' },
  { order: 3, slug: 'herschel-x-lego-renkli-beslenme', file: 'aks-3-herschel-lego-renkli.jpg', brand: 'Herschel', name: 'Herschel X LEGO Çocuk Renkli Beslenme Çantası', price: 2599, colorCount: 4, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457509/f5e3c3c2-6e18-4482-a280-59d81914941c_size640x640_cropCenter.jpg' },
  { order: 4, slug: 'herschel-heritage-siyah-mavi-beslenme', file: 'aks-4-herschel-heritage-siyah-mavi.jpg', brand: 'Herschel', name: 'Herschel Heritage Çocuk Mini Siyah/Mavi Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457523/bdd1d468-6be8-4f53-8bc9-9d006ebfd9d3_size640x640_cropCenter.jpg' },
  { order: 5, slug: 'herschel-heritage-animals-siyah-beslenme', file: 'aks-5-herschel-heritage-siyah.jpg', brand: 'Herschel', name: 'Herschel Heritage Animals Çocuk Mini Siyah Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457521/59509219-5964-4f32-9be2-f32b2338701f_size640x640_cropCenter.jpg' },
  { order: 6, slug: 'herschel-heritage-siyah-pembe-beslenme', file: 'aks-6-herschel-heritage-siyah-pembe.jpg', brand: 'Herschel', name: 'Herschel Heritage Çocuk Mini Siyah/Pembe Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457548/18fbab47-d5a8-4d10-9e84-1ba0cdc5bcad_size640x640_cropCenter.jpg' },
  { order: 7, slug: 'herschel-pop-quiz-unisex-siyah-beslenme', file: 'aks-7-herschel-pop-quiz-siyah.jpg', brand: 'Herschel', name: 'Hershcel Pop Quiz Unisex Siyah Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457504/c8d1f8eb-d8ed-4ec9-964e-ad97723312f0_size640x640_cropCenter.jpg' },
  { order: 8, slug: 'herschel-pop-quiz-something-fishy-lacivert', file: 'aks-8-herschel-fishy-lacivert.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Something Fishy Çocuk Lacivert Beslenme Çantası', price: 2399, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/18/74709905/80805219-8cd0-455b-bbd9-8fb3dfbe0811_size640x640_cropCenter.jpg' },
  { order: 9, slug: 'herschel-pop-quiz-mavi-beslenme', file: 'aks-9-herschel-pop-quiz-mavi.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Çocuk Mavi Beslenme Çantası', price: 2099, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/14/60033350/8ed22d23-42ed-47ea-a3fd-9e1ed175799b_size640x640_cropCenter.jpg' },
  { order: 10, slug: 'herschel-heritage-pembe-mini-beslenme', file: 'aks-10-herschel-heritage-pembe.jpg', brand: 'Herschel', name: 'Herschel Heritage Çocuk Pembe Mini Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457483/18495879-2a6f-4bfb-bf18-d567c355b38e_size640x640_cropCenter.jpg' },
  { order: 11, slug: 'herschel-pop-quiz-siyah-2-beslenme', file: 'aks-11-herschel-pop-quiz-siyah-2.jpg', brand: 'Herschel', name: 'Hershcel Pop Quiz Unisex Siyah Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457557/f8994985-90d4-4db9-85c7-8ad9fca42196_size640x640_cropCenter.jpg' },
  { order: 12, slug: 'herschel-pop-quiz-kirmizi-beslenme', file: 'aks-12-herschel-pop-quiz-kirmizi.jpg', brand: 'Herschel', name: 'Hershcel Pop Quiz Unisex Kırmızı Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457502/78fbbdad-1743-46ae-9623-6c7ee6432448_size640x640_cropCenter.jpg' },
  { order: 13, slug: 'herschel-pop-quiz-pembe-beslenme', file: 'aks-13-herschel-pop-quiz-pembe.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Çocuk Pembe Beslenme Çantası', price: 2399, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/18/74709871/a9a253fc-1852-4493-a419-fcaee38b6dc2_size640x640_cropCenter.jpg' },
  { order: 14, slug: 'adidas-disney-zootopia-mavi-beslenme', file: 'aks-14-adidas-zootopia-mavi.jpg', brand: 'adidas', name: 'adidas Disney Zootopia Çocuk Mavi Beslenme Çantası', price: 1699, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/13/76802394/0873c1a8-0194-42c7-9131-5082a9ea17a3_size640x640_cropCenter.jpg' },
  { order: 15, slug: 'herschel-pop-quiz-lacivert-beslenme', file: 'aks-15-herschel-pop-quiz-lacivert.jpg', brand: 'Herschel', name: 'Hershcel Pop Quiz Unisex Lacivert Beslenme Çantası', price: 1999, colorCount: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/08/28/75457487/b267fea3-9d23-4840-89b7-2d32fd7b16cc_size640x640_cropCenter.jpg' },
  { order: 16, slug: 'herschel-pop-quiz-cocuk-siyah-beslenme', file: 'aks-16-herschel-pop-quiz-cocuk-siyah.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Çocuk Siyah Beslenme Çantası', price: 2399, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/18/74709877/c767d4a0-a4c7-48d0-83c1-878aeafdbbe1_size640x640_cropCenter.jpg' },
  { order: 17, slug: 'herschel-nova-pembe-sirt-cantasi', file: 'aks-17-herschel-nova-pembe.jpg', brand: 'Herschel', name: 'Herschel Nova Unisex Pembe Sırt Çantası', price: 5999, colorCount: 9, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/21/32826432/4d71f0e7-0254-4c71-b22d-46104a30659b_size640x640_cropCenter.jpg' },
  { order: 18, slug: 'herschel-pop-quiz-mor-beslenme', file: 'aks-18-herschel-pop-quiz-mor.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Çocuk Mor Beslenme Çantası', price: 2099, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/14/60033352/5b4a74c8-7d25-4ef8-86ad-c03827819ed2_size640x640_cropCenter.jpg' },
  { order: 19, slug: 'herschel-pop-quiz-cocuk-siyah-2-beslenme', file: 'aks-19-herschel-pop-quiz-siyah-3.jpg', brand: 'Herschel', name: 'Herschel Pop Quiz Çocuk Siyah Beslenme Çantası', price: 2099, colorCount: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/14/60033351/29b11163-1cf3-4abf-b657-d4caa26414ef_size640x640_cropCenter.jpg' },
  { order: 20, slug: 'adidas-disney-minnie-mouse-mor-canta', file: 'aks-20-adidas-minnie-mor.jpg', brand: 'adidas', name: 'adidas Disney Minnie Mouse Çocuk Mor Çanta', price: 1899, colorCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/14/78405496/6a5654af-b8b0-4fec-ba0b-2e867e120ff1_size640x640_cropCenter.jpg' },
]

await runPool(AKS_ITEMS, 10, (item) => downloadFile(item.url, path.join(imgDir, item.file)))
console.log(`${AKS_ITEMS.length} cocuk aksesuar gorseli indirildi.`)

// 1) products.json -> Mevcut urunlere dokunmadan 20 cocuk aksesuar urunu ekle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.gender === 'Çocuk') || list[0]

const palette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Pembe', hex: '#f472b6' },
  { name: 'Mavi', hex: '#2563eb' },
  { name: 'Lacivert', hex: '#1e3a8a' },
  { name: 'Mor', hex: '#7e22ce' },
  { name: 'Kırmızı', hex: '#dc2626' },
  { name: 'Yeşil', hex: '#16a34a' },
  { name: 'Bej', hex: '#d6c7b2' },
  { name: 'Gri', hex: '#6b7280' },
  { name: 'Turuncu', hex: '#ea580c' },
  { name: 'Sarı', hex: '#eab308' },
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

const newSlugs = new Set(AKS_ITEMS.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const added = AKS_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `kids-aks-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: item.brand,
  ...('brandSlug' in tpl ? { brandSlug: item.brand.toLowerCase() } : {}),
  gender: 'Çocuk',
  ...('category' in tpl ? { category: 'Aksesuar' } : {}),
  ...('categorySlug' in tpl ? { categorySlug: 'cocuk-aksesuar' } : {}),
  price: item.price,
  originalPrice: item.price,
  discountRate: 0,
  cartDiscountRate: 0,
  cartDiscountNoEk: false,
  lowestPrice10Days: false,
  isBestseller: false,
  isFeatured: true,
  isNew: false,
  rating: 0,
  reviewCount: 0,
  kidsGroups: ['cocuk-aksesuar'],
  cocukAksesuarOrder: item.order,
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updated = [...kept, ...added]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (${added.length} cocuk aksesuar urunu eklendi).`)

// 2) AppHeader.vue -> Yalnizca kids kanali, kids AKSESUAR linki ve kids AKSESUAR mega menusu
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let headerSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

// a) channel computed'a /kategori/cocuk-aksesuar ekle
if (!headerSrc.includes("route.path.startsWith('/kategori/cocuk-aksesuar')")) {
  const oldChannel = "if (route.path.startsWith('/superkids') || route.path.startsWith('/kategori/kiz-cocuk') || route.path.startsWith('/kategori/erkek-cocuk')) return 'kids'"
  const newChannel = "if (route.path.startsWith('/superkids') || route.path.startsWith('/kategori/kiz-cocuk') || route.path.startsWith('/kategori/erkek-cocuk') || route.path.startsWith('/kategori/cocuk-aksesuar')) return 'kids'"
  if (!headerSrc.includes(oldChannel)) throw new Error('AppHeader.vue icinde kids channel satiri bulunamadi')
  headerSrc = headerSrc.replace(oldChannel, newChannel)
}

// b) SuperKids ana menu AKSESUAR linki -> /kategori/cocuk-aksesuar
headerSrc = headerSrc.replace(
  "{ label: 'ERKEK ÇOCUK', to: '/kategori/erkek-cocuk' },\n      { label: 'AKSESUAR', to: '/kategori/canta' },",
  "{ label: 'ERKEK ÇOCUK', to: '/kategori/erkek-cocuk' },\n      { label: 'AKSESUAR', to: '/kategori/cocuk-aksesuar' },"
)

// c) kidsMegaMenus.AKSESUAR icindeki /kategori/canta linklerini /kategori/cocuk-aksesuar yap
headerSrc = headerSrc.replace(
  /(  AKSESUAR: \{[\s\S]*?\n  \},\n  MARKALAR:)/,
  (block) => block.replaceAll('/kategori/canta', '/kategori/cocuk-aksesuar')
)

// d) SuperStep -> Cocuk mega menusundeki Aksesuar sutunu da /kategori/cocuk-aksesuar'a gitsin
headerSrc = headerSrc.replace(
  /(      \{\n        title: 'Aksesuar',\n        image: '\/images\/superkids\/mega-aks-cocuk\.jpg',[\s\S]*?\n      \},)/,
  (block) => block.replaceAll('/kategori/canta', '/kategori/cocuk-aksesuar')
)

fs.writeFileSync(headerPath, headerSrc, 'utf8')
console.log('AppHeader.vue guncellendi (SuperKids kanali ve AKSESUAR linkleri -> /kategori/cocuk-aksesuar).')

// 3) app/pages/kategori/[slug].vue -> cocuk-aksesuar sayfasi ve Kombinine Hareket Kat kutusu
const apiPath = path.resolve('app/composables/useCatalogApi.ts')
const apiSrc = fs.existsSync(apiPath) ? fs.readFileSync(apiPath, 'utf8') : ''
const supportsPage = /\bpage\??\s*:/.test(apiSrc)

const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

if (!catSrc.includes('cocukAksesuarOrder')) {
  catSrc = catSrc.replace(
    '  giyimOrder?: number\n}',
    '  giyimOrder?: number\n  cocukAksesuarOrder?: number\n}'
  )
}

const fetchKidsCode = supportsPage
  ? `      const seenIds = new Set<string | number>()
      const allKids: KidsProduct[] = []
      for (let p = 1; p <= 15; p++) {
        const response = await api.getProducts({ gender: 'Çocuk', page: p, limit: 100 })
        const chunk = (response.data ?? []) as KidsProduct[]
        let addedCount = 0
        for (const item of chunk) {
          if (!seenIds.has(item.id)) {
            seenIds.add(item.id)
            allKids.push(item)
            addedCount++
          }
        }
        if (addedCount === 0) break
      }
      await productStore.loadProducts()`
  : `      const [response] = await Promise.all([
        api.getProducts({ gender: 'Çocuk', limit: 500 }),
        productStore.loadProducts(),
      ])
      const allKids = response.data as KidsProduct[]`

if (!catSrc.includes("slug.value === 'cocuk-aksesuar'")) {
  catSrc = catSrc.replace(
    '    const gender = genderBySlug[slug.value]',
    `    if (slug.value === 'cocuk-aksesuar') {
${fetchKidsCode}
      const matched = allKids
        .filter(
          (item) =>
            (Array.isArray(item.kidsGroups) && item.kidsGroups.includes('cocuk-aksesuar')) ||
            typeof item.cocukAksesuarOrder === 'number'
        )
        .sort((a, b) => (a.cocukAksesuarOrder ?? 999) - (b.cocukAksesuarOrder ?? 999))
      const matchedIds = new Set(matched.map((item) => item.id))
      const others = allKids.filter(
        (item) =>
          !matchedIds.has(item.id) &&
          ((item.category || '').toLowerCase().includes('aksesuar') ||
            (item.category || '').toLowerCase().includes('çanta'))
      )
      return {
        category: {
          id: 'cocuk-aksesuar',
          name: 'Çocuk AKSESUAR',
          slug: 'cocuk-aksesuar',
          image: '',
          description: 'Okul çantaları, beslenme çantaları, şapkalar ve çocuk aksesuar modelleriyle kombinine hareket kat.',
        },
        products: [...matched, ...others],
      }
    }

    const gender = genderBySlug[slug.value]`
  )
}

catSrc = catSrc.replace(
  'const isKidsSubgroup = computed<boolean>(() => Boolean(kidsSubgroupMeta[slug.value]))',
  "const isKidsSubgroup = computed<boolean>(() => Boolean(kidsSubgroupMeta[slug.value]) || slug.value === 'cocuk-aksesuar')"
)

catSrc = catSrc.replace(
  "if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && slug.value !== 'giyim' && activeCategoryFilterCount.value > 0 && productStore.products.length)",
  "if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && slug.value !== 'giyim' && slug.value !== 'cocuk-aksesuar' && activeCategoryFilterCount.value > 0 && productStore.products.length)"
)

if (!catSrc.includes('<!-- SuperKids Aksesuar Ust Banner -->')) {
  catSrc = catSrc.replace(
    '      <template v-else>\n        <!-- Breadcrumb -->',
    `      <template v-else>
        <!-- SuperKids Aksesuar Ust Banner -->
        <section
          v-if="slug === 'cocuk-aksesuar'"
          class="mb-6 rounded-md bg-[#f5f5f5] px-6 py-9 text-center sm:py-11"
        >
          <h2 class="text-[20px] font-bold tracking-tight text-neutral-950 sm:text-[22px]">
            Kombinine Hareket Kat
          </h2>
          <p class="mt-2 text-xs text-neutral-600 sm:text-[13px]">
            Tarzını bu aksesuarlar ile bütünle
          </p>
          <div class="mt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-800">
            <RouterLink to="/kategori/cocuk-aksesuar" class="underline underline-offset-4 hover:text-black">
              Okul Çantaları
            </RouterLink>
            <RouterLink to="/arama?q=sapka" class="underline underline-offset-4 hover:text-black">
              Şapka Modası
            </RouterLink>
          </div>
        </section>

        <!-- Breadcrumb -->`
  )
}

catSrc = catSrc.replace(
  '<span class="font-semibold text-neutral-900">{{ category.name }}</span>',
  `<span class="font-semibold text-neutral-900">{{ slug === 'cocuk-aksesuar' ? 'Aksesuar' : category.name }}</span>`
)

const oldH1Class = `:class="slug === 'giyim' ? '' : 'uppercase'"`
const newH1Class = `:class="slug === 'giyim' || slug === 'cocuk-aksesuar' ? '' : 'uppercase'"`
if (catSrc.includes(oldH1Class)) {
  catSrc = catSrc.replace(oldH1Class, newH1Class)
}

fs.writeFileSync(catPath, catSrc, 'utf8')
console.log('TAMAM: SuperKids AKSESUAR (/kategori/cocuk-aksesuar) hatasiz kuruldu.')
