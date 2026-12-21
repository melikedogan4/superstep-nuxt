import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, 'data')

const loadJson = (filename) => {
  const filePath = path.join(dataDir, filename)
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

const products = loadJson('products.json')
const categories = loadJson('categories.json')
const brands = loadJson('brands.json')
const banners = loadJson('banners.json')
const campaigns = loadJson('campaigns.json')
const stores = loadJson('stores.json')

const coupons = [
  {
    code: 'SUPER10',
    description: '3.000 TL ve üzeri alışverişlerde %10 indirim',
    discountType: 'percent',
    value: 10,
    minOrderAmount: 3000,
  },
  {
    code: 'HOSGELDIN250',
    description: '1.500 TL ve üzeri ilk siparişlerde 250 TL indirim',
    discountType: 'fixed',
    value: 250,
    minOrderAmount: 1500,
  },
  {
    code: 'KIS15',
    description: '5.000 TL ve üzeri kış alışverişlerinde %15 indirim',
    discountType: 'percent',
    value: 15,
    minOrderAmount: 5000,
  },
]

const normalize = (value) =>
  String(value ?? '')
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim()

const splitParam = (raw) =>
  String(raw ?? '')
    .split(',')
    .map((item) => normalize(item))
    .filter(Boolean)

const getCatalogFacets = (sourceList) => {
  const brandSet = new Set()
  const categorySet = new Set()
  const genderSet = new Set()
  const colorSet = new Set()
  const sizeSet = new Set()
  let minPrice = Infinity
  let maxPrice = 0

  for (const item of sourceList) {
    brandSet.add(item.brand)
    categorySet.add(item.category)
    genderSet.add(item.gender)
    for (const c of item.colors) colorSet.add(c.name)
    for (const s of item.sizes) sizeSet.add(s.size)
    if (item.price < minPrice) minPrice = item.price
    if (item.price > maxPrice) maxPrice = item.price
  }

  return {
    brands: Array.from(brandSet).sort((a, b) => a.localeCompare(b, 'tr')),
    categories: Array.from(categorySet).sort((a, b) => a.localeCompare(b, 'tr')),
    genders: Array.from(genderSet),
    colors: Array.from(colorSet).sort((a, b) => a.localeCompare(b, 'tr')),
    sizes: Array.from(sizeSet).sort((a, b) =>
      String(a).localeCompare(String(b), 'tr', { numeric: true })
    ),
    minPrice: Number.isFinite(minPrice) ? minPrice : 0,
    maxPrice,
  }
}

const app = express()
const PORT = Number(process.env.API_PORT || 3001)

app.use(cors())
app.use(express.json())

app.use((req, _res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`)
  next()
})

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'superstep-catalog-api',
    timestamp: new Date().toISOString(),
    counts: {
      products: products.length,
      categories: categories.length,
      brands: brands.length,
      banners: banners.length,
      campaigns: campaigns.length,
      stores: stores.length,
    },
  })
})

// 2. Öne çıkan / çok satan ürünler
app.get('/api/products/featured', (req, res) => {
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 12))
  const type = String(req.query.type || 'featured')

  let list = products
  if (type === 'bestseller') {
    list = products.filter((p) => p.isBestseller)
  } else if (type === 'new') {
    list = products.filter((p) => p.isNew)
  } else if (type === 'discount') {
    list = products
      .filter((p) => p.discountRate > 0)
      .sort((a, b) => b.discountRate - a.discountRate)
  } else {
    list = products.filter((p) => p.isFeatured || p.isBestseller)
  }

  res.json({
    success: true,
    data: list.slice(0, limit),
  })
})

// 3. Canlı arama ve öneriler
app.get('/api/products/search', (req, res) => {
  const rawQuery = String(req.query.q || '').trim()
  const q = normalize(rawQuery)
  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8))

  if (!q) {
    return res.json({
      success: true,
      data: {
        query: '',
        total: 0,
        items: [],
        suggestions: ['Nike', 'adidas Samba', 'New Balance 9060', 'UGG', 'Vans Old Skool'],
      },
    })
  }

  const matched = products.filter((p) => {
    const haystack = normalize(
      `${p.brand} ${p.name} ${p.category} ${p.gender} ${p.subGender || ''} ${p.description} ${p.tags.join(' ')}`
    )
    return haystack.includes(q)
  })

  const suggestions = Array.from(
    new Set(matched.slice(0, 6).map((p) => `${p.brand} ${p.name}`))
  )

  res.json({
    success: true,
    data: {
      query: rawQuery,
      total: matched.length,
      items: matched.slice(0, limit),
      suggestions,
    },
  })
})

// 4. Filtrelenebilir, sıralanabilir, sayfalanabilir ürün listesi
app.get('/api/products', (req, res) => {
  const {
    q,
    gender,
    subGender,
    category,
    brand,
    color,
    size,
    minPrice,
    maxPrice,
    discount,
    isNew,
    featured,
    inStock,
    sort = 'featured',
    page = '1',
    limit = '12',
  } = req.query

  let filtered = [...products]

  if (q) {
    const queryNorm = normalize(q)
    filtered = filtered.filter((p) =>
      normalize(
        `${p.brand} ${p.name} ${p.category} ${p.gender} ${p.description} ${p.sku} ${p.tags.join(' ')}`
      ).includes(queryNorm)
    )
  }

  if (gender) {
    const allowedGenders = splitParam(gender)
    filtered = filtered.filter((p) => {
      const pGender = normalize(p.gender)
      if (allowedGenders.includes(pGender)) return true
      // Kadın/Erkek seçimlerinde Unisex ürünleri de dahil et
      if (
        pGender === 'unisex' &&
        (allowedGenders.includes('kadin') || allowedGenders.includes('erkek'))
      ) {
        return true
      }
      return false
    })
  }

  if (subGender) {
    const allowedSub = splitParam(subGender)
    filtered = filtered.filter((p) => allowedSub.includes(normalize(p.subGender)))
  }

  if (category) {
    const allowedCat = splitParam(category)
    filtered = filtered.filter(
      (p) =>
        allowedCat.includes(normalize(p.category)) ||
        allowedCat.includes(normalize(p.categorySlug))
    )
  }

  if (brand) {
    const allowedBrand = splitParam(brand)
    filtered = filtered.filter(
      (p) =>
        allowedBrand.includes(normalize(p.brand)) ||
        allowedBrand.includes(normalize(p.brandSlug))
    )
  }

  if (color) {
    const allowedColor = splitParam(color)
    filtered = filtered.filter((p) =>
      p.colors.some((c) => allowedColor.some((ac) => normalize(c.name).includes(ac)))
    )
  }

  if (size) {
    const allowedSize = splitParam(size)
    filtered = filtered.filter((p) =>
      p.sizes.some((s) => allowedSize.includes(normalize(s.size)) && s.stock > 0)
    )
  }

  if (minPrice !== undefined && minPrice !== '') {
    const min = Number(minPrice)
    if (!Number.isNaN(min)) filtered = filtered.filter((p) => p.price >= min)
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    const max = Number(maxPrice)
    if (!Number.isNaN(max)) filtered = filtered.filter((p) => p.price <= max)
  }

  if (discount === 'true' || discount === '1') {
    filtered = filtered.filter((p) => p.discountRate > 0)
  }

  if (isNew === 'true' || isNew === '1') {
    filtered = filtered.filter((p) => p.isNew)
  }

  if (featured === 'true' || featured === '1') {
    filtered = filtered.filter((p) => p.isFeatured)
  }

  if (inStock === 'true' || inStock === '1') {
    filtered = filtered.filter((p) => p.sizes.some((s) => s.stock > 0))
  }

  switch (String(sort)) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'discount-desc':
      filtered.sort((a, b) => b.discountRate - a.discountRate || a.price - b.price)
      break
    case 'rating-desc':
      filtered.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      break
    case 'newest':
      filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating)
      break
    case 'featured':
    default:
      filtered.sort(
        (a, b) =>
          Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
          Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)) ||
          b.rating - a.rating
      )
      break
  }

  const pageNum = Math.max(1, parseInt(String(page), 10) || 1)
  const limitNum = Math.min(100, Math.max(1, parseInt(String(limit), 10) || 12))
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / limitNum))
  const safePage = Math.min(pageNum, totalPages)
  const start = (safePage - 1) * limitNum
  const items = filtered.slice(start, start + limitNum)

  res.json({
    success: true,
    data: items,
    meta: {
      page: safePage,
      limit: limitNum,
      total,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
    filters: getCatalogFacets(products),
  })
})

// 5. İlgili ürünler
app.get('/api/products/:idOrSlug/related', (req, res) => {
  const key = normalize(req.params.idOrSlug)
  const limit = Math.min(12, Math.max(1, Number(req.query.limit) || 4))
  const target = products.find(
    (p) => normalize(p.id) === key || normalize(p.slug) === key
  )

  if (!target) {
    return res.status(404).json({
      success: false,
      error: 'Ürün bulunamadı',
      statusCode: 404,
    })
  }

  const related = products
    .filter((p) => p.id !== target.id)
    .map((p) => {
      let score = 0
      if (p.categorySlug === target.categorySlug) score += 3
      if (p.brandSlug === target.brandSlug) score += 2
      if (p.gender === target.gender) score += 1
      return { product: p, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .slice(0, limit)
    .map((entry) => entry.product)

  res.json({
    success: true,
    data: related,
  })
})

// 6. Tekil ürün detayı (id veya slug ile)
app.get('/api/products/:idOrSlug', (req, res) => {
  const key = normalize(req.params.idOrSlug)
  const product = products.find(
    (p) => normalize(p.id) === key || normalize(p.slug) === key
  )

  if (!product) {
    return res.status(404).json({
      success: false,
      error: 'Ürün bulunamadı',
      statusCode: 404,
    })
  }

  res.json({
    success: true,
    data: product,
  })
})

// 7. Tüm kategoriler (ürün sayılarıyla)
app.get('/api/categories', (_req, res) => {
  const enriched = categories.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.categorySlug === cat.slug).length,
  }))
  res.json({ success: true, data: enriched })
})

// 8. Tekil kategori ve ürünleri
app.get('/api/categories/:slug', (req, res) => {
  const slug = normalize(req.params.slug)
  const category = categories.find(
    (c) => normalize(c.slug) === slug || normalize(c.id) === slug
  )

  if (!category) {
    return res.status(404).json({
      success: false,
      error: 'Kategori bulunamadı',
      statusCode: 404,
    })
  }

  const categoryProducts =
    category.slug === 'giyim'
      ? products.filter((p) => ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(p.categorySlug))
      : products.filter((p) => p.categorySlug === category.slug)
  res.json({
    success: true,
    data: {
      category: { ...category, productCount: categoryProducts.length },
      products: categoryProducts,
    },
  })
})

// 9. Tüm markalar (ürün sayılarıyla)
app.get('/api/brands', (req, res) => {
  let list = brands.map((b) => ({
    ...b,
    productCount: products.filter((p) => p.brandSlug === b.slug).length,
  }))

  if (req.query.featured === 'true') {
    list = list.filter((b) => b.featured)
  }

  res.json({ success: true, data: list })
})

// 10. Tekil marka ve ürünleri
app.get('/api/brands/:slug', (req, res) => {
  const slug = normalize(req.params.slug)
  const brand = brands.find(
    (b) => normalize(b.slug) === slug || normalize(b.id) === slug
  )

  if (!brand) {
    return res.status(404).json({
      success: false,
      error: 'Marka bulunamadı',
      statusCode: 404,
    })
  }

  const brandProducts = products.filter((p) => p.brandSlug === brand.slug)
  res.json({
    success: true,
    data: {
      brand: { ...brand, productCount: brandProducts.length },
      products: brandProducts,
    },
  })
})

// 11. Ana sayfa afişleri (banners)
app.get('/api/banners', (_req, res) => {
  res.json({ success: true, data: banners })
})

// 12. Kampanyalar
app.get('/api/campaigns', (req, res) => {
  let list = campaigns
  if (req.query.active === 'true') {
    list = list.filter((c) => c.isActive)
  }
  res.json({ success: true, data: list })
})

// 13. Tekil kampanya ve kapsamındaki ürünler
app.get('/api/campaigns/:slug', (req, res) => {
  const slug = normalize(req.params.slug)
  const campaign = campaigns.find(
    (c) => normalize(c.slug) === slug || normalize(c.id) === slug
  )

  if (!campaign) {
    return res.status(404).json({
      success: false,
      error: 'Kampanya bulunamadı',
      statusCode: 404,
    })
  }

  const campaignProducts = products.filter((p) => {
    if (campaign.targetBrand && normalize(p.brand) !== normalize(campaign.targetBrand)) {
      return false
    }
    if (
      campaign.targetCategory &&
      normalize(p.category) !== normalize(campaign.targetCategory)
    ) {
      return false
    }
    if (campaign.minDiscountRate && p.discountRate < campaign.minDiscountRate) {
      return false
    }
    return true
  })

  res.json({
    success: true,
    data: {
      campaign,
      products: campaignProducts,
    },
  })
})

// 14. Mağaza listesi (filtreleme, sıralama ve sayfalama)
app.get('/api/stores', (req, res) => {
  const { city, concept, q, sort = 'city-asc', page = '1', limit = '50' } = req.query
  let list = [...stores]

  if (city) {
    list = list.filter((s) => normalize(s.city) === normalize(city))
  }
  if (concept) {
    list = list.filter((s) => normalize(s.concept) === normalize(concept))
  }
  if (q) {
    const queryNorm = normalize(q)
    list = list.filter((s) =>
      normalize(`${s.name}${s.city} ${s.district}${s.address}`).includes(queryNorm)
    )
  }

  switch (String(sort)) {
    case 'name-asc':
      list.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
      break
    case 'name-desc':
      list.sort((a, b) => b.name.localeCompare(a.name, 'tr'))
      break
    case 'city-desc':
      list.sort((a, b) => b.city.localeCompare(a.city, 'tr') || a.name.localeCompare(b.name, 'tr'))
      break
    case 'city-asc':
    default:
      list.sort((a, b) => a.city.localeCompare(b.city, 'tr') || a.name.localeCompare(b.name, 'tr'))
      break
  }

  const pageNum = Math.max(1, parseInt(String(page), 10) || 1)
  const limitNum = Math.min(100, Math.max(1, parseInt(String(limit), 10) || 50))
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limitNum))
  const safePage = Math.min(pageNum, totalPages)
  const start = (safePage - 1) * limitNum
  const items = list.slice(start, start + limitNum)

  res.json({
    success: true,
    data: items,
    meta: {
      total,
      page: safePage,
      limit: limitNum,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  })
})

// 15. Kupon doğrulama
app.post('/api/coupons/validate', (req, res) => {
  const code = String(req.body?.code || '').trim().toUpperCase()
  const subtotal = Number(req.body?.subtotal || 0)

  if (!code) {
    return res.status(400).json({
      success: false,
      error: 'Lütfen bir kupon kodu girin.',
      statusCode: 400,
    })
  }

  const coupon = coupons.find((c) => c.code === code)
  if (!coupon) {
    return res.status(404).json({
      success: false,
      error: 'Geçersiz veya süresi dolmuş kupon kodu.',
      statusCode: 404,
    })
  }

  if (subtotal < coupon.minOrderAmount) {
    return res.status(400).json({
      success: false,
      error: `Bu kupon en az ${coupon.minOrderAmount.toLocaleString('tr-TR')} TL tutarındaki sepetlerde geçerlidir.`,
      statusCode: 400,
    })
  }

  const discountAmount =
    coupon.discountType === 'percent'
      ? Math.round((subtotal * coupon.value) / 100)
      : Math.min(subtotal, coupon.value)

  res.json({
    success: true,
    data: {
      coupon,
      discountAmount,
    },
  })
})

// Bilinmeyen API rotaları için 404
app.use('/api', (_req, res) => {
  res.status(404).json({
    success: false,
    error: 'İstenen API ucu bulunamadı.',
    statusCode: 404,
  })
})

// Genel sunucu hata yakalayıcı
app.use((err, _req, res, _next) => {
  console.error('[API ERROR]', err)
  res.status(500).json({
    success: false,
    error: 'Sunucu tarafında beklenmeyen bir hata oluştu.',
    statusCode: 500,
  })
})

app.listen(PORT, () => {
  console.log(`SuperStep Express API http://localhost:${PORT} adresinde çalışıyor (${products.length} ürün yüklendi)`)
})