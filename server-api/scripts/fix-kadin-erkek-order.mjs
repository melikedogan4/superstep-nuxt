import fs from 'node:fs'
import path from 'node:path'

const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products

function norm(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
}

const isSeed = (p) => /^ss-\d+/i.test(String(p.id || ''))
const isLaterAdded = (p) => /^(kids-cat-|kids-aks-|giyim-real-|trend-ind-)/i.test(String(p.id || ''))

// Eski kadinCatalogOrder / erkekCatalogOrder alanlarini temizle
for (const p of list) {
  delete p.kadinCatalogOrder
  delete p.erkekCatalogOrder
}

function fullText(p) {
  return norm(`${p.brand || ''} ${p.name || ''} ${p.slug || ''}`)
}

function getExplicitNumber(p, kind) {
  const id = String(p.id || '')
  const img = String(p.images?.[0]?.url || '')
  if (/cocuk|kids|giyim|trend|indirim|aks/i.test(id) || /\/(cocuk|giyim|trend|indirim|aks)-/i.test(img)) {
    return null
  }
  const reId = new RegExp(`^${kind}[-_]?(\\d+)$`, 'i')
  const reImg = new RegExp(`/${kind}[-_](\\d+)`, 'i')
  const m = id.match(reId) || img.match(reImg)
  return m ? Number(m[1]) : null
}

// Gercek site goruntulerindeki Kadin ve Erkek sira kurallari
const KADIN_RULES = [
  { slot: 1, test: (p, n) => /vans/.test(n) && /old skool platform/.test(n) && /siyah/.test(n) },
  { slot: 2, test: (p, n) => /vans/.test(n) && /sk8-?low/.test(n) && /siyah/.test(n) },
  { slot: 3, test: (p, n) => /puma/.test(n) && /speedcat/.test(n) && /mavi/.test(n) },
  { slot: 4, test: (p, n) => /vans/.test(n) && /rowley/.test(n) && /siyah/.test(n) },
  { slot: 5, test: (p, n) => /puma/.test(n) && /speedcat/.test(n) && /bej/.test(n) },
  { slot: 6, test: (p, n) => /vans/.test(n) && /old skool/.test(n) && /unisex/.test(n) && /siyah/.test(n) && !/platform/.test(n) },
  { slot: 7, test: (p, n) => /ugg/.test(n) && /ultra mini/.test(n) && /gri/.test(n) },
  { slot: 8, test: (p, n) => /ugg/.test(n) && /ultra mini/.test(n) && (/chestnut/.test(n) || /kahverengi/.test(n)) },
  { slot: 10, test: (p, n) => /adidas/.test(n) && /adistar control 5/.test(n) && /beyaz/.test(n) },
  { slot: 11, test: (p, n) => /ugg/.test(n) && /classic micro/.test(n) && /kahverengi/.test(n) && !/sari/.test(n) },
  { slot: 13, test: (p, n) => /vans/.test(n) && /old skool/.test(n) && /kadin/.test(n) && /siyah/.test(n) && !/platform/.test(n) },
  { slot: 14, test: (p, n) => /adidas/.test(n) && /tokyo/.test(n) && /siyah/.test(n) },
  { slot: 15, test: (p, n) => /puma/.test(n) && /ca pro classic/.test(n) && /beyaz/.test(n) && Number(p.price) === 3500 },
  { slot: 16, test: (p, n) => /puma/.test(n) && /ca pro classic/.test(n) && /beyaz/.test(n) && Number(p.price) === 3499 },
]

