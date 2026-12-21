import fs from 'node:fs'
import path from 'node:path'

const dataDir = path.resolve('server-api/data')
fs.mkdirSync(dataDir, { recursive: true })

const FALLBACK_SVG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"%3E%3Crect width="640" height="480" fill="%23f5f5f5"/%3E%3Cpath d="M150 290h340l-40 65H190z" fill="%23111"/%3E%3C/svg%3E'

const slugify = (text) =>
  String(text)
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const uImg = (photoId, alt = '') => ({
  url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=960&q=85`,
  fallback: FALLBACK_SVG,
  alt,
})

const localImg = (filename, alt = '') => ({
  url: `/images/superkids/${filename}`,
  fallback: '/images/superkids/banner-avantajli.jpg',
  alt,
})

const sizeRange = (sizes, baseStock = 8) =>
  sizes.map((size, idx) => ({
    size,
    stock: idx % 5 === 0 ? Math.max(2, baseStock - 5) : baseStock,
  }))

const categories = [
  { id: 'sneaker', name: 'Sneaker', slug: 'sneaker', image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85', description: 'Sokak stilinin vazgeçilmez sneaker koleksiyonu.' },
  { id: 'bot', name: 'Bot', slug: 'bot', image: '/images/superkids/category-bot.jpg', description: 'Soğuk ve yağışlı günlere dayanıklı bot modelleri.' },
  { id: 'terlik', name: 'Terlik', slug: 'terlik', image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85', description: 'Günlük ve ev içi kullanımda yüksek konforlu terlikler.' },
  { id: 'kosu-ayakkabisi', name: 'Koşu Ayakkabısı', slug: 'kosu-ayakkabisi', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', description: 'Yastıklamalı ve hafif performans koşu ayakkabıları.' },
  { id: 'giyim', name: 'Giyim', slug: 'giyim', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', description: 'Tişört, polo ve günlük sokak giyim parçaları.' },
  { id: 'mont', name: 'Mont', slug: 'mont', image: '/images/superkids/category-mont.jpg', description: 'Mevsim geçişi ve kış ayları için teknik dış giyim.' },
  { id: 'sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/superkids/category-sweatshirt.jpg', description: 'Yumuşak fleece ve pamuklu sweatshirt koleksiyonu.' },
  { id: 'esofman-alti', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/superkids/category-jogger.jpg', description: 'Rahat kesimli jogger ve eşofman altları.' },
  { id: 'canta', name: 'Çanta', slug: 'canta', image: '/images/superkids/category-canta.jpg', description: 'Okul, spor ve şehir içi kullanım için sırt ve omuz çantaları.' },
  { id: 'bere', name: 'Bere', slug: 'bere', image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85', description: 'Soğuk havalarda stili tamamlayan örme bereler.' },
  { id: 'aksesuar', name: 'Aksesuar', slug: 'aksesuar', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85', description: 'Şapka, çorap ve günlük sokak stili aksesuarları.' },
]

const brands = [
  { id: 'nike', name: 'Nike', slug: 'nike', logo: 'NIKE', bannerImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=85', description: 'İkonik sneaker mirasını yenilikçi taban teknolojileriyle buluşturan küresel spor markası.', origin: 'ABD', featured: true },
  { id: 'adidas', name: 'adidas', slug: 'adidas', logo: 'adidas', bannerImage: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1600&q=85', description: 'Üç bant mirasıyla teras kültüründen modern şehir stiline uzanan zamansız koleksiyonlar.', origin: 'Almanya', featured: true },
  { id: 'new-balance', name: 'New Balance', slug: 'new-balance', logo: 'NEW BALANCE', bannerImage: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1600&q=85', description: 'Koşu arşivinden gelen konforu katmanlı retro silüetlerle sunan ikonik marka.', origin: 'ABD', featured: true },
  { id: 'vans', name: 'Vans', slug: 'vans', logo: 'VANS', bannerImage: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1600&q=85', description: 'Kaykay kültürü ve Off The Wall ruhunu waffle tabanlarla yaşatan klasik stil.', origin: 'ABD', featured: true },
  { id: 'converse', name: 'Converse', slug: 'converse', logo: 'CONVERSE', bannerImage: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1600&q=85', description: 'Chuck Taylor mirasıyla nesiller boyu sokak modasının simgesi.', origin: 'ABD', featured: true },
  { id: 'puma', name: 'Puma', slug: 'puma', logo: 'PUMA', bannerImage: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1600&q=85', description: 'Motor sporları ve futbol teraslarından ilham alan dinamik tasarımlar.', origin: 'Almanya', featured: true },
  { id: 'lacoste', name: 'Lacoste', slug: 'lacoste', logo: 'LACOSTE', bannerImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=85', description: 'Tenis kortlarından doğan rafine spor şıklığı ve temiz çizgiler.', origin: 'Fransa', featured: true },
  { id: 'ugg', name: 'UGG', slug: 'ugg', logo: 'UGG', bannerImage: '/images/superkids/ugg-hero.jpg', description: 'Yumuşak süet saya ve sıcak astarlı ikonik bot ve terlik koleksiyonları.', origin: 'ABD', featured: true },
  { id: 'salomon', name: 'Salomon', slug: 'salomon', logo: 'SALOMON', bannerImage: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1600&q=85', description: 'Dağ sporlarından şehir sokaklarına taşınan teknik trail sneakerlar.', origin: 'Fransa', featured: true },
  { id: 'skechers', name: 'Skechers', slug: 'skechers', logo: 'SKECHERS', bannerImage: '/images/superkids/brand-skechers.jpg', description: 'Gün boyu hafiflik sunan konfor odaklı yürüyüş ve çocuk ayakkabıları.', origin: 'ABD', featured: false },
  { id: 'igor', name: 'Igor', slug: 'igor', logo: 'IGOR', bannerImage: '/images/superkids/igor-verona-bebek-pembe.jpg', description: 'Çocuklar için renkli ve suya dayanıklı İspanyol bot tasarımları.', origin: 'İspanya', featured: false },
]

const banners = [
  { id: 'ss-banner-01', eyebrow: 'JORDAN', title: 'Oyunun dışında da sahne senin.', subtitle: 'Jordan enerjisini sokak stiline taşı.', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=2000&q=90', mobileImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85', alt: 'Jordan tarzından ilham alan sneaker kampanyası', href: '/marka/nike', ctaLabel: 'Koleksiyonu Keşfet' },
  { id: 'ss-banner-02', eyebrow: 'NIKE', title: 'Her adımda kendi ritmin.', subtitle: 'Şehrin temposuna hazır ikonik Nike modelleri.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2000&q=90', mobileImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', alt: 'Nike sneaker kampanyası', href: '/marka/nike', ctaLabel: 'Nike Ürünleri' },
  { id: 'ss-banner-03', eyebrow: 'VANS', title: 'Off the wall. Her gün.', subtitle: 'Klasik kaykay stiline yeni bir bakış.', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=2000&q=90', mobileImage: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85', alt: 'Vans sneaker kampanyası', href: '/marka/vans', ctaLabel: 'Vans Modelleri' },
  { id: 'ss-banner-04', eyebrow: 'SUPERKIDS', title: 'Küçük adımlar, büyük enerji.', subtitle: 'UGG, Converse ve adidas çocuk koleksiyonları şimdi burada.', image: '/images/superkids/banner-new-arrivals.jpg', mobileImage: '/images/superkids/banner-new-arrivals-mobile.jpg', alt: 'SuperKids yeni sezon kampanyası', href: '/superkids', ctaLabel: 'SuperKids Dünyası' },
]

const campaigns = [
  { id: 'camp-01', slug: 'yil-sonu-sneaker-firsatlari', eyebrow: 'SEZON FIRSATI', title: 'Yıl Sonu Sneaker İndirimi', subtitle: 'Seçili ikonik sneaker modellerinde %30’a varan indirimler seni bekliyor.', badge: '%30’A VARAN', discountText: 'Seçili sneakerlarda büyük fırsat', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=85', href: '/kampanyalar?campaign=yil-sonu-sneaker-firsatlari', startDate: '2026-12-01', endDate: '2027-01-15', isActive: true, targetCategory: 'Sneaker', minDiscountRate: 10 },
  { id: 'camp-02', slug: 'nike-ikonik-seckisi', eyebrow: 'MARKA ODAĞI', title: 'Nike İkonik Seçkisi', subtitle: 'Air Force 1, Dunk Low ve P-6000 serisiyle sokak stilini yenile.', badge: 'YENİ SEZON', discountText: 'Nike favorilerinde özel fiyatlar', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=85', href: '/marka/nike', startDate: '2026-12-01', endDate: '2027-01-31', isActive: true, targetBrand: 'Nike' },
  { id: 'camp-03', slug: 'adidas-teras-klasikleri', eyebrow: 'RETRO MİRAS', title: 'adidas Teras Klasikleri', subtitle: 'Samba OG, Gazelle Indoor ve Campus 00s modelleriyle zamansız görünüm.', badge: 'ÇOK SATAN', discountText: 'Teras koleksiyonu stoklarda', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1400&q=85', href: '/marka/adidas', startDate: '2026-12-05', endDate: '2027-02-01', isActive: true, targetBrand: 'adidas' },
  { id: 'camp-04', slug: 'kis-bot-ve-mont-gunleri', eyebrow: 'KIŞ HAZIRLIĞI', title: 'Kışlık Bot ve Mont Günleri', subtitle: 'Soğuk havalara karşı UGG, Salomon ve Nike dış giyim ürünlerini keşfet.', badge: 'KIŞ SEÇKİSİ', discountText: 'Bot ve montlarda avantajlı fiyatlar', image: '/images/superkids/banner-jacket-coat.jpg', href: '/kategori/bot', startDate: '2026-11-15', endDate: '2027-02-28', isActive: true, targetCategory: 'Bot' },
  { id: 'camp-05', slug: 'superkids-avantajli-urunler', eyebrow: 'SUPERKIDS', title: 'SuperKids Avantajlı Ürünler', subtitle: 'Çocuk sneaker ve botlarında %50’ye varan sezon fırsatları.', badge: '%50’YE VARAN', discountText: 'Çocuk koleksiyonunda ekstra fırsat', image: '/images/superkids/banner-avantajli.jpg', href: '/superkids', startDate: '2026-12-01', endDate: '2027-01-20', isActive: true, minDiscountRate: 20 },
  { id: 'camp-06', slug: 'supermember-ekstra-indirim', eyebrow: 'SUPERMEMBER', title: 'Sepette SUPER10 Koduyla %10 İndirim', subtitle: '3.000 TL ve üzeri alışverişlerde geçerli kupon kodunu sepette kullan.', badge: 'KUPON: SUPER10', discountText: 'Sepette anında %10 avantaj', image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1400&q=85', href: '/kategori/sneaker', startDate: '2026-12-01', endDate: '2027-03-01', isActive: true, minDiscountRate: 5 },
]

const stores = [
  { id: 'ist-01', name: 'SuperStep İstinyePark', concept: 'SuperStep', city: 'İstanbul', district: 'Sarıyer', address: 'Pınar Mahallesi, Katar Caddesi No: 11, İstinyePark AVM', phone: '+90 212 345 10 01', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim', 'SuperMember Puan'] },
  { id: 'ist-02', name: 'House of SuperStep Zorlu Center', concept: 'House of SuperStep', city: 'İstanbul', district: 'Beşiktaş', address: 'Levazım Mahallesi, Koru Sokak No: 2, Zorlu Center AVM', phone: '+90 212 345 10 02', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Sneaker Temizlik Barı', 'Özel Tasarım Alanı'] },
  { id: 'ist-03', name: 'SuperKids Akasya', concept: 'SuperKids', city: 'İstanbul', district: 'Üsküdar', address: 'Acıbadem Mahallesi, Çeçen Sokak No: 25, Akasya AVM', phone: '+90 216 345 10 03', hours: 'Her gün 10:00 - 22:00', services: ['Çocuk Ayak Ölçümü', 'Mağazadan Teslim Al', 'Ücretsiz Değişim'] },
  { id: 'ist-04', name: 'SuperStep Mall of İstanbul', concept: 'SuperStep', city: 'İstanbul', district: 'Başakşehir', address: 'Ziya Gökalp Mahallesi, Süleyman Demirel Bulvarı No: 7, Mall of İstanbul', phone: '+90 212 345 10 04', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim'] },
  { id: 'ank-01', name: 'SuperStep Armada', concept: 'SuperStep', city: 'Ankara', district: 'Söğütözü', address: 'Dumlupınar Bulvarı No: 6, Armada AVM', phone: '+90 312 345 20 01', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim'] },
  { id: 'ank-02', name: 'House of SuperStep Kentpark', concept: 'House of SuperStep', city: 'Ankara', district: 'Çankaya', address: 'Mustafa Kemal Mahallesi, Dumlupınar Bulvarı No: 164, Kentpark AVM', phone: '+90 312 345 20 02', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Sneaker Temizlik Barı', 'Ücretsiz Değişim'] },
  { id: 'izm-01', name: 'SuperStep İstinyePark İzmir', concept: 'SuperStep', city: 'İzmir', district: 'Balçova', address: 'Bahçelerarası Mahallesi, Şehit Binbaşı Ali Resmi Tufan Sokak No: 3, İstinyePark İzmir', phone: '+90 232 345 30 01', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim', 'SuperMember Puan'] },
  { id: 'izm-02', name: 'SuperKids Hilltown Karşıyaka', concept: 'SuperKids', city: 'İzmir', district: 'Karşıyaka', address: 'Yalı Mahallesi, 6522. Sokak No: 3, Hilltown Karşıyaka AVM', phone: '+90 232 345 30 02', hours: 'Her gün 10:00 - 22:00', services: ['Çocuk Ayak Ölçümü', 'Mağazadan Teslim Al'] },
  { id: 'bur-01', name: 'SuperStep Korupark', concept: 'SuperStep', city: 'Bursa', district: 'Osmangazi', address: 'Emek Adnan Menderes Mahallesi, Mudanya Yolu Caddesi No: 2, Korupark AVM', phone: '+90 224 345 40 01', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim'] },
  { id: 'ant-01', name: 'SuperStep TerraCity', concept: 'SuperStep', city: 'Antalya', district: 'Muratpaşa', address: 'Fener Mahallesi, Tekelioğlu Caddesi No: 55, TerraCity AVM', phone: '+90 242 345 50 01', hours: 'Her gün 10:00 - 22:00', services: ['Mağazadan Teslim Al', 'Ücretsiz Değişim'] },
]

const rawProducts = [
  // --- Mevcut 15 SuperKids ürünü ---
  { id: 'sk-ugg-tazz-krem', slug: 'ugg-tazz-cocuk-krem-terlik', brand: 'UGG', name: 'Tazz Çocuk Krem Terlik', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Terlik', price: 9999, originalPrice: 9999, isNew: false, isFeatured: true, colors: [{ name: 'Krem', hex: '#d7c6a9' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('ugg-tazz-krem.jpg', 'UGG Tazz Çocuk Krem Terlik')], description: 'Yumuşak süet saya ve sıcak astarıyla UGG Tazz çocuk terliği.', material: 'Süet / UGGplush Astar' },
  { id: 'sk-ugg-tazz-kahverengi', slug: 'ugg-tazz-cocuk-kahverengi-terlik', brand: 'UGG', name: 'Tazz Çocuk Kahverengi Terlik', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Terlik', price: 9999, originalPrice: 9999, isNew: false, colors: [{ name: 'Kahverengi', hex: '#80573c' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('ugg-tazz-kahverengi.jpg', 'UGG Tazz Çocuk Kahverengi Terlik')], description: 'Süet dokusu ve sıcak astarıyla çocukların günlük stiline konfor katar.', material: 'Süet / Yün Astar' },
  { id: 'sk-ugg-tasman-siyah', slug: 'ugg-tasman-cocuk-siyah-terlik', brand: 'UGG', name: 'Tasman Çocuk Siyah Terlik', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Terlik', price: 8999, originalPrice: 8999, isNew: false, colors: [{ name: 'Siyah', hex: '#151515' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('ugg-tasman-siyah.jpg', 'UGG Tasman Çocuk Siyah Terlik')], description: 'Tasman örgü biyeli çocuk terliği, sıcak astarlı yapısıyla rahatlık sunar.', material: 'Süet / EVA Taban' },
  { id: 'sk-ugg-tasman-kahverengi', slug: 'ugg-tasman-cocuk-kahverengi-terlik', brand: 'UGG', name: 'Tasman Çocuk Kahverengi Terlik', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Terlik', price: 8999, originalPrice: 8999, isNew: false, colors: [{ name: 'Kahverengi', hex: '#8a5c3c' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('ugg-tasman-kahverengi.jpg', 'UGG Tasman Çocuk Kahverengi Terlik')], description: 'Klasik Tasman silüeti ve yumuşak astarıyla çocuklar için sıcak konfor.', material: 'Süet / Yün Astar' },
  { id: 'sk-ugg-classic-bot', slug: 'ugg-classic-cocuk-bot-krem', brand: 'UGG', name: 'Classic Çocuk Bot', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Bot', price: 8599, originalPrice: 8599, isNew: false, isBestseller: true, colors: [{ name: 'Krem', hex: '#d7c6a9' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('ugg-classic-bot-krem.jpg', 'UGG Classic Çocuk Bot')], description: 'Süet dış yüzeyi ve sıcak iç astarıyla UGG Classic çocuk botu.', material: 'Süet / Sıcak Astar' },
  { id: 'sk-converse-eva-high', slug: 'converse-eva-lift-cocuk-siyah-high', brand: 'Converse', name: 'Chuck Taylor All Star EVA Lift Çocuk Siyah Sneaker - High', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Sneaker', price: 2519, originalPrice: 3599, lowestPrice10Days: true, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34, 35]), images: [localImg('converse-eva-lift-high-siyah.jpg', 'Converse EVA Lift High')], description: 'Yüksek bilekli Converse EVA Lift çocuk sneaker modeli.', material: 'Kanvas / EVA Platform' },
  { id: 'sk-converse-eva-low', slug: 'converse-eva-lift-cocuk-siyah-low', brand: 'Converse', name: 'Chuck Taylor All Star Eva Lift Çocuk Siyah Sneaker - Low', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Sneaker', price: 2309, originalPrice: 3299, lowestPrice10Days: true, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34, 35]), images: [localImg('converse-eva-lift-low-siyah.jpg', 'Converse EVA Lift Low')], description: 'Alçak bilekli Converse EVA Lift çocuk sneaker modeli.', material: 'Kanvas / EVA Taban' },
  { id: 'sk-converse-baby-pink', slug: 'converse-chuck-taylor-bebek-pembe-sneaker', brand: 'Converse', name: 'Chuck Taylor All Star Bebek Pembe Sneaker', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Sneaker', price: 2999, originalPrice: 2999, isNew: false, colors: [{ name: 'Pembe', hex: '#e8a4b2' }], sizes: sizeRange([18, 19, 20, 21, 22, 23, 24]), images: [localImg('converse-bebek-pembe.jpg', 'Converse Bebek Pembe')], description: 'Kanvas saya ve ikonik yıldız bilek etiketiyle Converse bebek sneaker.', material: 'Kanvas' },
  { id: 'sk-converse-red-high', slug: 'converse-chuck-taylor-cocuk-kirmizi-sneaker', brand: 'Converse', name: 'Chuck Taylor All Star Kırmızı Çocuk Sneaker', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sneaker', price: 2379, originalPrice: 3399, lowestPrice10Days: true, isNew: false, colors: [{ name: 'Kırmızı', hex: '#c83d42' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34, 35]), images: [localImg('converse-cocuk-kirmizi.jpg', 'Converse Kırmızı Çocuk')], description: 'Converse Chuck Taylor All Star çocuk sneaker, klasik yüksek bilek tasarımı.', material: 'Kanvas / Kauçuk Taban' },
  { id: 'sk-new-balance-9060', slug: 'new-balance-9060-lifestyle-cocuk-siyah', brand: 'New Balance', name: '9060 Lifestyle Çocuk Siyah Spor Ayakkabı', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sneaker', price: 6399, originalPrice: 6399, isNew: false, isFeatured: true, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('new-balance-9060-cocuk-siyah.jpg', 'New Balance 9060 Çocuk')], description: 'New Balance 9060 çocuk spor ayakkabısı.', material: 'File / Süet' },
  { id: 'sk-adidas-campus-lights', slug: 'adidas-campus-00s-led-lights-cocuk-siyah', brand: 'adidas', name: 'Campus 00s Led Lights Çocuk Siyah Spor Ayakkabı', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sneaker', price: 4749, originalPrice: 4749, isNew: true, isFeatured: true, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('adidas-campus-cocuk-siyah.jpg', 'adidas Campus 00s Çocuk')], description: 'Işıklı tabanı ve elastik bağcıklarıyla adidas çocuk sneaker.', material: 'Süet / Kauçuk' },
  { id: 'sk-skechers-twisty-glow', slug: 'skechers-twisty-glow-bebek-isikli-pembe', brand: 'Skechers', name: 'Twisty Glow Bebek Işıklı Pembe Spor Ayakkabı', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Sneaker', price: 2099, originalPrice: 2624, lowestPrice10Days: true, isNew: false, colors: [{ name: 'Pembe', hex: '#e8a4b2' }], sizes: sizeRange([20, 21, 22, 23, 24, 25]), images: [localImg('skechers-twisty-glow-bebek-pembe.jpg', 'Skechers Twisty Glow')], description: 'Işıklı detaylarıyla Skechers Twisty Glow bebek sneaker.', material: 'Sentetik File' },
  { id: 'sk-puma-rebound', slug: 'puma-rebound-v6-low-cocuk-beyaz', brand: 'Puma', name: 'Rebound V6 Low Çocuk Beyaz Spor Ayakkabı', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sneaker', price: 3099, originalPrice: 3099, isNew: false, colors: [{ name: 'Beyaz', hex: '#f5f5f5' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('puma-rebound-cocuk-beyaz.jpg', 'Puma Rebound V6 Çocuk')], description: 'Günlük kullanım için Puma Rebound V6 Low çocuk sneaker.', material: 'Sentetik Deri' },
  { id: 'sk-vans-old-skool-v', slug: 'vans-uy-old-skool-v-cocuk-siyah', brand: 'Vans', name: 'Uy Old Skool V Çocuk Siyah Sneaker', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sneaker', price: 1699, originalPrice: 3399, lowestPrice10Days: true, isNew: false, isBestseller: true, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34]), images: [localImg('vans-old-skool-v-cocuk-siyah.jpg', 'Vans Old Skool V Çocuk')], description: 'Vans çocuk Old Skool V sneaker, pratik cırt cırtlı kapama.', material: 'Kanvas / Süet' },
  { id: 'sk-igor-verona', slug: 'igor-verona-bebek-pembe-bot', brand: 'Igor', name: 'Verona Bebek Pembe Bot', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Bot', price: 1999, originalPrice: 1999, isNew: false, colors: [{ name: 'Pembe', hex: '#e8a4b2' }], sizes: sizeRange([20, 21, 22, 23, 24, 25]), images: [localImg('igor-verona-bebek-pembe.jpg', 'Igor Verona Bebek Bot')], description: 'Suya dayanıklı esnek yapısıyla Igor Verona bebek botu.', material: 'PVC Su Geçirmez' },

  // --- Mevcut 29 yetişkin katalog ürünü ---
  { id: 'ss-001', slug: 'nike-air-force-1-07', brand: 'Nike', name: 'Air Force 1 07', gender: 'Unisex', category: 'Sneaker', price: 4999, originalPrice: 5499, isNew: false, isFeatured: true, isBestseller: true, colors: [{ name: 'Beyaz', hex: '#f7f7f5' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1542291026-7eec264c27ff', 'Nike Air Force 1 07'), uImg('photo-1552346154-21d32810aba3', 'Nike Air Force 1 07 Yan')], description: 'Günlük stilin ikonik parçası Air Force 1 07, dayanıklı deri görünümü ve yastıklamalı tabanıyla konforu sokak stiline taşır.', material: 'Gerçek ve Sentetik Deri' },
  { id: 'ss-002', slug: 'adidas-gazelle-indoor', brand: 'adidas', name: 'Gazelle Indoor', gender: 'Unisex', category: 'Sneaker', price: 4599, originalPrice: 4599, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Mavi', hex: '#315b9d' }, { name: 'Kırmızı', hex: '#a82932' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1608231387042-66d1773070a5', 'adidas Gazelle Indoor')], description: 'Süet üst yüzeyi ve ikonik T burun tasarımıyla Gazelle Indoor, retro mirası modern kombinlere taşır.', material: 'Süet / Kauçuk Taban' },
  { id: 'ss-003', slug: 'new-balance-530', brand: 'New Balance', name: '530', gender: 'Kadın', category: 'Sneaker', price: 4299, originalPrice: 4999, isNew: false, isFeatured: true, isBestseller: true, colors: [{ name: 'Beyaz/Gümüş', hex: '#d8dce0' }, { name: 'Krem', hex: '#e7dfd2' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1597045566677-8cf032ed6634', 'New Balance 530')], description: 'Koşu arşivinden ilham alan 530, ABZORB yastıklama hissi ve katmanlı görünümüyle gün boyu rahatlık sunar.', material: 'Nefes Alan File / Sentetik' },
  { id: 'ss-004', slug: 'vans-old-skool', brand: 'Vans', name: 'Old Skool', gender: 'Unisex', category: 'Sneaker', price: 3199, originalPrice: 3599, isNew: false, isBestseller: true, colors: [{ name: 'Siyah/Beyaz', hex: '#171717' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1525966222134-fcfa99b8ae77', 'Vans Old Skool')], description: 'Yan şerit detayı ve waffle tabanıyla Vans Old Skool, kaykay kültüründen gelen zamansız bir klasiktir.', material: 'Kanvas / Süet' },
  { id: 'ss-005', slug: 'converse-chuck-70-high', brand: 'Converse', name: 'Chuck 70 High', gender: 'Unisex', category: 'Sneaker', price: 3799, originalPrice: 4199, isNew: false, isFeatured: true, colors: [{ name: 'Siyah', hex: '#151515' }, { name: 'Krem', hex: '#e8dfcb' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [uImg('photo-1495555961986-6d4c1ecb7be3', 'Converse Chuck 70 High')], description: 'Daha yüksek kauçuk tabanı ve klasik kanvas üst yüzeyiyle Chuck 70, ikonik Converse stilini tamamlar.', material: 'Ağır Gramajlı Kanvas' },
  { id: 'ss-006', slug: 'puma-palermo', brand: 'Puma', name: 'Palermo', gender: 'Kadın', category: 'Sneaker', price: 3499, originalPrice: 3999, isNew: true, isFeatured: true, colors: [{ name: 'Yeşil', hex: '#42634c' }, { name: 'Pembe', hex: '#d898a3' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1556906781-9a412961c28c', 'Puma Palermo')], description: 'Futbol teraslarından ilham alan Palermo, T burun formu ve yumuşak süet dokusuyla öne çıkar.', material: 'Süet / Deri' },
  { id: 'ss-007', slug: 'lacoste-carnaby-pro', brand: 'Lacoste', name: 'Carnaby Pro', gender: 'Erkek', category: 'Sneaker', price: 5299, originalPrice: 5899, isNew: false, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Beyaz/Lacivert', hex: '#dce1e8' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1549298916-b41d501d3772', 'Lacoste Carnaby Pro')], description: 'Temiz çizgileri ve timsah logosuyla Carnaby Pro, günlük kombinlere sportif bir dokunuş katar.', material: 'Deri Saya' },
  { id: 'ss-008', slug: 'nike-dunk-low-retro', brand: 'Nike', name: 'Dunk Low Retro', gender: 'Erkek', category: 'Sneaker', price: 4799, originalPrice: 5299, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Beyaz/Siyah', hex: '#e8e8e8' }, { name: 'Beyaz/Yeşil', hex: '#658b63' }], sizes: sizeRange([39, 40, 41, 42, 43, 44, 45]), images: [uImg('photo-1551107696-a4b0c5a0d9a2', 'Nike Dunk Low Retro')], description: 'Basketbol sahasından ilham alan Dunk Low Retro, dolgulu bilek yapısı ve klasik renk bloklarıyla günlük kullanıma hazır.', material: 'Deri / Kauçuk Taban' },
  { id: 'ss-009', slug: 'adidas-samba-og', brand: 'adidas', name: 'Samba OG', gender: 'Kadın', category: 'Sneaker', price: 4499, originalPrice: 4999, isNew: false, isFeatured: true, isBestseller: true, colors: [{ name: 'Beyaz/Siyah', hex: '#efeee9' }, { name: 'Kahverengi', hex: '#77513a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1518002171953-a080ee817e1f', 'adidas Samba OG')], description: 'Futbol mirasından doğan Samba OG; deri üst yüzeyi, süet burun kaplaması ve kauçuk tabanıyla zamansızdır.', material: 'Deri / Süet' },
  { id: 'ss-010', slug: 'new-balance-327', brand: 'New Balance', name: '327', gender: 'Unisex', category: 'Sneaker', price: 3999, originalPrice: 4499, isNew: false, colors: [{ name: 'Gri', hex: '#a9aaa8' }, { name: 'Turuncu', hex: '#d66c3f' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [uImg('photo-1539185441755-769473a23570', 'New Balance 327')], description: '70’lerin koşu modellerini çağdaş bir yorumla buluşturan 327, geniş N logosu ve dişli dış tabanıyla dikkat çeker.', material: 'Naylon / Süet' },
  { id: 'ss-011', slug: 'vans-sk8-hi', brand: 'Vans', name: 'Sk8-Hi', gender: 'Erkek', category: 'Bot', price: 3599, originalPrice: 3999, isNew: false, colors: [{ name: 'Siyah/Beyaz', hex: '#202020' }], sizes: sizeRange([39, 40, 41, 42, 43, 44]), images: [localImg('category-bot.jpg', 'Vans Sk8-Hi')], description: 'Yüksek bilekli kanvas yapısı ve güçlendirilmiş burun bölgesiyle Sk8-Hi, klasik kaykay stilini destekler.', material: 'Kanvas / Süet' },
  { id: 'ss-013', slug: 'puma-suede-classic', brand: 'Puma', name: 'Suede Classic', gender: 'Erkek', category: 'Sneaker', price: 2999, originalPrice: 3499, isNew: false, colors: [{ name: 'Lacivert', hex: '#28334e' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([39, 40, 41, 42, 43, 44, 45]), images: [uImg('photo-1514989940723-e8e51635b782', 'Puma Suede Classic')], description: 'Yumuşak süet saya ve ikonik formuyla Suede Classic, spor kültürünün güçlü mirasını taşır.', material: 'Süet' },
  { id: 'ss-014', slug: 'lacoste-croco-slide', brand: 'Lacoste', name: 'Croco Slide', gender: 'Unisex', category: 'Terlik', price: 1899, originalPrice: 2199, isNew: true, colors: [{ name: 'Siyah', hex: '#151515' }, { name: 'Beyaz', hex: '#f7f7f7' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1603487742131-4160ec999306', 'Lacoste Croco Slide')], description: 'Yumuşak taban yapısı ve kabartmalı timsah logosuyla günlük kullanım için konforlu bir terlik.', material: 'Sentetik EVA' },
  { id: 'ss-015', slug: 'nike-club-fleece-hoodie', brand: 'Nike', name: 'Club Fleece Hoodie', gender: 'Kadın', category: 'Giyim', price: 2799, originalPrice: 3199, isNew: false, colors: [{ name: 'Gri', hex: '#b8b8b8' }, { name: 'Siyah', hex: '#1b1b1b' }], sizes: sizeRange(['XS', 'S', 'M', 'L', 'XL']), images: [uImg('photo-1556821840-3a63f95609a7', 'Nike Club Fleece Hoodie')], description: 'Yumuşak fleece kumaşı ve rahat kesimiyle serin günlerde sıcaklık sağlayan günlük kapüşonlu üst.', material: '%80 Pamuk, %20 Polyester' },
  { id: 'ss-016', slug: 'adidas-trefoil-t-shirt', brand: 'adidas', name: 'Trefoil T-Shirt', gender: 'Erkek', category: 'Giyim', price: 1499, originalPrice: 1699, isNew: true, colors: [{ name: 'Beyaz', hex: '#f8f8f8' }, { name: 'Siyah', hex: '#111111' }], sizes: sizeRange(['S', 'M', 'L', 'XL', 'XXL']), images: [uImg('photo-1521572163474-6864f9cf17ab', 'adidas Trefoil T-Shirt')], description: 'Pamuklu kumaşı ve ikonik Trefoil baskısıyla günlük stile sportif bir karakter katar.', material: '%100 Pamuk' },
  { id: 'ss-017', slug: 'new-balance-logo-cap', brand: 'New Balance', name: 'Logo Cap', gender: 'Unisex', category: 'Aksesuar', price: 1199, originalPrice: 1399, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Haki', hex: '#73735a' }], sizes: sizeRange(['Tek Beden']), images: [uImg('photo-1588850561407-ed78c282e89b', 'New Balance Logo Cap')], description: 'Ayarlanabilir arka bandı ve işlemeli logo detayıyla günlük kullanıma uygun pamuklu şapka.', material: '%100 Pamuk Twill' },
  { id: 'ss-019', slug: 'nike-p-6000', brand: 'Nike', name: 'P-6000', gender: 'Kadın', category: 'Sneaker', price: 4999, originalPrice: 5499, isNew: true, isFeatured: true, colors: [{ name: 'Beyaz/Gümüş', hex: '#d8dce0' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1600269452121-4f2416e55c28', 'Nike P-6000')], description: '2000’lerin koşu estetiğinden ilham alan katmanlı P-6000, günlük kullanıma uygun yastıklama sunar.', material: 'File / Sentetik Deri' },
  { id: 'ss-020', slug: 'new-balance-9060', brand: 'New Balance', name: '9060', gender: 'Unisex', category: 'Sneaker', price: 7999, originalPrice: 8499, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Gri', hex: '#a9aaa8' }, { name: 'Krem', hex: '#e7dfd2' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [localImg('new-balance-9060-cocuk-siyah.jpg', 'New Balance 9060')], description: 'Klasik 99X serisinin detaylarını çağdaş bir silüetle buluşturan 9060, güçlü bir günlük stil sunar.', material: 'Süet / Nefes Alan File' },
  { id: 'ss-021', slug: 'puma-speedcat-og', brand: 'Puma', name: 'Speedcat OG', gender: 'Kadın', category: 'Sneaker', price: 4499, originalPrice: 4999, isNew: true, isFeatured: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kırmızı', hex: '#a82932' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1608231387042-66d1773070a5', 'Puma Speedcat OG')], description: 'Yarış pistlerinden ilham alan ince profilli Speedcat OG, ikonik Puma çizgisini sokak stiline taşır.', material: 'Süet / Kauçuk' },
  { id: 'ss-022', slug: 'lacoste-l003-neo', brand: 'Lacoste', name: 'L003 Neo', gender: 'Erkek', category: 'Sneaker', price: 5799, originalPrice: 6299, isNew: true, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Yeşil', hex: '#42634c' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1600185365926-3a2ce3cdb9eb', 'Lacoste L003 Neo')], description: 'Sportif çizgileri ve modern tabanıyla L003 Neo, şehir içi kullanım için tasarlanmıştır.', material: 'Tekstil / Süet' },
  { id: 'ss-023', slug: 'adidas-originals-samba-og', brand: 'adidas', name: 'Originals Samba OG Unisex', gender: 'Unisex', category: 'Sneaker', price: 4499, originalPrice: 4999, isNew: false, colors: [{ name: 'Beyaz/Siyah', hex: '#efeee9' }, { name: 'Kahverengi', hex: '#77513a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [uImg('photo-1518002171953-a080ee817e1f', 'adidas Originals Samba OG')], description: 'Spor mirasını şehir stiline taşıyan Originals Samba OG, ikonik T burun ve kauçuk taban detaylarına sahiptir.', material: 'Deri / Süet' },
  { id: 'ss-024', slug: 'nike-windrunner-jacket', brand: 'Nike', name: 'Windrunner Ceket', gender: 'Erkek', category: 'Mont', price: 4999, originalPrice: 5499, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1591047139829-d91aecb6caea', 'Nike Windrunner Ceket')], description: 'Hafif dokuma kumaşı ve ikonik chevron çizgisiyle Windrunner, değişken hava koşullarında kullanıma uygundur.', material: '%100 Polyester' },
  { id: 'ss-025', slug: 'adidas-originals-trefoil-sweatshirt', brand: 'adidas', name: 'Originals Trefoil Sweatshirt', gender: 'Kadın', category: 'Sweatshirt', price: 2799, originalPrice: 3199, isNew: true, colors: [{ name: 'Gri', hex: '#b8b8b8' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['XS', 'S', 'M', 'L', 'XL']), images: [localImg('category-sweatshirt.jpg', 'adidas Originals Trefoil Sweatshirt')], description: 'Yumuşak pamuk karışımlı kumaşı ve Trefoil logosuyla günlük kombinlere rahatlık katar.', material: '%100 Pamuk French Terry' },
  { id: 'ss-026', slug: 'nike-club-fleece-jogger', brand: 'Nike', name: 'Club Fleece Eşofman Altı', gender: 'Erkek', category: 'Eşofman Altı', price: 2499, originalPrice: 2799, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange(['S', 'M', 'L', 'XL', 'XXL']), images: [localImg('category-jogger.jpg', 'Nike Club Fleece Eşofman Altı')], description: 'Rahat kesimi ve yumuşak fleece kumaşıyla günlük kullanım ve dinlenme anları için tasarlanmıştır.', material: '%80 Pamuk, %20 Polyester' },
  { id: 'ss-027', slug: 'vans-core-beanie', brand: 'Vans', name: 'Core Beanie Bere', gender: 'Unisex', category: 'Bere', price: 999, originalPrice: 1199, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kırmızı', hex: '#a82932' }], sizes: sizeRange(['Tek Beden']), images: [uImg('photo-1521369909029-2afed882baee', 'Vans Core Beanie Bere')], description: 'Örme dokusu ve minimal logo detayıyla soğuk günlerde stilini tamamlar.', material: '%100 Akrilik' },
  { id: 'ss-028', slug: 'converse-chuck-70-high-top', brand: 'Converse', name: 'Chuck 70 Vintage High Top', gender: 'Unisex', category: 'Sneaker', price: 3799, originalPrice: 4199, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Krem', hex: '#e8dfcb' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [localImg('converse-eva-lift-high-siyah.jpg', 'Converse Chuck 70 Vintage')], description: 'Kanvas saya, güçlendirilmiş dikişleri ve vintage görünümlü tabanıyla Chuck 70 klasik Converse stilini yansıtır.', material: 'Kanvas' },
  { id: 'ss-030', slug: 'adidas-originals-windbreaker', brand: 'adidas', name: 'Adicolor Classics Windbreaker', gender: 'Kadın', category: 'Mont', price: 3999, originalPrice: 4499, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Mavi', hex: '#315b9d' }], sizes: sizeRange(['XS', 'S', 'M', 'L']), images: [uImg('photo-1539533018447-63fcce2678e3', 'adidas Adicolor Windbreaker')], description: 'Hafif dokuma kumaşı ve ikonik üç bant detayıyla mevsim geçişlerinde kullanıma uygundur.', material: 'Geri Dönüştürülmüş Naylon' },
  { id: 'ss-031', slug: 'nike-club-fleece-crew', brand: 'Nike', name: 'Club Fleece Crew Sweatshirt', gender: 'Erkek', category: 'Sweatshirt', price: 2499, originalPrice: 2799, isNew: false, colors: [{ name: 'Gri', hex: '#a9aaa8' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1556821840-3a63f95609a7', 'Nike Club Fleece Crew')], description: 'Yumuşak fleece kumaşı ve sade tasarımıyla günlük kullanımda sıcaklık ve rahatlık sağlar.', material: '%80 Pamuk, %20 Polyester' },
  { id: 'ss-032', slug: 'adidas-originals-jogger-pants', brand: 'adidas', name: 'Essentials 3-Stripes Jogger', gender: 'Kadın', category: 'Eşofman Altı', price: 2299, originalPrice: 2599, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange(['XS', 'S', 'M', 'L', 'XL']), images: [localImg('category-jogger.jpg', 'adidas Essentials Jogger')], description: 'Rahat kesimi, yumuşak kumaşı ve üç bant detayıyla hareketli günlere eşlik eder.', material: 'Pamuk Karışımlı Fleece' },

  // --- 64 yeni zengin katalog ürünü (toplam 108 ürün) ---
  // NIKE (10)
  { id: 'ss-041', brand: 'Nike', name: 'Air Max 90 Essential', gender: 'Erkek', category: 'Sneaker', price: 5499, originalPrice: 6299, isNew: false, isBestseller: true, colors: [{ name: 'Beyaz/Gri', hex: '#e5e7eb' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1552346154-21d32810aba3')], description: 'Görünür Max Air yastıklama birimi ve waffle dış tabanıyla zamansız koşu mirası.', material: 'File / Deri' },
  { id: 'ss-042', brand: 'Nike', name: 'Air Max 270', gender: 'Kadın', category: 'Sneaker', price: 5699, originalPrice: 6499, isNew: true, colors: [{ name: 'Pembe', hex: '#e8a4b2' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1542291026-7eec264c27ff')], description: 'Yüksek topuklu Air birimi ve esnek iç çorap yapısıyla gün boyu hafif yastıklama.', material: 'Dokuma File' },
  { id: 'ss-043', brand: 'Nike', name: 'Blazer Mid 77 Vintage', gender: 'Unisex', category: 'Sneaker', price: 4299, originalPrice: 4899, isNew: false, colors: [{ name: 'Beyaz/Siyah', hex: '#f5f5f5' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1551107696-a4b0c5a0d9a2')], description: '70’lerin basketbol stilini açık köpüklü dil detayı ve retro orta tabanla yansıtır.', material: 'Deri / Süet' },
  { id: 'ss-044', brand: 'Nike', name: 'Cortez Textile', gender: 'Kadın', category: 'Sneaker', price: 3799, originalPrice: 4199, isNew: true, colors: [{ name: 'Kırmızı/Beyaz', hex: '#c83d42' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1600269452121-4f2416e55c28')], description: 'Daha geniş burun bölgesi ve testere dişli tabanıyla güncellenen klasik Cortez silüeti.', material: 'Naylon / Süet' },
  { id: 'ss-045', brand: 'Nike', name: 'Pegasus 41 Koşu Ayakkabısı', gender: 'Erkek', category: 'Koşu Ayakkabısı', price: 5899, originalPrice: 6499, isNew: true, isFeatured: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Mavi', hex: '#315b9d' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1542291026-7eec264c27ff')], description: 'ReactX köpük ve çift Air Zoom birimiyle tepkili enerji geri dönüşümü sağlayan yol koşu ayakkabısı.', material: 'Özel File Saya' },
  { id: 'ss-046', brand: 'Nike', name: 'Vomero 5', gender: 'Kadın', category: 'Koşu Ayakkabısı', price: 6299, originalPrice: 6999, isNew: true, isBestseller: true, colors: [{ name: 'Krem', hex: '#e7dfd2' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1600269452121-4f2416e55c28')], description: 'Katmanlı tekno-retro tasarımı ve Zoom Air yastıklamasıyla yüksek konfor.', material: 'File / Sentetik Deri' },
  { id: 'ss-047', brand: 'Nike', name: 'Tech Fleece Fermuarlı Hoodie', gender: 'Erkek', category: 'Sweatshirt', price: 4699, originalPrice: 5299, isNew: true, colors: [{ name: 'Gri', hex: '#a9aaa8' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1556821840-3a63f95609a7')], description: 'Hafif yapısıyla ağırlık yapmadan yüksek ısı yalıtımı sunan ikonik Tech Fleece üst.', material: 'Pamuk / Polyester Fleece' },
  { id: 'ss-048', brand: 'Nike', name: 'Heritage Eugene Sırt Çantası', gender: 'Unisex', category: 'Çanta', price: 1899, originalPrice: 2299, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Haki', hex: '#73735a' }], sizes: sizeRange(['Tek Beden']), images: [localImg('category-canta.jpg')], description: '15 inç dizüstü bilgisayar bölmeli ve su tutmayan kaplamalı günlük sırt çantası.', material: '%100 Polyester' },
  { id: 'ss-049', brand: 'Nike', name: 'Victori One Slide Terlik', gender: 'Erkek', category: 'Terlik', price: 1399, originalPrice: 1599, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1603487742131-4160ec999306')], description: 'Yumuşak köpük tabanı ve kıvrımlı üst bandıyla hafif günlük terlik.', material: 'EVA Köpük' },
  { id: 'ss-050', brand: 'Nike', name: 'Club Dri-FIT Şapka', gender: 'Unisex', category: 'Aksesuar', price: 649, originalPrice: 749, isNew: false, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['S', 'M', 'L']), images: [uImg('photo-1588850561407-ed78c282e89b')], description: 'Dri-FIT teknolojili, ayarlanabilir arka bantlı günlük spor şapka.', material: 'Pamuk / Polyester' },

  // ADIDAS (9)
  { id: 'ss-051', brand: 'adidas', name: 'Campus 00s', gender: 'Unisex', category: 'Sneaker', price: 4799, originalPrice: 5299, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Siyah/Beyaz', hex: '#171717' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1608231387042-66d1773070a5')], description: '2000’ler kaykay estetiğini kalın bağcıklar ve dolgulu dil yapısıyla yorumlayan Campus 00s.', material: 'Süet / Kauçuk' },
  { id: 'ss-052', brand: 'adidas', name: 'Handball Spezial', gender: 'Kadın', category: 'Sneaker', price: 4699, originalPrice: 4999, isNew: true, colors: [{ name: 'Açık Mavi', hex: '#7ba7d7' }, { name: 'Kahverengi', hex: '#77513a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1518002171953-a080ee817e1f')], description: '1979’da hentbol sahaları için doğan, bugün sokak stilinin gözdesi süet sneaker.', material: 'Yumuşak Süet' },
  { id: 'ss-053', brand: 'adidas', name: 'Stan Smith Lux', gender: 'Unisex', category: 'Sneaker', price: 4899, originalPrice: 5499, isNew: false, colors: [{ name: 'Beyaz/Yeşil', hex: '#f8f8f6' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1549298916-b41d501d3772')], description: 'Premium deri üst yüzeyi ve minimalist delikli 3 bant detayıyla zamansız tenis ikonu.', material: 'Premium Deri' },
  { id: 'ss-054', brand: 'adidas', name: 'Ultraboost Light Koşu', gender: 'Erkek', category: 'Koşu Ayakkabısı', price: 6799, originalPrice: 7499, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1542291026-7eec264c27ff')], description: 'Light BOOST orta tabanı ve Primeknit üst yüzeyiyle her adımda yüksek enerji geri dönüşümü.', material: 'Primeknit / Continental Kauçuk' },
  { id: 'ss-055', brand: 'adidas', name: 'Supernova Rise', gender: 'Kadın', category: 'Koşu Ayakkabısı', price: 4999, originalPrice: 5699, isNew: false, colors: [{ name: 'Lila', hex: '#b69ec9' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1597045566677-8cf032ed6634')], description: 'Dreamstrike+ köpük desteğiyle günlük koşularda dengeli ve yumuşak adım geçişi.', material: 'Sandwich File' },
  { id: 'ss-056', brand: 'adidas', name: 'Adilette 22 Terlik', gender: 'Unisex', category: 'Terlik', price: 2199, originalPrice: 2599, isNew: false, colors: [{ name: 'Krem', hex: '#e7dfd2' }, { name: 'Haki', hex: '#73735a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1603487742131-4160ec999306')], description: 'Üç boyutlu topografik hatlardan ilham alan fütüristik tek parça EVA terlik.', material: 'Biyo-bazlı EVA' },
  { id: 'ss-057', brand: 'adidas', name: 'Adicolor Firebird Eşofman Altı', gender: 'Erkek', category: 'Eşofman Altı', price: 2899, originalPrice: 3299, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [localImg('category-jogger.jpg')], description: 'Parlak triko kumaşı, fermuarlı cepleri ve ikonik üç bant detayıyla klasik spor stil.', material: 'Geri Dönüştürülmüş Triko' },
  { id: 'ss-058', brand: 'adidas', name: 'Adicolor Classic Sırt Çantası', gender: 'Unisex', category: 'Çanta', price: 1599, originalPrice: 1899, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Mavi', hex: '#315b9d' }], sizes: sizeRange(['Tek Beden']), images: [localImg('category-canta.jpg')], description: 'Geniş ana bölme ve ön Trefoil logolu fermuarlı cep sunan dayanıklı günlük çanta.', material: '%100 Geri Dönüştürülmüş Polyester' },
  { id: 'ss-059', brand: 'adidas', name: 'Trefoil Fisherman Bere', gender: 'Unisex', category: 'Bere', price: 899, originalPrice: 1099, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Krem', hex: '#e7dfd2' }], sizes: sizeRange(['Tek Beden']), images: [uImg('photo-1521369909029-2afed882baee')], description: 'Kıvrık kenarlı ve işlemeli Trefoil logolu yumuşak kışlık bere.', material: '%100 Akrilik' },

  // NEW BALANCE (8)
  { id: 'ss-060', brand: 'New Balance', name: '550 Vintage Basketbol', gender: 'Unisex', category: 'Sneaker', price: 5199, originalPrice: 5799, isNew: false, isBestseller: true, colors: [{ name: 'Beyaz/Yeşil', hex: '#42634c' }, { name: 'Beyaz/Gri', hex: '#d8dce0' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1597045566677-8cf032ed6634')], description: '1989 basketbol silüetini alçak bilekli deri üst yüzeyle geri getiren 550.', material: 'Deri / Sentetik' },
  { id: 'ss-061', brand: 'New Balance', name: '574 Core', gender: 'Unisex', category: 'Sneaker', price: 4199, originalPrice: 4699, isNew: false, colors: [{ name: 'Gri', hex: '#a9aaa8' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1539185441755-769473a23570')], description: 'ENCAP orta taban desteği ve hibrit yol/arazi yapısıyla New Balance’ın en tanınan klasiği.', material: 'Süet / File' },
  { id: 'ss-062', brand: 'New Balance', name: '1906R', gender: 'Erkek', category: 'Sneaker', price: 6999, originalPrice: 7499, isNew: true, isFeatured: true, colors: [{ name: 'Gümüş/Siyah', hex: '#c0c5ce' }, { name: 'Krem', hex: '#e7dfd2' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1539185441755-769473a23570')], description: 'N-ergy şok emici dış taban ve açık file panellerle yüksek teknik estetik.', material: 'File / Sentetik' },
  { id: 'ss-063', brand: 'New Balance', name: '2002R Protection Pack', gender: 'Unisex', category: 'Sneaker', price: 7299, originalPrice: 7999, isNew: true, colors: [{ name: 'Gri', hex: '#8f9396' }, { name: 'Krem', hex: '#dfd7c8' }], sizes: sizeRange([37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1539185441755-769473a23570')], description: 'Ham kesim süet katmanları ve ABZORB SBS topuk yastıklamasıyla koleksiyonluk tasarım.', material: 'Ham Süet / File' },
  { id: 'ss-064', brand: 'New Balance', name: 'Fresh Foam X 1080v13', gender: 'Kadın', category: 'Koşu Ayakkabısı', price: 6599, originalPrice: 7299, isNew: true, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1597045566677-8cf032ed6634')], description: 'Ultra yumuşak Fresh Foam X orta tabanıyla uzun mesafe koşularında üst düzey yastıklama.', material: 'Özel Örgü File' },
  { id: 'ss-065', brand: 'New Balance', name: 'Athletics Heavyweight Hoodie', gender: 'Erkek', category: 'Sweatshirt', price: 3299, originalPrice: 3799, isNew: false, colors: [{ name: 'Yeşil', hex: '#42634c' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1556821840-3a63f95609a7')], description: 'Kalın gramajlı pamuklu French Terry kumaşı ve sade göğüs nakışıyla sıcak tutar.', material: '%100 Pamuk' },
  { id: 'ss-066', brand: 'New Balance', name: 'Athletics Relaxed Jogger', gender: 'Kadın', category: 'Eşofman Altı', price: 2799, originalPrice: 3199, isNew: false, colors: [{ name: 'Krem', hex: '#e7dfd2' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['XS', 'S', 'M', 'L']), images: [localImg('category-jogger.jpg')], description: 'Yüksek belli, elastik paçalı ve yumuşak iç yüzeyli günlük eşofman altı.', material: '%80 Pamuk, %20 Polyester' },
  { id: 'ss-067', brand: 'New Balance', name: 'All Terrain Dolgulu Mont', gender: 'Erkek', category: 'Mont', price: 5999, originalPrice: 6799, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Haki', hex: '#5f634f' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1591047139829-d91aecb6caea')], description: 'Rüzgâr kesen dış katmanı ve sentetik yalıtımıyla kış günlerine hazır dış giyim.', material: 'Su İtici Naylon' },

  // VANS (7)
  { id: 'ss-068', brand: 'Vans', name: 'Knu Skool', gender: 'Unisex', category: 'Sneaker', price: 3899, originalPrice: 4299, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Siyah/Beyaz', hex: '#171717' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1525966222134-fcfa99b8ae77')], description: '90’lar esintili şişkin dil, 3D kalıplı yan şerit ve kalın bağcıklarla modernize edilmiş ikonik model.', material: 'Süet Saya' },
  { id: 'ss-069', brand: 'Vans', name: 'Authentic Classic', gender: 'Unisex', category: 'Sneaker', price: 2799, originalPrice: 3199, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kırmızı', hex: '#c83d42' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [uImg('photo-1525966222134-fcfa99b8ae77')], description: 'Metal bağcık delikleri ve imzası hâline gelmiş kauçuk waffle tabanıyla orijinal Vans modeli.', material: 'Kanvas' },
  { id: 'ss-070', brand: 'Vans', name: 'Classic Slip-On Checkerboard', gender: 'Kadın', category: 'Sneaker', price: 2999, originalPrice: 3399, isNew: false, colors: [{ name: 'Dama', hex: '#272727' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('vans-old-skool-v-cocuk-siyah.jpg')], description: 'Bağcıksız pratik yapısı ve ikonik dama deseniyle zahmetsiz sokak stili.', material: 'Kanvas' },
  { id: 'ss-071', brand: 'Vans', name: 'MTE Sk8-Hi Waterproof Bot', gender: 'Erkek', category: 'Bot', price: 4899, originalPrice: 5499, isNew: true, colors: [{ name: 'Kahverengi', hex: '#77513a' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [localImg('category-bot.jpg')], description: 'HydroGuard su geçirmez membran ve Primaloft yalıtımla kış şartlarına özel Sk8-Hi.', material: 'Su İtici Süet / Kauçuk' },
  { id: 'ss-072', brand: 'Vans', name: 'Old Skool Drop V Sırt Çantası', gender: 'Unisex', category: 'Çanta', price: 1699, originalPrice: 1999, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Dama', hex: '#2b2b2b' }], sizes: sizeRange(['Tek Beden']), images: [localImg('category-canta.jpg')], description: 'Klasik kaykay logosu, yan matara cebi ve dolgulu omuz askılarıyla günlük sırt çantası.', material: '%100 Polyester' },
  { id: 'ss-073', brand: 'Vans', name: 'Classic Logo Tişört', gender: 'Erkek', category: 'Giyim', price: 1299, originalPrice: 1499, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1521572163474-6864f9cf17ab')], description: 'Göğüs kısmında klasik Vans baskısı bulunan yumuşak pamuklu günlük tişört.', material: '%100 Pamuk' },
  { id: 'ss-074', brand: 'Vans', name: 'La Costa Slide-On Terlik', gender: 'Erkek', category: 'Terlik', price: 1499, originalPrice: 1799, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44]), images: [uImg('photo-1603487742131-4160ec999306')], description: 'UltraCush Lite waffle tabanıyla hafif ve esnek günlük terlik.', material: 'Sentetik Nubuk / EVA' },

  // CONVERSE (7)
  { id: 'ss-075', brand: 'Converse', name: 'Run Star Hike Platform', gender: 'Kadın', category: 'Sneaker', price: 4499, originalPrice: 4999, isNew: false, isBestseller: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1495555961986-6d4c1ecb7be3')], description: 'Kalıplı platform ve iki renkli tırtıklı dış tabanıyla klasik Chuck Taylor’a cesur yorum.', material: 'Organik Kanvas' },
  { id: 'ss-076', brand: 'Converse', name: 'Chuck Taylor All Star Lift Platform', gender: 'Kadın', category: 'Sneaker', price: 3699, originalPrice: 4199, isNew: false, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('converse-eva-lift-high-siyah.jpg')], description: 'Çift katlı yükseltilmiş taban ve EVA yastıklamayla günlük kombinlere yükseklik katar.', material: 'Kanvas' },
  { id: 'ss-077', brand: 'Converse', name: 'Chuck 70 Low Ox', gender: 'Unisex', category: 'Sneaker', price: 3599, originalPrice: 3999, isNew: false, colors: [{ name: 'Krem', hex: '#e8dfcb' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41, 42, 43]), images: [uImg('photo-1495555961986-6d4c1ecb7be3')], description: 'Parlak krem yan şeritler ve OrthoLite iç taban konforuyla alçak bilekli Chuck 70.', material: '12 oz Kanvas' },
  { id: 'ss-078', brand: 'Converse', name: 'Chuck Taylor All Star Lugged 2.0 Bot', gender: 'Kadın', category: 'Bot', price: 4599, originalPrice: 5199, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kahverengi', hex: '#80573c' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('category-bot.jpg')], description: 'Su geçirmez deri saya, sıcak polar astar ve dişli kauçuk tabanıyla kışlık bot.', material: 'Su Geçirmez Deri' },
  { id: 'ss-079', brand: 'Converse', name: 'One Star Pro Süet', gender: 'Erkek', category: 'Sneaker', price: 3899, originalPrice: 4399, isNew: true, colors: [{ name: 'Lacivert', hex: '#202e4a' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1514989940723-e8e51635b782')], description: 'CX köpük darbe emilimi ve kauçuk destekli süet sayasıyla kaykay odaklı dayanıklılık.', material: 'Kauçuk Destekli Süet' },
  { id: 'ss-080', brand: 'Converse', name: 'Go 2 Sırt Çantası', gender: 'Unisex', category: 'Çanta', price: 1549, originalPrice: 1849, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kırmızı', hex: '#c83d42' }], sizes: sizeRange(['Tek Beden']), images: [localImg('category-canta.jpg')], description: 'Arka dizüstü bilgisayar kılıfı ve ön düzenleyici cepleriyle hafif sırt çantası.', material: '600D Polyester' },
  { id: 'ss-081', brand: 'Converse', name: 'Star Chevron Crew Sweatshirt', gender: 'Kadın', category: 'Sweatshirt', price: 2299, originalPrice: 2699, isNew: false, colors: [{ name: 'Krem', hex: '#e7dfd2' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['XS', 'S', 'M', 'L']), images: [localImg('category-sweatshirt.jpg')], description: 'Rahat omuz kesimi ve göğüste işlemeli Star Chevron logosuyla günlük sweatshirt.', material: 'Pamuk Fleece' },

  // PUMA (6)
  { id: 'ss-082', brand: 'Puma', name: 'RS-X Efekt PRM', gender: 'Erkek', category: 'Sneaker', price: 4599, originalPrice: 5299, isNew: false, colors: [{ name: 'Gri/Siyah', hex: '#8f9396' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1556906781-9a412961c28c')], description: 'Fütüristik PU orta taban ve süet katmanlarla hacimli sokak stili sneaker.', material: 'File / Süet / Nubuk' },
  { id: 'ss-083', brand: 'Puma', name: 'Cali Dream Leather', gender: 'Kadın', category: 'Sneaker', price: 3799, originalPrice: 4299, isNew: false, colors: [{ name: 'Beyaz/Krem', hex: '#f5f2eb' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1549298916-b41d501d3772')], description: 'Kalın katmanlı tabanı ve yumuşak deri üst yüzeyiyle Kaliforniya esintili modern sneaker.', material: 'Deri' },
  { id: 'ss-084', brand: 'Puma', name: 'Velocity Nitro 3 Koşu', gender: 'Erkek', category: 'Koşu Ayakkabısı', price: 4899, originalPrice: 5499, isNew: true, colors: [{ name: 'Turuncu', hex: '#d66c3f' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1542291026-7eec264c27ff')], description: 'NITROFOAM yastıklama ve PUMAGRIP kauçuk tutuşuyla her zeminde dengeli koşu deneyimi.', material: 'Özel File / PUMAGRIP' },
  { id: 'ss-085', brand: 'Puma', name: 'Mayze Classic Platform', gender: 'Kadın', category: 'Sneaker', price: 3899, originalPrice: 4499, isNew: false, colors: [{ name: 'Beyaz/Siyah', hex: '#f5f5f5' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1608231387042-66d1773070a5')], description: 'Güçlü platform tabanı ve kontrast topuk şeridiyle şehir stiline iddialı dokunuş.', material: 'Deri / Süet' },
  { id: 'ss-086', brand: 'Puma', name: 'Classics Relaxed Hoodie', gender: 'Erkek', category: 'Sweatshirt', price: 2499, originalPrice: 2899, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Yeşil', hex: '#42634c' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1556821840-3a63f95609a7')], description: 'Kanguru cepli, rahat kalıplı ve sade Puma Archive No.1 logolu hoodie.', material: 'Pamuk / Polyester' },
  { id: 'ss-087', brand: 'Puma', name: 'Phase Backpack Sırt Çantası', gender: 'Unisex', category: 'Çanta', price: 1199, originalPrice: 1499, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Pembe', hex: '#e8a4b2' }], sizes: sizeRange(['Tek Beden']), images: [localImg('category-canta.jpg')], description: 'Hafif günlük kullanım ve okul için ideal, yan file cepli pratik sırt çantası.', material: '%100 Polyester' },

  // LACOSTE (5)
  { id: 'ss-088', brand: 'Lacoste', name: 'Powercourt 2.0 Deri', gender: 'Kadın', category: 'Sneaker', price: 4899, originalPrice: 5499, isNew: false, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Beyaz/Pembe', hex: '#f2dfe3' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1549298916-b41d501d3772')], description: 'Kort mirasından esinlenen ince silüeti ve yeşil timsah nakışıyla sade şıklık.', material: 'Deri' },
  { id: 'ss-089', brand: 'Lacoste', name: 'T-Clip Winter Mid Bot', gender: 'Erkek', category: 'Bot', price: 5999, originalPrice: 6799, isNew: true, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kahverengi', hex: '#77513a' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [localImg('category-bot.jpg')], description: 'Yüksek bilekli su itici deri yapısı ve sıcak astarıyla kışlık Lacoste sneaker bot.', material: 'Su İtici Deri / Süet' },
  { id: 'ss-090', brand: 'Lacoste', name: 'L-Spin Deluxe', gender: 'Unisex', category: 'Sneaker', price: 5499, originalPrice: 6199, isNew: true, colors: [{ name: 'Krem/Yeşil', hex: '#e7dfd2' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1600185365926-3a2ce3cdb9eb')], description: 'Vintage koşu estetiğini modern EVA orta tabanla birleştiren hafta sonu sneakerı.', material: 'Naylon / Süet' },
  { id: 'ss-091', brand: 'Lacoste', name: 'Classic Fit Petit Pique Polo', gender: 'Erkek', category: 'Giyim', price: 3799, originalPrice: 4199, isNew: false, colors: [{ name: 'Lacivert', hex: '#202e4a' }, { name: 'Beyaz', hex: '#f8f8f6' }], sizes: sizeRange(['S', 'M', 'L', 'XL']), images: [uImg('photo-1521572163474-6864f9cf17ab')], description: 'Nefes alan petit pique pamuk dokusuyla Lacoste’un ikonik polo tişörtü.', material: '%100 Pamuk' },
  { id: 'ss-092', brand: 'Lacoste', name: 'Ribbed Wool Blend Bere', gender: 'Unisex', category: 'Bere', price: 1699, originalPrice: 1999, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Lacivert', hex: '#202e4a' }], sizes: sizeRange(['Tek Beden']), images: [uImg('photo-1521369909029-2afed882baee')], description: 'Yün karışımlı fitilli örme dokusu ve ikonik timsah yamasıyla kış aksesuarı.', material: 'Yün / Pamuk Karışımı' },

  // UGG (5)
  { id: 'ss-093', brand: 'UGG', name: 'Classic Ultra Mini Bot', gender: 'Kadın', category: 'Bot', price: 9499, originalPrice: 9999, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Kestane', hex: '#9b6b43' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('ugg-classic-bot-krem.jpg')], description: 'Alçak bilekli asimetrik üst kesimi ve hafif Treadlite tabanıyla en sevilen UGG botu.', material: 'Çift Yüzlü Koyun Derisi' },
  { id: 'ss-094', brand: 'UGG', name: 'Tazz Platform Kadın Terlik', gender: 'Kadın', category: 'Terlik', price: 8999, originalPrice: 9499, isNew: true, isFeatured: true, colors: [{ name: 'Krem', hex: '#d7c6a9' }, { name: 'Kahverengi', hex: '#80573c' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('ugg-tazz-krem.jpg')], description: 'Yükseltilmiş platform tabanı ve UGGbraid işlemeli bilek kenarıyla modern Tazz yorumu.', material: 'Süet / UGGplush' },
  { id: 'ss-095', brand: 'UGG', name: 'Tasman Kadın Süet Terlik', gender: 'Kadın', category: 'Terlik', price: 7999, originalPrice: 8499, isNew: false, isBestseller: true, colors: [{ name: 'Kahverengi', hex: '#8a5c3c' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('ugg-tasman-kahverengi.jpg')], description: 'İç ve dış mekânda kullanılabilen dayanıklı hafif tabanlı ikonik Tasman terlik.', material: 'Süet / Yün Astar' },
  { id: 'ss-096', brand: 'UGG', name: 'Neumel Chukka Erkek Bot', gender: 'Erkek', category: 'Bot', price: 8799, originalPrice: 9599, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Kestane', hex: '#8a5c3c' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [localImg('ugg-tasman-siyah.jpg')], description: 'Bağcıklı chukka formu ve sıcak yün astarıyla günlük kış stiline yüksek konfor.', material: 'Süet / UGGplush' },
  { id: 'ss-097', brand: 'UGG', name: 'Adirondack III Su Geçirmez Bot', gender: 'Kadın', category: 'Bot', price: 11499, originalPrice: 12499, isNew: true, colors: [{ name: 'Kahverengi', hex: '#77513a' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('ugg-lifestyle.jpg')], description: 'Aşırı soğuk hava koşulları için su geçirmez deri ve yüksek tutuşlu Vibram dış taban.', material: 'Su Geçirmez Deri / Vibram' },

  // SALOMON (4)
  { id: 'ss-098', brand: 'Salomon', name: 'XT-6 Sportstyle', gender: 'Unisex', category: 'Sneaker', price: 8999, originalPrice: 9499, isNew: true, isFeatured: true, isBestseller: true, colors: [{ name: 'Siyah/Gümüş', hex: '#1f1f1f' }, { name: 'Krem', hex: '#e7dfd2' }], sizes: sizeRange([37, 38, 39, 40, 41, 42, 43, 44]), images: [uImg('photo-1539185441755-769473a23570')], description: 'Quicklace hızlı bağcık sistemi ve Agile Chassis iskeletiyle arazi performansını şehre taşır.', material: 'TPU Film / File' },
  { id: 'ss-099', brand: 'Salomon', name: 'ACS Pro', gender: 'Erkek', category: 'Sneaker', price: 9299, originalPrice: 9999, isNew: true, colors: [{ name: 'Gri/Metalik', hex: '#a9aaa8' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1539185441755-769473a23570')], description: 'Arşiv trail tasarımını yüksek hava akışı sağlayan kafes yapısıyla modernize eden teknik sneaker.', material: 'Kurim Kafes / File' },
  { id: 'ss-100', brand: 'Salomon', name: 'Speedcross 6 Arazi Koşu', gender: 'Erkek', category: 'Koşu Ayakkabısı', price: 6999, originalPrice: 7699, isNew: false, colors: [{ name: 'Siyah', hex: '#171717' }, { name: 'Haki', hex: '#5f634f' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1539185441755-769473a23570')], description: 'Derin Mud Contagrip diş yapısı ve SensiFit sarımıyla zorlu parkurlarda maksimum tutuş.', material: 'Ripstop Kumaş' },
  { id: 'ss-101', brand: 'Salomon', name: 'X Ultra 4 Mid Gore-Tex Bot', gender: 'Kadın', category: 'Bot', price: 7899, originalPrice: 8699, isNew: true, colors: [{ name: 'Haki', hex: '#5f634f' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [localImg('category-bot.jpg')], description: 'GORE-TEX su geçirmez membran ve bilek desteğiyle doğa yürüyüşleri ve kış şartları için ideal.', material: 'GORE-TEX / Sentetik' },

  // SKECHERS & SUPERKIDS EKSTRA (7)
  { id: 'ss-102', brand: 'Skechers', name: 'Uno Stand on Air', gender: 'Kadın', category: 'Sneaker', price: 3799, originalPrice: 4299, isNew: false, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1600269452121-4f2416e55c28')], description: 'Air-Cooled Memory Foam iç taban ve görünür Skech-Air orta tabanla gün boyu yastıklama.', material: 'Delikli Sentetik Deri' },
  { id: 'ss-103', brand: 'Skechers', name: 'D-Lites Biggest Fan', gender: 'Kadın', category: 'Sneaker', price: 3999, originalPrice: 4499, isNew: false, colors: [{ name: 'Siyah/Beyaz', hex: '#171717' }], sizes: sizeRange([36, 37, 38, 39, 40, 41]), images: [uImg('photo-1597045566677-8cf032ed6634')], description: 'İkonik kalın tabanlı spor silüeti ve darbe emici hafif orta tabanıyla yüksek konfor.', material: 'Deri / File' },
  { id: 'ss-104', brand: 'Skechers', name: 'Arch Fit 2.0 Yürüyüş', gender: 'Erkek', category: 'Koşu Ayakkabısı', price: 4299, originalPrice: 4799, isNew: true, colors: [{ name: 'Lacivert', hex: '#202e4a' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange([40, 41, 42, 43, 44, 45]), images: [uImg('photo-1600185365926-3a2ce3cdb9eb')], description: 'Podiatrist onaylı ayak kemeri desteği sunan çıkarılabilir Arch Fit iç taban teknolojisi.', material: 'Özel Örgü File' },
  { id: 'ss-105', brand: 'Nike', name: 'Court Legacy Çocuk Sneaker', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Sneaker', price: 2499, originalPrice: 2799, isNew: true, colors: [{ name: 'Beyaz', hex: '#f8f8f6' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange([28, 29, 30, 31, 32, 33, 34, 35]), images: [uImg('photo-1600269452121-4f2416e55c28')], description: 'Kolay giyilen cırt cırtlı bantları ve dayanıklı tabanıyla çocukların günlük hareketine eşlik eder.', material: 'Deri / Kanvas' },
  { id: 'ss-106', brand: 'adidas', name: 'Essentials Çocuk Kapüşonlu Sweatshirt', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Sweatshirt', price: 1799, originalPrice: 2099, isNew: true, colors: [{ name: 'Mavi', hex: '#315b9d' }, { name: 'Gri', hex: '#a9aaa8' }], sizes: sizeRange(['128', '140', '152', '164']), images: [localImg('category-sweatshirt.jpg')], description: 'Yumuşak pamuk karışımlı hoodie, serin günlerde çocuklara rahat bir katman sunar.', material: 'Pamuk / Polyester Fleece' },
  { id: 'ss-107', brand: 'Nike', name: 'Club Çocuk Hafif Puffer Mont', gender: 'Çocuk', subGender: 'Kız Çocuk', category: 'Mont', price: 3299, originalPrice: 3799, isNew: true, colors: [{ name: 'Pembe', hex: '#d898a3' }, { name: 'Siyah', hex: '#171717' }], sizes: sizeRange(['128', '140', '152', '164']), images: [localImg('category-mont.jpg')], description: 'Hafif dolgulu yapısı ve su tutmayan kumaşıyla kış okula gidişler için ideal mont.', material: '%100 Polyester' },
  { id: 'ss-108', brand: 'Igor', name: 'Splash Çocuk Yağmur Botu', gender: 'Çocuk', subGender: 'Erkek Çocuk', category: 'Bot', price: 1849, originalPrice: 2199, isNew: false, colors: [{ name: 'Lacivert', hex: '#202e4a' }, { name: 'Sarı', hex: '#e2b93b' }], sizes: sizeRange([24, 25, 26, 27, 28, 29, 30]), images: [localImg('category-bot.jpg')], description: 'Esnek su geçirmez dış yüzey ve kaymaz tabanıyla yağmurlu günlerin neşesi.', material: 'Su Geçirmez PVC' },
]

const products = rawProducts.map((p, index) => {
  const discountRate =
    p.originalPrice > p.price
      ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
      : 0
  const productSlug = p.slug || slugify(`${p.brand}-${p.name}`)
  const brandSlug = slugify(p.brand)
  const categorySlug = slugify(p.category)
  const rating = Number((4.2 + ((index * 7) % 8) * 0.1).toFixed(1))
  const reviewCount = 12 + ((index * 19) % 145)
  const tags = Array.from(
    new Set([
      brandSlug,
      categorySlug,
      slugify(p.gender),
      ...(p.subGender ? [slugify(p.subGender)] : []),
      ...(p.isNew ? ['yeni-sezon'] : []),
      ...(discountRate >= 10 ? ['indirimli'] : []),
      ...(p.isBestseller ? ['cok-satan'] : []),
    ])
  )

  return {
    id: p.id,
    slug: productSlug,
    sku: `SS-${String(index + 1).padStart(4, '0')}`,
    brand: p.brand,
    brandSlug,
    name: p.name,
    gender: p.gender,
    ...(p.subGender ? { subGender: p.subGender } : {}),
    category: p.category,
    categorySlug,
    price: p.price,
    originalPrice: p.originalPrice,
    discountRate,
    isNew: Boolean(p.isNew),
    isFeatured: Boolean(p.isFeatured),
    isBestseller: Boolean(p.isBestseller),
    ...(p.lowestPrice10Days ? { lowestPrice10Days: true } : {}),
    rating,
    reviewCount,
    colors: p.colors,
    sizes: p.sizes,
    images: p.images.map((img) => ({
      url: img.url,
      fallback: img.fallback,
      alt: img.alt || `${p.brand} ${p.name}`,
    })),
    description: p.description,
    material: p.material || 'Tekstil / Kauçuk',
    tags,
  }
})

// Benzersizlik doğrulaması
const ids = new Set(products.map((p) => p.id))
const slugs = new Set(products.map((p) => p.slug))
if (ids.size !== products.length || slugs.size !== products.length) {
  throw new Error(`Duplicate ID or slug detected! ids=${ids.size}, slugs=${slugs.size}, total=${products.length}`)
}

// === REAL_CATALOG_IMAGES_START ===
const CAT_IMG_BY_SLUG = {
  sneaker: '/images/catalog/cat-sneaker.jpg',
  bot: '/images/catalog/cat-bot.jpg',
  terlik: '/images/catalog/terlik-adilette.jpg',
  'kosu-ayakkabisi': '/images/catalog/salomon-pulsar.jpg',
  giyim: '/images/catalog/tisort-nike-beyaz.jpg',
  mont: '/images/catalog/mont-nike-siyah.jpg',
  sweatshirt: '/images/catalog/cat-sweatshirt.jpg',
  'esofman-alti': '/images/catalog/cat-esofman.jpg',
  canta: '/images/catalog/cat-canta.jpg',
  bere: '/images/catalog/cat-bere.jpg',
  aksesuar: '/images/catalog/sapka-siyah.jpg',
}
for (const c of categories) {
  if (CAT_IMG_BY_SLUG[c.slug]) c.image = CAT_IMG_BY_SLUG[c.slug]
}

const BRAND_BANNER_BY_SLUG = {
  nike: '/images/catalog/nike-af1-beyaz.jpg',
  adidas: '/images/catalog/adidas-samba-beyaz.jpg',
  'new-balance': '/images/catalog/nb-9060-gri.jpg',
  vans: '/images/catalog/vans-krem.jpg',
  converse: '/images/catalog/converse-siyah.jpg',
  puma: '/images/catalog/puma-speedcat-kirmizi.jpg',
  lacoste: '/images/catalog/banner-lacoste.jpg',
  ugg: '/images/superkids/ugg-hero.jpg',
  salomon: '/images/catalog/salomon-genesis.jpg',
  skechers: '/images/superkids/brand-skechers.jpg',
  igor: '/images/superkids/igor-verona-bebek-pembe.jpg',
}
for (const b of brands) {
  if (BRAND_BANNER_BY_SLUG[b.slug]) b.bannerImage = BRAND_BANNER_BY_SLUG[b.slug]
}

const BANNER_IMG_BY_ID = {
  'ss-banner-01': '/images/catalog/banner-newdrop.jpg',
  'ss-banner-02': '/images/catalog/banner-mont.jpg',
  'ss-banner-03': '/images/catalog/banner-yilbasi.jpg',
}
for (const bn of banners) {
  if (BANNER_IMG_BY_ID[bn.id]) {
    bn.image = BANNER_IMG_BY_ID[bn.id]
    bn.mobileImage = BANNER_IMG_BY_ID[bn.id]
  }
}

const CAMPAIGN_IMG_BY_ID = {
  'camp-01': '/images/catalog/banner-newdrop.jpg',
  'camp-02': '/images/catalog/banner-markalar.jpg',
  'camp-03': '/images/catalog/banner-kampanyalar.jpg',
  'camp-04': '/images/catalog/banner-mont.jpg',
  'camp-05': '/images/superkids/banner-avantajli.jpg',
  'camp-06': '/images/catalog/banner-yilbasi.jpg',
}
for (const cp of campaigns) {
  if (CAMPAIGN_IMG_BY_ID[cp.id]) cp.image = CAMPAIGN_IMG_BY_ID[cp.id]
}

const PRODUCT_IMGS_BY_ID = {
  'ss-001': ['/images/catalog/nike-af1-beyaz.jpg', '/images/catalog/nike-af1-siyah.jpg'],
  'ss-002': ['/images/catalog/adidas-gazelle.jpg'],
  'ss-003': ['/images/catalog/nb-530-beyaz.jpg', '/images/catalog/nb-530-gri.jpg'],
  'ss-004': ['/images/catalog/vans-krem.jpg'],
  'ss-005': ['/images/catalog/converse-siyah.jpg'],
  'ss-006': ['/images/catalog/puma-palermo.jpg'],
  'ss-007': ['/images/catalog/lacoste-backcourt.jpg'],
  'ss-008': ['/images/catalog/nike-dunk-gri.jpg'],
  'ss-009': ['/images/catalog/adidas-samba-beyaz.jpg'],
  'ss-010': ['/images/catalog/nb-740-gri.jpg'],
  'ss-011': ['/images/catalog/cat-bot.jpg'],
  'ss-013': ['/images/catalog/puma-speedcat-siyah.jpg'],
  'ss-014': ['/images/catalog/terlik-siyah.jpg'],
  'ss-015': ['/images/catalog/sweat-nike-kadin.jpg'],
  'ss-016': ['/images/catalog/tisort-adidas-beyaz.jpg'],
  'ss-017': ['/images/catalog/sapka-siyah.jpg'],
  'ss-019': ['/images/catalog/nike-airmax-beyaz.jpg'],
  'ss-020': ['/images/catalog/nb-9060-gri.jpg', '/images/catalog/nb-9060-siyah.jpg'],
  'ss-021': ['/images/catalog/puma-speedcat-kirmizi.jpg'],
  'ss-022': ['/images/catalog/lacoste-elite-gri.jpg'],
  'ss-023': ['/images/catalog/adidas-samba-siyah.jpg'],
  'ss-024': ['/images/catalog/mont-nike-ceket.jpg'],
  'ss-025': ['/images/catalog/cat-sweatshirt.jpg'],
  'ss-026': ['/images/catalog/esofman-siyah-erkek.jpg'],
  'ss-027': ['/images/catalog/cat-bere.jpg'],
  'ss-028': ['/images/catalog/converse-krem.jpg'],
  'ss-030': ['/images/catalog/mont-adidas-krem.jpg'],
  'ss-031': ['/images/catalog/sweat-nike-bej.jpg'],
  'ss-032': ['/images/catalog/esofman-siyah-kadin.jpg'],
  'ss-041': ['/images/catalog/nike-airmax-gri.jpg'],
  'ss-042': ['/images/catalog/nike-dunk-pembe.jpg'],
  'ss-043': ['/images/catalog/nike-af1-siyah.jpg'],
  'ss-044': ['/images/catalog/nike-af1-yesil.jpg'],
  'ss-045': ['/images/catalog/nike-v5-siyah.jpg'],
  'ss-046': ['/images/catalog/nike-airmax-beyaz.jpg'],
  'ss-047': ['/images/catalog/sweat-nike-tech.jpg'],
  'ss-048': ['/images/catalog/cat-canta.jpg'],
  'ss-049': ['/images/catalog/terlik-siyah.jpg'],
  'ss-050': ['/images/catalog/sapka-beyaz.jpg'],
  'ss-051': ['/images/catalog/adidas-samba-siyah.jpg'],
  'ss-052': ['/images/catalog/adidas-spezial.jpg'],
  'ss-053': ['/images/catalog/adidas-samba-beyaz.jpg'],
  'ss-054': ['/images/catalog/adidas-samba-lacivert.jpg'],
  'ss-055': ['/images/catalog/adidas-samba-kirmizi.jpg'],
  'ss-056': ['/images/catalog/terlik-adilette.jpg'],
  'ss-057': ['/images/catalog/esofman-haki.jpg'],
  'ss-058': ['/images/catalog/cat-canta.jpg'],
  'ss-059': ['/images/catalog/cat-bere.jpg'],
  'ss-060': ['/images/catalog/nb-530-beyaz.jpg'],
  'ss-061': ['/images/catalog/nb-740-yesil.jpg'],
  'ss-062': ['/images/catalog/nb-1906-gri.jpg'],
  'ss-063': ['/images/catalog/nb-9060-bej.jpg'],
  'ss-064': ['/images/catalog/nb-530-gri.jpg'],
  'ss-065': ['/images/catalog/sweat-nb-bej.jpg'],
  'ss-066': ['/images/catalog/cat-esofman.jpg'],
  'ss-067': ['/images/catalog/mont-nb-bej.jpg'],
  'ss-068': ['/images/catalog/vans-krem.jpg'],
  'ss-069': ['/images/catalog/vans-beyaz.jpg'],
  'ss-070': ['/images/catalog/vans-kahve.jpg'],
  'ss-071': ['/images/catalog/cat-bot.jpg'],
  'ss-072': ['/images/superkids/category-canta.jpg'],
  'ss-073': ['/images/catalog/tisort-nike-siyah.jpg'],
  'ss-074': ['/images/catalog/terlik-gri.jpg'],
  'ss-075': ['/images/catalog/converse-siyah.jpg'],
  'ss-076': ['/images/catalog/converse-krem.jpg'],
  'ss-077': ['/images/catalog/converse-kahve.jpg'],
  'ss-078': ['/images/superkids/category-bot.jpg'],
  'ss-079': ['/images/catalog/converse-siyah.jpg'],
  'ss-080': ['/images/catalog/cat-canta.jpg'],
  'ss-081': ['/images/catalog/sweat-nike-kahve.jpg'],
  'ss-082': ['/images/catalog/puma-capro-beyaz.jpg'],
  'ss-083': ['/images/catalog/puma-mayze.jpg'],
  'ss-084': ['/images/catalog/puma-speedcat-kahve.jpg'],
  'ss-085': ['/images/catalog/puma-mayze.jpg'],
  'ss-086': ['/images/catalog/sweat-nike-tech.jpg'],
  'ss-087': ['/images/superkids/category-canta.jpg'],
  'ss-088': ['/images/catalog/lacoste-ayakkabi.jpg'],
  'ss-089': ['/images/catalog/lacoste-backcourt.jpg'],
  'ss-090': ['/images/catalog/lacoste-elite-siyah.jpg'],
  'ss-091': ['/images/catalog/tisort-nike-mavi.jpg'],
  'ss-092': ['/images/catalog/cat-bere.jpg'],
  'ss-093': ['/images/catalog/ugg-ultra-mini.jpg'],
  'ss-094': ['/images/catalog/ugg-tazz-kahve.jpg'],
  'ss-095': ['/images/catalog/ugg-tasman-kadin.jpg'],
  'ss-096': ['/images/catalog/ugg-tasman-erkek.jpg'],
  'ss-097': ['/images/catalog/ugg-classic-mini.jpg'],
  'ss-098': ['/images/catalog/salomon-genesis.jpg'],
  'ss-099': ['/images/catalog/salomon-spectur.jpg'],
  'ss-100': ['/images/catalog/salomon-pulsar.jpg'],
  'ss-101': ['/images/catalog/salomon-aeroglide.jpg'],
  'ss-102': ['/images/catalog/skechers-gorun.jpg'],
  'ss-103': ['/images/catalog/skechers-dlux.jpg'],
  'ss-104': ['/images/catalog/skechers-max.jpg'],
  'ss-105': ['/images/catalog/nike-af1-beyaz.jpg'],
}

const BRAND_FALLBACK = {
  nike: '/images/catalog/nike-af1-beyaz.jpg',
  adidas: '/images/catalog/adidas-samba-beyaz.jpg',
  'new-balance': '/images/catalog/nb-530-beyaz.jpg',
  vans: '/images/catalog/vans-krem.jpg',
  converse: '/images/catalog/converse-siyah.jpg',
  puma: '/images/catalog/puma-palermo.jpg',
  lacoste: '/images/catalog/lacoste-backcourt.jpg',
  ugg: '/images/catalog/ugg-ultra-mini.jpg',
  salomon: '/images/catalog/salomon-genesis.jpg',
  skechers: '/images/catalog/skechers-gorun.jpg',
  igor: '/images/superkids/igor-verona-bebek-pembe.jpg',
}

// === UNIQUE_IMG_PATCH_START ===
Object.assign(PRODUCT_IMGS_BY_ID, {
  "ss-046": [
    "/images/catalog/live-nike-1.jpg"
  ],
  "ss-049": [
    "/images/catalog/terlik-kahve.jpg"
  ],
  "ss-051": [
    "/images/catalog/adidas-samba-siyah-2.jpg"
  ],
  "ss-053": [
    "/images/catalog/adidas-samba-beyaz-2.jpg"
  ],
  "ss-058": [
    "/images/catalog/live-canta-1.jpg"
  ],
  "ss-059": [
    "/images/catalog/live-bere-1.jpg"
  ],
  "ss-060": [
    "/images/catalog/nb-204-bej.jpg"
  ],
  "ss-068": [
    "/images/catalog/vans-oldskool-2.jpg"
  ],
  "ss-071": [
    "/images/catalog/ugg-micro-sari.jpg"
  ],
  "ss-072": [
    "/images/catalog/live-canta-2.jpg"
  ],
  "ss-075": [
    "/images/catalog/live-converse-1.jpg"
  ],
  "ss-076": [
    "/images/catalog/live-converse-2.jpg"
  ],
  "ss-078": [
    "/images/catalog/ugg-tazz-siyah.jpg"
  ],
  "ss-079": [
    "/images/catalog/live-converse-3.jpg"
  ],
  "ss-080": [
    "/images/catalog/live-canta-3.jpg"
  ],
  "ss-083": [
    "/images/catalog/puma-capro-sport.jpg"
  ],
  "ss-085": [
    "/images/catalog/puma-mayze-lth.jpg"
  ],
  "ss-086": [
    "/images/catalog/sweat-nike-tech-2.jpg"
  ],
  "ss-087": [
    "/images/catalog/live-canta-4.jpg"
  ],
  "ss-089": [
    "/images/catalog/ugg-micro-kahve.jpg"
  ],
  "ss-092": [
    "/images/catalog/live-bere-2.jpg"
  ],
  "ss-105": [
    "/images/catalog/live-nike-2.jpg"
  ]
})
// === UNIQUE_IMG_PATCH_END ===
for (const p of products) {
  const mapped = PRODUCT_IMGS_BY_ID[p.id]
  if (mapped) {
    p.images = mapped.map((url, idx) => ({
      url,
      fallback: FALLBACK_SVG,
      alt: idx === 0 ? `${p.brand} ${p.name}` : `${p.brand} ${p.name} #${idx + 1}`,
    }))
  } else if (p.images.some((img) => img.url.includes('unsplash.com'))) {
    const fallbackUrl =
      p.categorySlug === 'sneaker' || p.categorySlug === 'kosu-ayakkabisi'
        ? BRAND_FALLBACK[p.brandSlug] || '/images/catalog/cat-sneaker.jpg'
        : CAT_IMG_BY_SLUG[p.categorySlug] || '/images/catalog/cat-sneaker.jpg'
    p.images = [{ url: fallbackUrl, fallback: FALLBACK_SVG, alt: `${p.brand} ${p.name}` }]
  }
}
// === REAL_CATALOG_IMAGES_END ===

const files = {
  'products.json': products,
  'categories.json': categories,
  'brands.json': brands,
  'banners.json': banners,
  'campaigns.json': campaigns,
  'stores.json': stores,
}

for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(dataDir, name), JSON.stringify(content, null, 2) + '\n', 'utf8')
}

console.log('=== SERVER-API DATA OZETI ===')
for (const [name, content] of Object.entries(files)) {
  console.log(`${name}: ${content.length} kayit`)
}