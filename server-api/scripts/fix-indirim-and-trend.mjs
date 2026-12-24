import fs from 'node:fs'
import path from 'node:path'

const imgDir = path.resolve('public/images/catalog')
fs.mkdirSync(imgDir, { recursive: true })

async function downloadFile(url, targetPath, referer) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      Referer: referer,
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

// 1) Yeni eklenecek benzersiz Trend (18) + Indirim (17) = 35 urun (mevcut 4 urun yeniden kullanilacak)
const NEW_ITEMS = [
  // --- TREND MODELLER ---
  { slug: 'nb-204-unisex-bej-trend', file: 'trend-1-nb-204-bej.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 204 Unisex Bej Spor Ayakkabı', originalPrice: 8490, price: 8490, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268678/83a8f36d-822f-4e51-85e2-43016ddcd5c6_size640x640_cropCenter.jpg' },
  { slug: 'converse-chuck-70-unisex-siyah-trend', file: 'trend-2-converse-70-siyah.jpg', brand: 'Converse', brandSlug: 'converse', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Chuck 70 Unisex Siyah Sneaker', originalPrice: 6499, price: 6499, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/27/274867/c95dbbd4-3de2-4649-b3b3-5cfb9f0e4629_size640x640_cropCenter.jpg' },
  { slug: 'converse-chuck-70-unisex-kahverengi-trend', file: 'trend-3-converse-70-kahve.jpg', brand: 'Converse', brandSlug: 'converse', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Chuck 70 Unisex Kahverengi Sneaker', originalPrice: 6499, price: 4549, discountRate: 30, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/04/02/21830682/6b6de407-c2a7-4ffd-9044-11fdfd1fcce7_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-unisex-beyaz-trend', file: 'trend-4-adidas-samba-beyaz.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba OG Unisex Beyaz Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 2.6, reviewCount: 11, isBestseller: false, trendOrder: 4, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/02/154867/2fbc4572-5bc7-45f7-8c13-b4a9ee0b8224_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-unisex-gri-trend', file: 'trend-5-nb-530-gri.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Unisex Gri Spor Ayakkabı', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: true, trendOrder: 5, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/26/5780905/7c03c7dc-9180-4596-baba-2a1d83c5c007_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-unisex-beyaz-trend', file: 'trend-6-nb-530-beyaz.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Unisex Beyaz Spor Ayakkabı', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 1.0, reviewCount: 1, isBestseller: true, trendOrder: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/24/314256/fc475445-1e66-4e43-a1b7-5a5917a9faf5_size640x640_cropCenter.jpg' },
  { slug: 'converse-chuck-70-unisex-krem-trend', file: 'trend-7-converse-70-krem.jpg', brand: 'Converse', brandSlug: 'converse', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'Converse Chuck 70 Unisex Krem Sneaker', originalPrice: 5799, price: 5799, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 7, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/309109/6b36fbb5-89a5-4b3b-96e2-dd3a63f2e659_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-unisex-siyah-trend', file: 'trend-8-adidas-samba-siyah.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba OG Unisex Siyah Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 3.0, reviewCount: 2, isBestseller: false, trendOrder: 8, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/20/154743/d7629ec7-708d-4f89-88a2-765a9c7e3a46_size640x640_cropCenter.jpg' },
  { slug: 'adidas-samba-og-unisex-beyaz-bordo-trend', file: 'trend-9-adidas-samba-bordo.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Samba Og Unisex Beyaz Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 2.5, reviewCount: 2, isBestseller: false, trendOrder: 9, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278326/f6ee7691-60f9-4fa5-8379-4c051da848aa_size640x640_cropCenter.jpg' },
  { slug: 'ugg-tasman-2-erkek-kahverengi-terlik', file: 'trend-10-ugg-tasman-kahve.jpg', brand: 'UGG', brandSlug: 'ugg', gender: 'Erkek', category: 'Bot', categorySlug: 'bot', name: 'UGG Tasman II Erkek Kahverengi Terlik', originalPrice: 11999, price: 11999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 2, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 10, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/24/78305555/6e0d408d-e6af-47ec-8aa7-1bda97d6488b_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-lifestyle-unisex-siyah-trend', file: 'trend-11-nb-9060-siyah.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Lifestyle Unisex Siyah Spor Ayakkabı', originalPrice: 11990, price: 11990, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 2.5, reviewCount: 2, isBestseller: true, trendOrder: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/798018/17c956bf-9fb2-4b42-9cea-015acb8d4804_size640x640_cropCenter.jpg' },
  { slug: 'ugg-classic-mini-ultra-kadin-kahverengi-bot', file: 'trend-13-ugg-mini-ultra.jpg', brand: 'UGG', brandSlug: 'ugg', gender: 'Kadın', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Mini Ultra Kadın Kahverengi Bot', originalPrice: 16999, price: 16999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 8, rating: 5.0, reviewCount: 1, isBestseller: false, trendOrder: 13, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/30/77323715/e2e5a09b-0629-44d1-907c-a6a757606ccd_size640x640_cropCenter.jpg' },
  { slug: 'ugg-classic-mini-2-kadin-kahverengi-bot', file: 'trend-14-ugg-mini-2.jpg', brand: 'UGG', brandSlug: 'ugg', gender: 'Kadın', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Mini II Kadın Kahverengi Bot', originalPrice: 13999, price: 13999, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 6, rating: 5.0, reviewCount: 1, isBestseller: false, trendOrder: 14, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/22/369434/d1ad82a5-dff1-4bee-b68e-be538d39a9c1_size640x640_cropCenter.jpg' },
  // Trend #15 ve Indirim #10 ortak urun
  { slug: 'nb-204-kadin-kahverengi-acik', file: 'trend-15-nb-204-kahve-acik.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Kadın', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 204 Kadın Kahverengi Spor Ayakkabı', originalPrice: 8490, price: 8490, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 15, indirimOrder: 10, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268713/af50b1c8-7ab1-4b11-89c0-16bd13d7678a_size640x640_cropCenter.jpg' },
  { slug: 'nb-204-kadin-kahverengi-koyu', file: 'trend-16-nb-204-kahve-koyu.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Kadın', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 204 Kadın Kahverengi Spor Ayakkabı', originalPrice: 8490, price: 8490, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 16, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78268704/2a76ce56-18f5-4ef3-8e47-96e4dbc26d61_size640x640_cropCenter.jpg' },
  { slug: 'ugg-classic-micro-kadin-sari-bot', file: 'trend-17-ugg-micro-sari.jpg', brand: 'UGG', brandSlug: 'ugg', gender: 'Kadın', category: 'Bot', categorySlug: 'bot', name: 'UGG Classic Micro Kadın Sarı Bot', originalPrice: 11999, price: 11999, discountRate: 0, cartDiscountRate: 20, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 5, rating: 0, reviewCount: 0, isBestseller: false, trendOrder: 17, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/19/75574901/0124f1aa-a09e-43e6-9af1-f3d5fa6a9b36_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-unisex-gri-trend-19', file: 'trend-19-nb-9060-gri-1.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Unisex Gri Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: true, trendOrder: 19, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78269023/e92cf523-1ace-4364-b9ec-9876857c5918_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-unisex-gri-trend-20', file: 'trend-20-nb-9060-gri-2.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Unisex Gri Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: false, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: true, trendOrder: 20, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/14/78269220/bda554af-b24b-4eb2-a2cb-4391d8fd8667_size640x640_cropCenter.jpg' },

  // --- YIL SONU INDIRIMLERI ---
  { slug: 'nb-530-unisex-kahverengi-indirim-1', file: 'indirim-1-nb-530-kahve.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Unisex Kahverengi Spor Ayakkabı', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 1.0, reviewCount: 1, isBestseller: false, indirimOrder: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78268824/b1e08c17-4330-4688-a184-6fd6eb2be7e3_size640x640_cropCenter.jpg' },
  { slug: 'adidas-handball-spezial-unisex-lacivert', file: 'indirim-2-adidas-spezial-lacivert.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Handball Spezial Unisex Lacivert Spor Ayakkabı', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 30, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 3.5, reviewCount: 4, isBestseller: true, indirimOrder: 2, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/01/75008395/a4f1e6de-edf6-482f-a7da-8fa7795731c1_size640x640_cropCenter.jpg' },
  { slug: 'nb-9060-unisex-yesil-indirim-3', file: 'indirim-3-nb-9060-yesil.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 9060 Unisex Yeşil Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 3, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78269271/1fc3d730-2c47-4d65-a868-b47fe771e55e_size640x640_cropCenter.jpg' },
  { slug: 'adidas-adizero-dropset-pro-erkek-beyaz', file: 'indirim-5-adidas-dropset-beyaz.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Erkek', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'adidas Adizero Dropset Pro Erkek Beyaz Antrenman Ayakkabısı', originalPrice: 10199, price: 7139, discountRate: 30, cartDiscountRate: 15, cartDiscountNoEk: true, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 5, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78986525/9323d981-9cb1-42a7-939e-e470f7be726b_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-unisex-kahverengi-hardal-indirim-6', file: 'indirim-6-nb-530-hardal.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Unisex Kahverengi Spor Ayakkabı', originalPrice: 7499, price: 7499, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 6, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78268822/ed19e8c6-1c0c-400b-acda-5f7398754a8c_size640x640_cropCenter.jpg' },
  { slug: 'nb-204-unisex-siyah-indirim-7', file: 'indirim-7-nb-204-siyah.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 204 Unisex Siyah Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 7, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78268693/526805f6-9aa1-478b-9686-6c9853715cf0_size640x640_cropCenter.jpg' },
  { slug: 'puma-speedcat-og-unisex-kirmizi', file: 'indirim-9-puma-speedcat-kirmizi.jpg', brand: 'Puma', brandSlug: 'puma', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'Puma Speedcat OG Unisex Kırmızı Spor Ayakkabı', originalPrice: 7399, price: 3699, discountRate: 50, cartDiscountRate: 15, cartDiscountNoEk: false, lowestPrice10Days: true, colorCount: 8, rating: 3.5, reviewCount: 15, isBestseller: false, indirimOrder: 9, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/49402917/bdd0d213-55aa-42f0-9ea8-258794e13b3d_size640x640_cropCenter.jpg' },
  { slug: 'nb-2000-unisex-gri-indirim-11', file: 'indirim-11-nb-2000-gri.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 2000 Unisex Gri Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 11, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/20/78268601/8a261106-8801-4db5-aed8-37374ee8a089_size640x640_cropCenter.jpg' },
  { slug: 'nb-740-lifestyle-unisex-yesil-indirim-12', file: 'indirim-12-nb-740-yesil.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 740 Lifestyle Unisex Yeşil Spor Ayakkabı', originalPrice: 7249, price: 7249, discountRate: 0, cartDiscountRate: 50, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 12, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76771388/f3442f8f-5eae-4958-b5d8-007454114b6b_size640x640_cropCenter.jpg' },
  { slug: 'nb-204-kadin-gri-mavi-indirim-13', file: 'indirim-13-nb-204-gri-mavi.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Kadın', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 204 Kadın Gri/Mavi Spor Ayakkabı', originalPrice: 7999, price: 7999, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 13, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78268680/21c1e295-153e-4e6b-a675-ad314724f32c_size640x640_cropCenter.jpg' },
  { slug: 'adidas-vl-court-30-kadin-kirmizi', file: 'indirim-14-adidas-vl-kirmizi.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Kadın', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas VL Court 3.0 Kadın Kırmızı Spor Ayakkabı', originalPrice: 4749, price: 3087, discountRate: 35, cartDiscountRate: 20, cartDiscountNoEk: true, lowestPrice10Days: true, colorCount: 1, rating: 1.0, reviewCount: 1, isBestseller: false, indirimOrder: 14, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78979474/64cde86e-8cac-4d91-a615-76fdee950ac6_size640x640_cropCenter.jpg' },
  { slug: 'adidas-vl-court-30-erkek-kahverengi', file: 'indirim-15-adidas-vl-kahve.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Erkek', category: 'Sneaker', categorySlug: 'sneaker', name: 'adidas Vl Court 3.0 Erkek Kahverengi Spor Ayakkabı', originalPrice: 4749, price: 3324, discountRate: 30, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 15, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/01/78266820/c18e1ba0-68d1-40ff-bd4e-1cd50e997176_size640x640_cropCenter.jpg' },
  { slug: 'nb-2002-lifestyle-unisex-kahverengi', file: 'indirim-16-nb-2002-kahve.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 2002 Lifestyle Unisex Kahverengi Spor Ayakkabı', originalPrice: 8990, price: 8990, discountRate: 0, cartDiscountRate: 40, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 16, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770969/515a9ce4-e1e2-4b35-81cf-0265483a48b7_size640x640_cropCenter.jpg' },
  { slug: 'nb-2000-unisex-siyah-indirim-17', file: 'indirim-17-nb-2000-siyah.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 2000 Unisex Siyah Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 40, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 5.0, reviewCount: 1, isBestseller: false, indirimOrder: 17, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/22/78268642/6e2a0cf1-84cd-429a-876d-e3b5814839b2_size640x640_cropCenter.jpg' },
  { slug: 'nb-530-lifestyle-unisex-gri-indirim-18', file: 'indirim-18-nb-530-gri.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Unisex', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 530 Lifestyle Unisex Gri Spor Ayakkabı', originalPrice: 6999, price: 6999, discountRate: 0, cartDiscountRate: 40, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 18, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770639/d4bbdb70-e2ca-4402-8226-a1d55d27ba8f_size640x640_cropCenter.jpg' },
  { slug: 'nb-2010-kadin-bej-indirim-19', file: 'indirim-19-nb-2010-bej.jpg', brand: 'New Balance', brandSlug: 'new-balance', gender: 'Kadın', category: 'Sneaker', categorySlug: 'sneaker', name: 'New Balance 2010 Kadın Bej Spor Ayakkabı', originalPrice: 10990, price: 10990, discountRate: 0, cartDiscountRate: 25, cartDiscountNoEk: true, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 19, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/12/78268666/60feb25d-b923-40bc-91ed-1fdc33e1cb8e_size640x640_cropCenter.jpg' },
  { slug: 'adidas-runfalcon-6-atr-kadin-siyah', file: 'indirim-20-adidas-runfalcon-siyah.jpg', brand: 'adidas', brandSlug: 'adidas', gender: 'Kadın', category: 'Koşu Ayakkabısı', categorySlug: 'kosu-ayakkabisi', name: 'adidas Runfalcon 6 Atr Kadın Siyah Koşu Ayakkabısı', originalPrice: 5099, price: 3059, discountRate: 40, cartDiscountRate: 0, cartDiscountNoEk: false, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, isBestseller: false, indirimOrder: 20, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/07/82789490/cc212ef1-43ad-41e5-ac55-50e676265ace_size640x640_cropCenter.jpg' },
]

await runPool(NEW_ITEMS, 10, (item) =>
  downloadFile(
    item.url,
    path.join(imgDir, item.file),
    item.indirimOrder ? 'https://www.superstep.com.tr/indirim/' : 'https://www.superstep.com.tr/trend-modeller/'
  )
)
console.log(`${NEW_ITEMS.length} gercek Trend & Indirim urun gorseli indirildi.`)

// 2) products.json -> Mevcut 4 ortak urune sira etiketi ekle, yeni 35 urunu en sona ekle
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.category === 'Sneaker') || list[0]

const palette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Gri', hex: '#6b7280' },
  { name: 'Kahverengi', hex: '#78350f' },
  { name: 'Bej', hex: '#d6c7b2' },
  { name: 'Lacivert', hex: '#1e3a8a' },
  { name: 'Yeşil', hex: '#166534' },
  { name: 'Kırmızı', hex: '#dc2626' },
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

// Mevcut 4 ortak urunu sira etiketleriyle isaretle
for (const p of list) {
  if (p.slug === 'vans-ua-sk8-low-unisex-siyah') p.indirimOrder = 4
  if (p.slug === 'puma-speedcat-og-unisex-siyah') p.indirimOrder = 8
  if (p.slug === 'new-balance-9060-lifestyle-unisex-gri-2') p.trendOrder = 12
  if (p.slug === 'ugg-classic-micro-kadin-kahverengi-bot') p.trendOrder = 18
}

const newSlugs = new Set(NEW_ITEMS.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const added = NEW_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `trend-ind-${idx + 1}`,
  slug: item.slug,
  name: item.name,
  brand: item.brand,
  ...('brandSlug' in tpl ? { brandSlug: item.brandSlug } : {}),
  gender: item.gender,
  ...('category' in tpl ? { category: item.category } : {}),
  ...('categorySlug' in tpl ? { categorySlug: item.categorySlug } : {}),
  price: item.price,
  originalPrice: item.originalPrice,
  discountRate: item.discountRate,
  cartDiscountRate: item.cartDiscountRate,
  cartDiscountNoEk: item.cartDiscountNoEk,
  lowestPrice10Days: item.lowestPrice10Days,
  isBestseller: item.isBestseller,
  isFeatured: true,
  isNew: false,
  rating: item.rating,
  reviewCount: item.reviewCount,
  ...(item.trendOrder ? { trendOrder: item.trendOrder } : {}),
  ...(item.indirimOrder ? { indirimOrder: item.indirimOrder } : {}),
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updated = [...kept, ...added]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log(`products.json guncellendi (toplam ${updated.length} urun; mevcut Kadin/Erkek/Cocuk/Giyim siralari korundu).`)

// 3) useCatalogApi.ts page parametresi destekliyor mu kontrol et
const apiPath = path.resolve('app/composables/useCatalogApi.ts')
const apiSrc = fs.existsSync(apiPath) ? fs.readFileSync(apiPath, 'utf8') : ''
const supportsPage = /\bpage\??\s*:/.test(apiSrc)

const fetchAllSnippet = supportsPage
  ? `    const seenIds = new Set<string | number>()
    const allItems: ListingProduct[] = []
    for (let p = 1; p <= 15; p++) {
      const response = await api.getProducts({ page: p, limit: 100 })
      const chunk = (response.data ?? []) as ListingProduct[]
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
  : `    const [response] = await Promise.all([
      api.getProducts({ limit: 500 }),
      productStore.loadProducts(),
    ])
    const allItems = (response.data ?? []) as ListingProduct[]`

// 4) app/pages/kampanyalar.vue -> Yil Sonu Indirimleri sayfasi (gercek site ile birebir)
const kampanyalarVue = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
import type { Product, SortOption } from '~/types'
import { useCatalogApi } from '../composables/useCatalogApi'
import { applyPageSeo } from '../composables/useSeo'
import { useProductListing } from '../composables/useProductListing'
import { useProductStore } from '../stores/productsStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import EmptyState from '../components/atoms/EmptyState.vue'
import FilterSidebar from '../components/organisms/FilterSidebar.vue'
import CatalogProductCard from '../components/molecules/CatalogProductCard.vue'
import PaginationBar from '../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'

type ListingProduct = Product & {
  indirimOrder?: number
  cartDiscountRate?: number
}

interface QuickPill {
  label: string
  targets: string[]
}

const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()

const filterOpen = ref<boolean>(false)
const seoExpanded = ref<boolean>(false)

applyPageSeo({
  title: 'Yıl Sonu İndirimleri | SuperStep',
  description: 'Alışverişin keyfini çıkar, fırsatlar seni bekliyor! New Balance, adidas, Puma, Vans ve Converse indirimli modelleri SuperStep\'te.',
  ogTitle: 'Yıl Sonu İndirimleri | SuperStep',
  ogDescription: 'Alışverişin keyfini çıkar, fırsatlar seni bekliyor!',
})

const { data, pending, error } = await useAsyncData<Product[]>(
  'kampanyalar-yil-sonu',
  async (): Promise<Product[]> => {
${fetchAllSnippet}
    const ordered = allItems
      .filter((item) => typeof item.indirimOrder === 'number')
      .sort((a, b) => (a.indirimOrder ?? 999) - (b.indirimOrder ?? 999))
    const orderedIds = new Set(ordered.map((item) => item.id))
    const restDiscounted = allItems.filter(
      (item) =>
        !orderedIds.has(item.id) &&
        ((item.discountRate ?? 0) > 0 || (item.cartDiscountRate ?? 0) > 0)
    )
    return [...ordered, ...restDiscounted]
  }
)

const products = computed<Product[]>(() => data.value ?? [])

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

const quickPills: QuickPill[] = [
  { label: 'Puma İndirim', targets: ['Puma'] },
  { label: 'Vans İndirim', targets: ['Vans'] },
  { label: 'adidas İndirim', targets: ['adidas', 'Adidas'] },
  { label: 'Converse İndirim', targets: ['Converse'] },
]

function isPillActive(pill: QuickPill): boolean {
  return filters.brands.some((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
}

function toggleQuickPill(pill: QuickPill): void {
  const current = [...filters.brands]
  if (isPillActive(pill)) {
    const next = current.filter((val) => !pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
    changeFilter('brands', next)
    return
  }
  const available = [...new Set(products.value.map((p) => p.brand))]
  const matches = available.filter((val) => pill.targets.some((t) => t.toLowerCase() === val.toLowerCase()))
  const toAdd = matches.length ? matches : [pill.targets[0]!]
  changeFilter('brands', [...new Set([...current, ...toAdd])])
}

const activeFilterTotal = computed<number>(
  () =>
    filters.genders.length +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length
)

function changeSort(event: Event): void {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  sortBy.value = target.value as SortOption
  currentPage.value = 1
}

function openQuickView(product: Product): void {
  uiStore.openQuickView(product)
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-8">
      <!-- Ust Gri Yil Sonu Indirimleri Banner Karti -->
      <section class="rounded-md bg-[#e8e8e8] px-6 py-10 text-center sm:py-12">
        <h2 class="text-[20px] font-bold tracking-tight text-[#b81d24] sm:text-[24px]">
          Yıl Sonu İndirimleri
        </h2>
        <p class="mt-2 text-xs font-medium text-neutral-800 sm:text-[13.5px]">
          Alışverişin keyfini çıkar, fırsatlar seni bekliyor!
        </p>
      </section>

      <div v-if="pending" class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>

      <BaseAlert v-else-if="error" class="mt-8" type="error" title="İndirimli ürünler yüklenemedi">
        {{ error.message || 'Ürünler şu anda yüklenemiyor.' }}
      </BaseAlert>

      <template v-else>
        <!-- Breadcrumb -->
        <nav class="mt-6 text-xs text-neutral-500" aria-label="Sayfa yolu">
          <span>Yıl Sonu İndirimleri</span>
        </nav>

        <!-- Baslik -->
        <h1 class="mt-3 text-lg font-extrabold tracking-tight text-neutral-950 sm:text-[20px]">
          Yıl Sonu İndirimleri ({{ filteredProducts.length }})
        </h1>

        <!-- Filtrele & Sirala Ust Cubugu -->
        <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-950 transition-colors hover:text-rose-600"
            @click="filterOpen = true"
          >
            <SlidersHorizontal :size="16" :stroke-width="1.8" />
            <span>Filtrele</span>
            <span
              v-if="activeFilterTotal"
              class="grid min-w-5 place-items-center rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
            >
              {{ activeFilterTotal }}
            </span>
          </button>

          <label class="relative inline-flex items-center gap-1.5 text-sm text-neutral-500">
            <ArrowUpDown :size="15" :stroke-width="1.6" />
            <span>Sırala:</span>
            <span class="relative inline-flex items-center">
              <select
                :value="sortBy"
                class="cursor-pointer appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-950 focus:outline-none"
                @change="changeSort"
              >
                <option value="featured">Önerilenler</option>
                <option value="newest">En Yeniler</option>
                <option value="price-asc">Fiyat Artan</option>
                <option value="price-desc">Fiyat Azalan</option>
                <option value="discount-desc">İndirim Oranı</option>
                <option value="rating-desc">En Beğenilen</option>
              </select>
              <ChevronDown :size="15" class="pointer-events-none absolute right-0 text-neutral-700" />
            </span>
          </label>
        </div>

        <!-- Hizli Marka Indirim Hap Butonlari -->
        <div class="mt-5 flex flex-wrap items-center gap-2.5">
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

        <!-- Soldan Acilan Filtre Cekmecesi -->
        <FilterSidebar
          v-model="filterOpen"
          drawer-only
          :state="filters"
          @change="changeFilter"
          @clear="clearFilters"
        />

        <!-- 4 Sutunlu Tam Genislik Urun Listesi -->
        <section v-if="filteredProducts.length" class="mt-6">
          <div class="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            <CatalogProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              :favorite="favoritesStore.favoriteIds.includes(product.id)"
              @toggle-favorite="favoritesStore.toggleFavorite"
              @add-to-cart="openQuickView"
            />
          </div>

          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <PaginationBar
              :current-page="currentPage"
              :total-pages="totalPages"
              @update:current-page="setPage"
            />
          </div>
        </section>

        <div v-else class="mt-10">
          <EmptyState title="Ürün bulunamadı" description="Filtreleri değiştirerek tekrar deneyebilirsin." />
        </div>

        <!-- Alt SEO Metin Alani -->
        <section class="mt-14 border-t border-neutral-100 pt-8 text-xs leading-6 text-neutral-600">
          <h2 class="text-sm font-bold text-neutral-950">Yıl Sonu İndirimleri ve Fırsat Ürünleri</h2>
          <p class="mt-2 max-w-5xl">
            Sezonun en sevilen sneaker, spor ayakkabı, bot, giyim ve aksesuar modellerini SuperStep Yıl Sonu İndirimleri ile avantajlı fiyatlarla keşfet. New Balance, adidas, Puma, Vans ve Converse seçeneklerinde sepette ek indirim fırsatlarını kaçırma.
          </p>
          <p v-if="seoExpanded" class="mt-2 max-w-5xl">
            Tüm kampanyalı ürünlerde hızlı kargo, kolay iade ve vade farksız taksit seçenekleriyle alışverişin keyfini çıkar.
          </p>
          <button
            type="button"
            class="mt-3 cursor-pointer text-xs font-semibold text-neutral-900 underline underline-offset-4"
            @click="seoExpanded = !seoExpanded"
          >
            {{ seoExpanded ? 'Daha Az Gör' : 'Devamını Gör' }}
          </button>
        </section>
      </template>
    </div>

    <!-- Alt Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink to="/" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          <p class="mt-3 max-w-[300px] text-[13px] leading-[1.5] text-neutral-800">Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!</p>
        </RouterLink>
        <RouterLink to="/superkids" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-9 w-auto object-contain" /></span>
          <p class="mt-3 max-w-[285px] text-[13px] leading-[1.5] text-neutral-800">Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!</p>
        </RouterLink>
        <RouterLink to="/house-of-superstep" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-baseline gap-1.5"><span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span><span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span></span>
          <p class="mt-3 max-w-[295px] text-[13px] leading-[1.5] text-neutral-800">Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!</p>
        </RouterLink>
        <RouterLink to="/heartbeat" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z" fill="#b8c3e8" />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-3 max-w-[260px] text-[13px] leading-[1.5] text-neutral-800">Performansın kalbi burada atıyor!</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/kampanyalar.vue'), kampanyalarVue, 'utf8')
console.log('app/pages/kampanyalar.vue guncellendi.')

// 5) app/pages/trend-modeller.vue -> Trend Modeller sayfasi (gercek site ile birebir)
const trendModellerVue = `<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpDown, ChevronDown, SlidersHorizontal } from 'lucide-vue-next'
import type { Product, SortOption } from '~/types'
import { useCatalogApi } from '../composables/useCatalogApi'
import { applyPageSeo } from '../composables/useSeo'
import { useProductListing } from '../composables/useProductListing'
import { useProductStore } from '../stores/productsStore'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useUiStore } from '../stores/uiStore'
import BaseAlert from '../components/atoms/BaseAlert.vue'
import EmptyState from '../components/atoms/EmptyState.vue'
import FilterSidebar from '../components/organisms/FilterSidebar.vue'
import CatalogProductCard from '../components/molecules/CatalogProductCard.vue'
import PaginationBar from '../components/molecules/PaginationBar.vue'
import ProductSkeletonCard from '../components/molecules/ProductSkeletonCard.vue'

type ListingProduct = Product & {
  trendOrder?: number
  isBestseller?: boolean
}

const api = useCatalogApi()
const productStore = useProductStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()

const filterOpen = ref<boolean>(false)
const seoExpanded = ref<boolean>(false)

applyPageSeo({
  title: 'Trend Modeller | SuperStep',
  description: 'Sezonun en trend sneaker, bot ve terlik modelleri SuperStep\'te. New Balance 204, 530, 9060, Converse Chuck 70, adidas Samba OG ve UGG koleksiyonunu keşfet.',
  ogTitle: 'Trend Modeller | SuperStep',
  ogDescription: 'Sezonun en popüler trend modellerini SuperStep\'te keşfet.',
})

const { data, pending, error } = await useAsyncData<Product[]>(
  'trend-modeller-page',
  async (): Promise<Product[]> => {
${fetchAllSnippet}
    const ordered = allItems
      .filter((item) => typeof item.trendOrder === 'number')
      .sort((a, b) => (a.trendOrder ?? 999) - (b.trendOrder ?? 999))
    const orderedIds = new Set(ordered.map((item) => item.id))
    const restBestsellers = allItems.filter(
      (item) => !orderedIds.has(item.id) && (item.isBestseller || item.isFeatured)
    )
    return [...ordered, ...restBestsellers]
  }
)

const products = computed<Product[]>(() => data.value ?? [])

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

const activeFilterTotal = computed<number>(
  () =>
    filters.genders.length +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length
)

function changeSort(event: Event): void {
  const target = event.currentTarget
  if (!(target instanceof HTMLSelectElement)) return
  sortBy.value = target.value as SortOption
  currentPage.value = 1
}

function openQuickView(product: Product): void {
  uiStore.openQuickView(product)
}
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-8">
      <div v-if="pending" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductSkeletonCard v-for="index in 8" :key="index" />
      </div>

      <BaseAlert v-else-if="error" type="error" title="Trend modeller yüklenemedi">
        {{ error.message || 'Ürünler şu anda yüklenemiyor.' }}
      </BaseAlert>

      <template v-else>
        <!-- Breadcrumb -->
        <nav class="text-xs text-neutral-500" aria-label="Sayfa yolu">
          <span>Trend Modeller</span>
        </nav>

        <!-- Baslik -->
        <h1 class="mt-3 text-lg font-extrabold tracking-tight text-neutral-950 sm:text-[20px]">
          Trend Modeller ({{ filteredProducts.length }})
        </h1>

        <!-- Filtrele & Sirala Ust Cubugu -->
        <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-950 transition-colors hover:text-rose-600"
              @click="filterOpen = true"
            >
              <SlidersHorizontal :size="16" :stroke-width="1.8" />
              <span>Filtrele</span>
              <span
                v-if="activeFilterTotal"
                class="grid min-w-5 place-items-center rounded-full bg-black px-1.5 py-0.5 text-[10px] font-bold text-white"
              >
                {{ activeFilterTotal }}
              </span>
            </button>

            <button
              v-if="activeFilterTotal"
              type="button"
              class="cursor-pointer text-xs font-semibold text-neutral-500 underline underline-offset-4 hover:text-black"
              @click="clearFilters"
            >
              Filtreleri Temizle
            </button>
          </div>

          <label class="relative inline-flex items-center gap-1.5 text-sm text-neutral-500">
            <ArrowUpDown :size="15" :stroke-width="1.6" />
            <span>Sırala:</span>
            <span class="relative inline-flex items-center">
              <select
                :value="sortBy"
                class="cursor-pointer appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-950 focus:outline-none"
                @change="changeSort"
              >
                <option value="featured">Önerilenler</option>
                <option value="newest">En Yeniler</option>
                <option value="price-asc">Fiyat Artan</option>
                <option value="price-desc">Fiyat Azalan</option>
                <option value="discount-desc">İndirim Oranı</option>
                <option value="rating-desc">En Beğenilen</option>
              </select>
              <ChevronDown :size="15" class="pointer-events-none absolute right-0 text-neutral-700" />
            </span>
          </label>
        </div>

        <!-- Soldan Acilan Filtre Cekmecesi -->
        <FilterSidebar
          v-model="filterOpen"
          drawer-only
          :state="filters"
          @change="changeFilter"
          @clear="clearFilters"
        />

        <!-- 4 Sutunlu Tam Genislik Urun Listesi -->
        <section v-if="filteredProducts.length" class="mt-6">
          <div class="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
            <CatalogProductCard
              v-for="product in visibleProducts"
              :key="product.id"
              :product="product"
              :favorite="favoritesStore.favoriteIds.includes(product.id)"
              @toggle-favorite="favoritesStore.toggleFavorite"
              @add-to-cart="openQuickView"
            />
          </div>

          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <PaginationBar
              :current-page="currentPage"
              :total-pages="totalPages"
              @update:current-page="setPage"
            />
          </div>
        </section>

        <div v-else class="mt-10">
          <EmptyState title="Ürün bulunamadı" description="Filtreleri değiştirerek tekrar deneyebilirsin." />
        </div>

        <!-- Alt SEO Metin Alani -->
        <section class="mt-14 border-t border-neutral-100 pt-8 text-xs leading-6 text-neutral-600">
          <h2 class="text-sm font-bold text-neutral-950">Trend Sneaker ve Bot Modelleri</h2>
          <p class="mt-2 max-w-5xl">
            Sokak modasının öne çıkan parçaları New Balance 204, 530 ve 9060, Converse Chuck 70, adidas Samba OG ve UGG Classic bot modelleri SuperStep Trend Modeller seçkisinde seni bekliyor.
          </p>
          <p v-if="seoExpanded" class="mt-2 max-w-5xl">
            Her sezona damgasını vuran ikonik silüetler ve sınırlı sayıdaki renk seçenekleriyle günlük stilini bir üst seviyeye taşı.
          </p>
          <button
            type="button"
            class="mt-3 cursor-pointer text-xs font-semibold text-neutral-900 underline underline-offset-4"
            @click="seoExpanded = !seoExpanded"
          >
            {{ seoExpanded ? 'Daha Az Gör' : 'Devamını Gör' }}
          </button>
        </section>
      </template>
    </div>

    <!-- Alt Grup Markalari Seridi -->
    <section class="border-t border-neutral-100 bg-[#f8f8f8]" aria-label="Grup markaları">
      <div class="mx-auto grid max-w-[1660px] grid-cols-1 divide-y divide-neutral-200 px-6 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200 lg:px-8 lg:py-10">
        <RouterLink to="/" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span>
          <p class="mt-3 max-w-[300px] text-[13px] leading-[1.5] text-neutral-800">Spor modasında iz bırakmış markaların sneaker, giyim ve aksesuar seçenekleri!</p>
        </RouterLink>
        <RouterLink to="/superkids" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-9 w-auto object-contain" /></span>
          <p class="mt-3 max-w-[285px] text-[13px] leading-[1.5] text-neutral-800">Favori çocuk markalarının konforlu ve eğlenceli koleksiyonları!</p>
        </RouterLink>
        <RouterLink to="/house-of-superstep" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-baseline gap-1.5"><span class="text-[15px] font-extrabold tracking-tight text-neutral-950">House of</span><span class="text-[26px] font-extrabold tracking-tight text-[#d71920]">SuperStep</span></span>
          <p class="mt-3 max-w-[295px] text-[13px] leading-[1.5] text-neutral-800">Sokak stiline benzersiz dokunuşlar yapacak marka ve ürün yelpazesi!</p>
        </RouterLink>
        <RouterLink to="/heartbeat" class="flex flex-col items-center justify-start px-6 py-4 text-center transition-opacity hover:opacity-80 lg:py-2">
          <span class="flex h-10 items-center gap-2 text-[27px] font-extrabold tracking-tight text-neutral-950">
            <span>HeartBeat</span>
            <svg class="size-7 shrink-0" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 4.5c2.2 0 3.7 1.3 5.2 2.4 1.5 1.1 3.8 1.5 4.3 3.7.5 2.1-.6 4.1-.5 6.1.1 2 1.2 4.1-.4 5.7-1.6 1.5-3.8 1.1-5.8 1.6-2 .5-3.8 1.8-5.8 1.1-2-.7-3.1-2.6-4.7-3.8-1.6-1.2-3.7-2.2-3.8-4.4-.1-2.1 1.4-3.7 2.2-5.6.8-1.9.8-4.2 2.6-5.3 1.8-1.1 4.5-1.5 6.7-1.5Z" fill="#b8c3e8" />
              <circle cx="14.2" cy="14.2" r="5.6" fill="#f8f8f8" />
            </svg>
          </span>
          <p class="mt-3 max-w-[260px] text-[13px] leading-[1.5] text-neutral-800">Performansın kalbi burada atıyor!</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
`
fs.writeFileSync(path.resolve('app/pages/trend-modeller.vue'), trendModellerVue, 'utf8')
console.log('app/pages/trend-modeller.vue olusturuldu.')

// 6) AppHeader.vue -> Yalnizca Trend Modeller linkini /trend-modeller yap (baska hicbir yere dokunma)
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let headerSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')
headerSrc = headerSrc
  .replace("{ label: 'Trend Modeller', to: '/arama?q=yeni' }", "{ label: 'Trend Modeller', to: '/trend-modeller' }")
  .replaceAll("promoTo: '/arama?q=yeni'", "promoTo: '/trend-modeller'")
  .replace("{ label: 'Tüm Trendler', to: '/arama?q=yeni', underline: true }", "{ label: 'Tüm Trendler', to: '/trend-modeller', underline: true }")
fs.writeFileSync(headerPath, headerSrc, 'utf8')
console.log('TAMAM: Yil Sonu Indirimleri (/kampanyalar) ve Trend Modeller (/trend-modeller) birebir kuruldu.')