const ERKEK_RULES = [
  { slot: 1, test: (p, n) => /puma/.test(n) && /palermo/.test(n) && (/beyaz/.test(n) || /leather/.test(n)) },
  { slot: 2, test: (p, n) => /puma/.test(n) && /morphic/.test(n) },
  { slot: 3, test: (p, n) => /adidas/.test(n) && /superstar/.test(n) && /kahverengi/.test(n) },
  { slot: 4, test: (p, n) => /adidas/.test(n) && /handball spezial/.test(n) && /beyaz/.test(n) },
  { slot: 5, test: (p, n) => /new balance/.test(n) && /9060/.test(n) && /siyah/.test(n) && Number(p.price) === 10990 },
  { slot: 6, test: (p, n) => /new balance/.test(n) && /9060/.test(n) && /gri/.test(n) && !/lifestyle/.test(n) && Number(p.price) === 10990 },
  { slot: 7, test: (p, n) => /adidas/.test(n) && /adistar control 5/.test(n) && /beyaz/.test(n) },
  { slot: 8, test: (p, n) => /puma/.test(n) && /speedcat/.test(n) && /siyah/.test(n) },
  { slot: 12, test: (p, n) => /nike/.test(n) && /tech fleece/.test(n) && /siyah/.test(n) },
  { slot: 13, test: (p, n) => /lacoste/.test(n) && /hakim yaka/.test(n) && /lacivert/.test(n) },
  { slot: 14, test: (p, n) => /lacoste/.test(n) && /gomlek yaka/.test(n) && /kahverengi/.test(n) },
  { slot: 15, test: (p, n) => /new balance/.test(n) && /9060/.test(n) && /lifestyle/.test(n) && /gri/.test(n) },
  { slot: 16, test: (p, n) => /new balance/.test(n) && /740/.test(n) && /siyah/.test(n) },
  { slot: 18, test: (p, n) => /puma/.test(n) && /ca pro classic/.test(n) && /beyaz/.test(n) && Number(p.price) === 3500 },
  { slot: 19, test: (p, n) => /puma/.test(n) && /ca pro classic/.test(n) && /beyaz/.test(n) && Number(p.price) === 3499 },
]

function pickBestCandidate(rule, usedIds, preferredKind) {
  const candidates = list.filter((p) => !usedIds.has(p.id) && rule.test(p, fullText(p)))
  if (!candidates.length) return null
  candidates.sort((a, b) => {
    const score = (p) => {
      let s = 0
      if (!isSeed(p) && !isLaterAdded(p)) s += 100
      else if (!isSeed(p)) s += 40
      if (getExplicitNumber(p, preferredKind) !== null) s += 30
      if (norm(p.gender) !== 'cocuk') s += 20
      return s
    }
    return score(b) - score(a)
  })
  return candidates[0]
}

function buildOrderedList(kind, genderLabel, rules) {
  const slots = new Map()
  const usedIds = new Set()

  // 1) Once explicit numarali kadin-1 / erkek-1 gibi kayitlari kendi slotuna koy
  for (const p of list) {
    const num = getExplicitNumber(p, kind)
    if (num && num >= 1 && num <= 40 && !slots.has(num)) {
      slots.set(num, p)
      usedIds.add(p.id)
    }
  }

  // 2) Goruntulerdeki kesin kurallari uygula (eksik veya kaymis slotlari tam yerine oturt)
  for (const rule of rules) {
    const existing = slots.get(rule.slot)
    if (existing && rule.test(existing, fullText(existing))) continue
    const match = pickBestCandidate(rule, usedIds, kind)
    if (match) {
      if (existing) {
        usedIds.delete(existing.id)
      }
      // Eger match baska bir slottaysa oradan cikar
      for (const [k, v] of slots.entries()) {
        if (v.id === match.id) slots.delete(k)
      }
      slots.set(rule.slot, match)
      usedIds.add(match.id)
    }
  }

  // 3) Bos kalan ara slotlari (orn. #9, #12, #17..20) ayni havuzdaki orijinal urunlerle doldur
  const targetNorm = norm(genderLabel)
  const otherNorm = targetNorm === 'kadin' ? 'erkek' : 'kadin'
  const leftoverPool = list.filter((p) => {
    if (usedIds.has(p.id)) return false
    if (isSeed(p) || isLaterAdded(p)) return false
    const g = norm(p.gender)
    if (g === 'cocuk' || g === otherNorm) return false
    const otherNum = getExplicitNumber(p, otherNorm)
    if (otherNum !== null) return false
    return g === targetNorm || g === 'unisex'
  })

  const maxSlot = Math.max(20, ...slots.keys())
  for (let s = 1; s <= maxSlot && leftoverPool.length > 0; s++) {
    if (!slots.has(s)) {
      const nextItem = leftoverPool.shift()
      slots.set(s, nextItem)
      usedIds.add(nextItem.id)
    }
  }
  while (leftoverPool.length > 0) {
    const nextSlot = Math.max(0, ...slots.keys()) + 1
    const nextItem = leftoverPool.shift()
    slots.set(nextSlot, nextItem)
    usedIds.add(nextItem.id)
  }

  return [...slots.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, product]) => product)
}

