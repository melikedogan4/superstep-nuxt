import fs from 'node:fs'
import path from 'node:path'

// 1) products.json ve gorselleri dogrula
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const giyimOrdered = list.filter((p) => typeof p.giyimOrder === 'number')
const missingImgs = giyimOrdered
  .map((p) => p.images?.[0]?.url)
  .filter((u) => !u || !fs.existsSync(path.resolve('public', u.replace(/^\//, ''))))

console.log(`Toplam urun: ${list.length} | giyimOrder sayisi: ${giyimOrdered.length} | Eksik gorsel: ${missingImgs.length}`)
if (missingImgs.length) console.log('Eksik gorseller:', missingImgs)

// 2) server-api icinde limit ust siniri varsa (50 / 60 / 100) 500'e cikar
function walkServer(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === 'node_modules' || entry.name === 'data' || entry.name === 'scripts') return []
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return walkServer(full)
    return /\.(js|mjs|cjs|ts)$/.test(entry.name) ? [full] : []
  })
}

const serverFiles = walkServer(path.resolve('server-api'))
let serverUpdated = 0
for (const file of serverFiles) {
  let src = fs.readFileSync(file, 'utf8')
  const orig = src
  src = src
    .replace(/Math\.min\(([^,)]*limit[^,)]*),\s*(?:50|60|100)\)/gi, 'Math.min($1, 500)')
    .replace(/Math\.min\((?:50|60|100),\s*([^)]*limit[^)]*)\)/gi, 'Math.min(500, $1)')
    .replace(/(MAX_LIMIT\s*=\s*)(?:50|60|100)\b/g, '$1500')
  if (src !== orig) {
    fs.writeFileSync(file, src, 'utf8')
    serverUpdated++
    console.log('API limit siniri 500 yapildi:', path.relative(process.cwd(), file))
  }
}

// 3) app/pages/kategori/[slug].vue -> Yalnizca giyim blogunu tum sayfalari toplayacak sekilde guncelle
const apiPath = path.resolve('app/composables/useCatalogApi.ts')
const apiSrc = fs.existsSync(apiPath) ? fs.readFileSync(apiPath, 'utf8') : ''
const supportsPage = /\bpage\??\s*:/.test(apiSrc)

const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

const giyimBlockRe = /    if \(slug\.value === 'giyim'\) \{[\s\S]*?\n    \}\n\n    const gender = genderBySlug\[slug\.value\]/
if (!giyimBlockRe.test(catSrc)) {
  throw new Error('kategori/[slug].vue icinde giyim blogu bulunamadi')
}

const fetchLoopCode = supportsPage
  ? `      const seenIds = new Set<string | number>()
      const allItems: KidsProduct[] = []
      for (let p = 1; p <= 15; p++) {
        const response = await api.getProducts({ page: p, limit: 100 })
        const chunk = (response.data ?? []) as KidsProduct[]
        let addedCount = 0
        for (const item of chunk) {
          if (!seenIds.has(item.id)) {
            seenIds.add(item.id)
            allItems.push(item)
            addedCount++
          }
        }
        if (addedCount === 0) break
      }
      await productStore.loadProducts()`
  : `      const [response] = await Promise.all([
        api.getProducts({ limit: 500 }),
        productStore.loadProducts(),
      ])
      const allItems = response.data as KidsProduct[]`

const giyimBlockNew = `    if (slug.value === 'giyim') {
${fetchLoopCode}
      const clothingCats = new Set(['giyim', 'mont', 'ceket', 'sweatshirt', 't-shirt', 'dış giyim', 'eşofman'])
      const ordered = allItems
        .filter((item) => typeof item.giyimOrder === 'number')
        .sort((a, b) => (a.giyimOrder ?? 999) - (b.giyimOrder ?? 999))
      const orderedIds = new Set(ordered.map((item) => item.id))
      const others = allItems.filter(
        (item) => !orderedIds.has(item.id) && clothingCats.has((item.category || '').toLowerCase())
      )
      return {
        category: {
          id: 'giyim',
          name: 'Giyim Koleksiyonu',
          slug: 'giyim',
          image: '',
          description: 'Günlük ve sportif stilini tamamlayacak mont, ceket, sweatshirt, t-shirt, eşofman altı ve şort modellerini SuperStep Giyim Koleksiyonunda keşfet.',
        },
        products: [...ordered, ...others],
      }
    }

    const gender = genderBySlug[slug.value]`

catSrc = catSrc.replace(giyimBlockRe, giyimBlockNew)
fs.writeFileSync(catPath, catSrc, 'utf8')
console.log(`TAMAM: Giyim sayfasi guncellendi (sayfalama dongusu: ${supportsPage}, server-api degisikligi: ${serverUpdated}).`)