const kadinOrdered = buildOrderedList('kadin', 'Kadın', KADIN_RULES)
const erkekOrdered = buildOrderedList('erkek', 'Erkek', ERKEK_RULES)

kadinOrdered.forEach((p, idx) => {
  p.kadinCatalogOrder = idx + 1
  p.isFeatured = true
})

erkekOrdered.forEach((p, idx) => {
  p.erkekCatalogOrder = idx + 1
  p.isFeatured = true
})

fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? list : { ...raw, products: list }, null, 2),
  'utf8'
)

console.log('\n=== KADIN ILK 20 SIRA ===')
kadinOrdered.slice(0, 20).forEach((p, i) => console.log(`${i + 1}. [${p.id}] ${p.brand} - ${p.name} (${p.price} TL)`))

console.log('\n=== ERKEK ILK 20 SIRA ===')
erkekOrdered.slice(0, 20).forEach((p, i) => console.log(`${i + 1}. [${p.id}] ${p.brand} - ${p.name} (${p.price} TL)`))

// app/pages/kategori/[slug].vue -> Yalnizca kadin ve erkek blogunu guncelle
const apiPath = path.resolve('app/composables/useCatalogApi.ts')
const apiSrc = fs.existsSync(apiPath) ? fs.readFileSync(apiPath, 'utf8') : ''
const supportsPage = /\bpage\??\s*:/.test(apiSrc)

const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

if (!catSrc.includes('kadinCatalogOrder')) {
  catSrc = catSrc.replace(
    '  cocukAksesuarOrder?: number\n}',
    '  cocukAksesuarOrder?: number\n  kadinCatalogOrder?: number\n  erkekCatalogOrder?: number\n}'
  )
}

const genderBlockRe = /    const gender = genderBySlug\[slug\.value\]\n    if \(gender\) \{[\s\S]*?\n    \}\n\n    const \[detail\]/
if (!genderBlockRe.test(catSrc)) {
  throw new Error('kategori/[slug].vue icinde gender blogu bulunamadi')
}

const fetchAllGenderCode = supportsPage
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

const genderBlockNew = `    const gender = genderBySlug[slug.value]
    if (gender) {
${fetchAllGenderCode}
      const orderKey = slug.value === 'kadin' ? 'kadinCatalogOrder' : 'erkekCatalogOrder'
      const ordered = allItems
        .filter((item) => typeof item[orderKey] === 'number')
        .sort((a, b) => (a[orderKey] ?? 999) - (b[orderKey] ?? 999))
      const orderedIds = new Set(ordered.map((item) => item.id))
      const rest = allItems.filter(
        (item) => !orderedIds.has(item.id) && (item.gender === gender || item.gender === 'Unisex')
      )
      const name = gender === 'Kadın' ? 'Kadın' : 'Erkek'
      return {
        category: {
          id: slug.value,
          name,
          slug: slug.value,
          image: '',
          description: \`Günlük stilini tamamlayacak \${name.toLowerCase()} sneaker ve spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep'te keşfet. Nike, adidas, Puma, New Balance, Converse ve daha birçok markanın farklı tarzlara hitap eden seçenekleriyle kendi görünümünü oluştur.\`,
        },
        products: [...ordered, ...rest],
      }
    }

    const [detail]`

catSrc = catSrc.replace(genderBlockRe, genderBlockNew)
fs.writeFileSync(catPath, catSrc, 'utf8')
console.log('\nTAMAM: Yalnizca Kadin ve Erkek siralamasi sabitlendi, diger tum sayfalar korundu.')
