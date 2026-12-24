import fs from 'node:fs'
import path from 'node:path'

const catImgDir = path.resolve('public/images/catalog')
const brandImgDir = path.resolve('public/images/brands')
const dataDir = path.resolve('app/data')
fs.mkdirSync(catImgDir, { recursive: true })
fs.mkdirSync(brandImgDir, { recursive: true })
fs.mkdirSync(dataDir, { recursive: true })

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
    .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

async function downloadFile(urls, targetPath, referer = 'https://www.superstep.com.tr/markalar/') {
  const list = Array.isArray(urls) ? urls : [urls]
  let lastErr = ''
  for (const url of list) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Referer: referer,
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

// 1) GIYIM & INDIRIM mega menu gorselleri
const MEGA_IMAGES = [
  { file: 'mega-giyim-erkek.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/886ac883-ef74-4a73-a98b-69f083821709_size384_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/886ac883-ef74-4a73-a98b-69f083821709_size236_cropCenter.jpg'] },
  { file: 'mega-giyim-kadin.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/150e5a35-bbfa-4b71-b1d6-ca6f478024e1_size384_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/150e5a35-bbfa-4b71-b1d6-ca6f478024e1_size236_cropCenter.jpg'] },
  { file: 'mega-giyim-markalar.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/1fde670c-de0f-47c4-89b2-9a1e78856b8e_size384_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/1fde670c-de0f-47c4-89b2-9a1e78856b8e_size236_cropCenter.jpg'] },
  { file: 'mega-giyim-promo.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/e76c4593-3036-43b4-9887-476489d0e404_size384_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/e76c4593-3036-43b4-9887-476489d0e404_size256_cropCenter.jpg'] },
  { file: 'mega-indirim-promo.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/a94f8c60-59d2-40aa-a552-e206e01ae3a6_size384_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/a94f8c60-59d2-40aa-a552-e206e01ae3a6_size256_cropCenter.jpg'] },
]

// 2) 6 One cikan favori marka karti
const FEATURED_BRANDS = [
  { name: 'adidas', slug: 'adidas', file: 'feat-adidas.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/b1727cd1-0bdf-4e64-bd7a-1dd8631ab120_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/b1727cd1-0bdf-4e64-bd7a-1dd8631ab120_size256x256_cropCenter.jpg'] },
  { name: 'Converse', slug: 'converse', file: 'feat-converse.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/efd36395-8877-42e4-b8fa-304ef2208ada_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/efd36395-8877-42e4-b8fa-304ef2208ada_size256x256_cropCenter.jpg'] },
  { name: 'Lacoste', slug: 'lacoste', file: 'feat-lacoste.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/e3f573e5-5a62-4325-9989-5029270d9995_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/e3f573e5-5a62-4325-9989-5029270d9995_size256x256_cropCenter.jpg'] },
  { name: 'New Balance', slug: 'new-balance', file: 'feat-new-balance.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/02094625-a418-4c2d-9d39-28e5971f076a_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/02094625-a418-4c2d-9d39-28e5971f076a_size256x256_cropCenter.jpg'] },
  { name: 'Nike', slug: 'nike', file: 'feat-nike.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/9deee700-5780-4d4b-996a-a72eb5a7ea61_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/9deee700-5780-4d4b-996a-a72eb5a7ea61_size256x256_cropCenter.jpg'] },
  { name: 'Puma', slug: 'puma', file: 'feat-puma.jpg', urls: ['https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/ecf94c0a-aa0f-4a91-af86-cf4809894736_size512x512_cropCenter.jpg', 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/09/28/ecf94c0a-aa0f-4a91-af86-cf4809894736_size256x256_cropCenter.jpg'] },
]

// 3) 68 gercek marka ve logolari
const ALL_BRANDS = [
  { name: 'adidas', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/35b8562b-023a-4300-b34b-ae926a1c5038_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Alpha Industries', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/e7f01878-6f7a-455a-8b31-8546d4a43831_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'Anta', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/05/27/744e8b3d-4b7c-49fa-a7ff-4d452fc69aa0_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Asics', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/85de4110-203b-4d39-9684-06098f8ad277_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Bearbrick', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/09/15/12aed8d8-c983-4889-9116-4afb25682395_size96x96_cropCenter.png', tags: ['#Aksesuar', '#Bearbrick'] },
  { name: 'Birkenstock', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/f8aa37c3-bcc1-4dc1-8db5-b9e5a295cda7_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Brooks', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/13/cbe54e74-eeb5-45e8-8f7e-50f82b938066_size96x96_cropCenter.png', tags: [] },
  { name: 'Calvin Klein', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/d07e0a8e-9dc4-47ad-a9b4-f1a84008fc0b_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'CAT', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/10/17/159baef6-2659-41d4-8693-7f93052b64bf_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Champion', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/cc2dd2d9-ff67-492b-a10a-a67b62fb1a47_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'Columbia', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/12/15/bf879e25-e0b1-4660-8382-6d449318c246_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Converse', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/fef67449-fadb-4728-8645-c6e6dc8f5e7b_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Crep Protect', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/07/30/d2c9ea27-b153-4357-82e2-d80bd7f24280_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Crocs', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/b2ceca24-6758-43a2-9f29-7fcb8395d82f_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Aksesuar'] },
  { name: 'Dickies', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/05/06/7d1f3981-7203-4bc5-8b00-343dd5f01753_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'EA7', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/06/24/7137ab9f-67b4-44ed-9f8d-b5b78c8982ac_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim'] },
  { name: 'Eastpak', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/25/a063f582-404e-48a2-a093-74eac3f2f8e6_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Ecko', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/07/30/cc4825d3-c26d-4949-b914-4238c0063129_size96x96_cropCenter.png', tags: ['#Ecko'] },
  { name: 'Emu Australia', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/09/30/19e7d79a-8ab4-4696-b884-96cff7c2e3e0_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Everlast', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/10/22/7f1bf788-d7ea-44a3-a411-5ac270b21ff4_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Funko', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/deb434f7-09c5-4c6e-9403-67f1ebc17062_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Gap', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/07/17/0b6d60ce-5a00-41b5-aaa6-6f2934cacf18_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Goorin Bros', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/a2dfa189-affc-4eed-a59f-20fe43959064_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Gramicci', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/08/15/e3329062-39d8-4c9c-a1ff-44fcdbbf869d_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Havaianas', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/07/10/58063d3b-67dd-4e70-bfb8-24e125732a03_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Herschel', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/05/06/3ceeb5be-c85f-4dfe-a12c-7573932bc77c_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Hoka', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/06/30/f8423b0d-c39f-48a6-8205-4926f399c3ad_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'HUF', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/bb456b84-b52a-4796-9dd5-e666a22d40aa_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'Hugo', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/12/19/248e713e-af9a-4af8-b872-95c6313a5ad8_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Hunter', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/10/20/a416f666-9aac-47d1-a438-fcb29dd7b548_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Igor', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/28940a70-feea-47b4-a64b-7051a7c09d4e_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Jack Wolfskin', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/13/f1a8e9d4-0eed-4c2e-bf57-d4b70daf71a7_size96x96_cropCenter.png', tags: [] },
  { name: 'Jordan', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/07/30/cede5fd6-19b0-431d-9537-265b7184a27b_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Karl Kani', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/41e5539e-10e0-4fb2-b992-9575c2b10915_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Lacoste', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/05/06/bd4f9ff9-600d-4e46-ac82-a8896b0d4ac7_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Les Benjamins', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/04/01/29963a24-968f-4ad8-a97b-35603be7f4ef_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'Loci', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/09/01/eeaf4604-12b4-40ef-b7f1-ea66e78d85ed_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Market', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/13eb0bee-2452-4d6b-83ac-3b718a4799d0_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'McFarlane', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/01/27/fce94b52-9f26-4c4d-8361-e2fc59b36f16_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Merrell', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/02/03/7bcc1953-f7d5-4f6e-ad28-6c689e3fa25b_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Mizuno', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/08/13/b83baa30-80bf-4a3b-8bf5-166ce70db874_size96x96_cropCenter.png', tags: [] },
  { name: 'Napapijri', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/87711d09-756a-470c-971c-e99867bf3d39_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Nautica', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/b0b0f70e-1010-471e-8243-e633ec08430c_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'New Balance', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/7def79e4-9404-4eb1-bbd2-672ef1ac15da_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'New Era', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/fa20038b-caa1-4119-b7cd-23330634f68f_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Nike', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/d81e1d25-3050-4596-9d41-6318fbdb45f7_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'On', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/12/12/bffb9db5-6a31-41c1-83a7-d5a75b525289_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Primitive', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/16999146-7008-4812-98ec-e37d170ebf3c_size96x96_cropCenter.png', tags: ['#Aksesuar', '#Giyim'] },
  { name: 'Puma', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/051260ba-b6e1-4578-968e-4fb363fa9e8f_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Reebok', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/5882c389-9269-41d0-9e26-adb454ef0786_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim'] },
  { name: 'Ripndip', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/08/06/ac01b346-3531-4890-9ecb-0e22d421fae8_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Salomon', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/55c55682-1602-4a90-934a-e6afba9ec32d_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Saucony', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/02/12/aba8f0b1-344e-475c-9392-0d656f56aa9a_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Skechers', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/26/b8e95330-8470-4a2a-8db0-edc800399b86_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim'] },
  { name: 'Slipstop', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/0212c48a-634b-4c1d-afeb-be32481937fe_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim'] },
  { name: 'Stanley', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/05/29/a56536cb-223c-4a05-97f1-c0aab0c71a4a_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'Story of Angels', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/12/27/c075eb3f-5d91-4b64-9b04-811bfeda9579_size96x96_cropCenter.png', tags: ['#Giyim'] },
  { name: 'Sunnylife', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2025/07/09/63c42d0b-4070-4ec0-b7e7-fffc5a44d47e_size96x96_cropCenter.png', tags: ['#Aksesuar'] },
  { name: 'The Hundreds', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/8ad9b565-e546-4282-a026-f5973ad002ad_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'The North Face', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/b73c2f3d-f339-4a38-b8be-469b4909f8d6_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Timberland', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/facbc408-0638-40ff-9247-ef50d1b186a7_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Tommy Hilfiger', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/b64a96c9-5ea1-4de3-98cb-8205cd32c835_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'UCLA', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/44268250-8076-48d0-aada-015bf0a734da_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'UGG', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/8c9ca05d-3a4b-4d20-a7cd-4ce1522d8b80_size96x96_cropCenter.png', tags: ['#Ayakkabı'] },
  { name: 'Under Armour', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/b07f9307-be11-4b0f-805c-99a7c078290d_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'UNITED4', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/03/08/c18d3cb2-570a-4eaa-9f09-e1fdcee2f85e_size96x96_cropCenter.png', tags: ['#Giyim', '#Aksesuar'] },
  { name: 'Vans', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2024/01/31/2dbb2fc8-c847-429c-ba40-b43583ecd95b_size96x96_cropCenter.png', tags: ['#Ayakkabı', '#Giyim', '#Aksesuar'] },
  { name: 'Veja', logo: 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/07/30/d910ee95-c5b7-437e-be53-c537e2503c78_size96x96_cropCenter.png', tags: ['#VEJA'] },
]

// 4) 19 yeni + 1 mevcut (Nike Tech Fleece) = 20 Giyim Koleksiyonu urunu
const GIYIM_ITEMS = [
  { giyimOrder: 1, slug: 'nike-sportswear-club-puffer-kadin-siyah-mont', file: 'giyim-1-nike-club-puffer-siyah.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Mont', categorySlug: 'mont', name: 'Nike Sportswear Club Puffer Kadın Siyah Günlük Mont', originalPrice: 6899, price: 6899, discountRate: 0, cartDiscountRate: 40, lowestPrice10Days: false, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76827787/23e51718-fb84-4cd3-b80b-5e041a308822_size640x640_cropCenter.jpg' },
  { giyimOrder: 2, slug: 'nike-sportswear-classic-puffer-kadin-bej-ceket', file: 'giyim-2-nike-classic-puffer-bej.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Mont', categorySlug: 'mont', name: 'Nike Sportswear Classic Puffer Kadın Bej Ceket', originalPrice: 7199, price: 7199, discountRate: 0, cartDiscountRate: 40, lowestPrice10Days: false, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78376933/3ea92612-7770-44c3-93b2-bd733860754d_size640x640_cropCenter.jpg' },
  { giyimOrder: 3, slug: 'nike-form-dri-fit-erkek-yesil-esofman-alti', file: 'giyim-3-nike-form-yesil.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Erkek', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Form Dri-FIT Erkek Yeşil Eşofman Altı', originalPrice: 3899, price: 2729, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 5, rating: 1.0, reviewCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/03/79956483/2eb4bfbc-68ea-47fe-ab6a-84c79746f92d_size640x640_cropCenter.jpg' },
  { giyimOrder: 4, slug: 'nike-strike-dri-fit-erkek-siyah-esofman-alti', file: 'giyim-4-nike-strike-siyah.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Erkek', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Strike Dri-Fit Erkek Siyah Futbol Eşofman Altı', originalPrice: 3299, price: 2309, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/01/78266710/b6050c2e-17d4-4cac-bb2a-23af878f7c3d_size640x640_cropCenter.jpg' },
  { giyimOrder: 5, slug: 'nike-tempo-dri-fit-ss-top-kadin-pembe-tshirt', file: 'giyim-5-nike-tempo-pembe.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Tempo Dri-FIT Ss Top Kadın Pembe Koşu T-Shirt', originalPrice: 2099, price: 1469, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 6, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83094082/c993a067-678c-468c-8e07-01e74404b745_size640x640_cropCenter.jpg' },
  { giyimOrder: 6, slug: 'nike-sportswear-kadin-pembe-tshirt', file: 'giyim-6-nike-sw-pembe.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Sportswear Kadın Pembe T-Shirt', originalPrice: 1649, price: 1154, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 3, rating: 5.0, reviewCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78376747/ab79fd54-fe0d-4660-ac6d-0e3c150f01db_size640x640_cropCenter.jpg' },
  { giyimOrder: 7, slug: 'nike-dri-fit-one-classic-kadin-beyaz-tshirt', file: 'giyim-7-nike-one-classic-beyaz.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Dri-FIT One Classic Kadın Beyaz Antrenman T-Shirt', originalPrice: 2099, price: 1469, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 6, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83093826/3dcda1fe-ba8d-48a7-a075-7f6346197eb5_size640x640_cropCenter.jpg' },
  { giyimOrder: 8, slug: 'nike-form-erkek-haki-esofman-alti', file: 'giyim-8-nike-form-haki.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Erkek', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Form Erkek Haki Antrenman Eşofman Altı', originalPrice: 3899, price: 2729, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 5, rating: 1.0, reviewCount: 1, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/03/79955488/ff368783-a431-403e-923f-e745c15126e8_size640x640_cropCenter.jpg' },
  { giyimOrder: 9, slug: 'nike-sportswear-chill-knit-kadin-turuncu-tshirt', file: 'giyim-9-nike-chill-turuncu.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Sportswear Chill Knit Kadın Turuncu T-Shirt', originalPrice: 1799, price: 1259, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 5, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78384310/40167cfc-b542-4367-87c5-1ea47ec84d95_size640x640_cropCenter.jpg' },
  { giyimOrder: 10, slug: 'nike-pro-dri-fit-french-terry-kadin-pembe-sweatshirt', file: 'giyim-10-nike-pro-pembe-sweat.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Sweatshirt', categorySlug: 'sweatshirt', name: 'Nike Pro Dri-FIT French-Terry Kadın Pembe Antrenman Sweatshirt', originalPrice: 3599, price: 2519, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 2, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83093875/ab4217c4-8752-4afc-970e-89ab0a2aacc4_size640x640_cropCenter.jpg' },
  { giyimOrder: 11, slug: 'nike-one-classic-twist-kadin-siyah-tshirt', file: 'giyim-11-nike-twist-siyah.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike One Classic Twist Kadın Siyah Antrenman T-Shirt', originalPrice: 1949, price: 1364, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 1, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83088921/f504e817-549f-4b26-b318-4c9634b3c89a_size640x640_cropCenter.jpg' },
  { giyimOrder: 12, slug: 'nike-dri-fit-uv-nanoknit-erkek-kahverengi-sweatshirt', file: 'giyim-12-nike-nanoknit-kahve.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Erkek', category: 'Sweatshirt', categorySlug: 'sweatshirt', name: 'Nike Dri-FIT UV Primary NanoKnit Po Ho Erkek Kahverengi Sweatshirt', originalPrice: 4799, price: 3359, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83094802/e175849e-d884-4937-b950-94588cbc5dde_size640x640_cropCenter.jpg' },
  { giyimOrder: 13, slug: 'under-armour-tech-play-up-kadin-siyah-sort', file: 'giyim-13-ua-tech-sort.jpg', brand: 'Under Armour', brandSlug: 'under-armour', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Under Armour Tech Play Up Kadın Siyah Antrenman Şortu', originalPrice: 2190, price: 1314, discountRate: 40, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78985763/97e4e577-7d4a-4382-bade-dcf1bfcfb11f_size640x640_cropCenter.jpg' },
  { giyimOrder: 14, slug: 'nike-tempo-kadin-siyah-kosu-sortu', file: 'giyim-14-nike-tempo-sort.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Tempo Kadın Siyah Koşu Şortu', originalPrice: 1949, price: 1364, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/23/78980292/4ed7a82e-4d2b-4157-8561-77d3e46f59b0_size640x640_cropCenter.jpg' },
  { giyimOrder: 15, slug: 'nike-tempo-dri-fit-mr-3-kadin-siyah-sort', file: 'giyim-15-nike-tempo-mr3-sort.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Tempo Dri-FIT Mr 3 Kadın Siyah Koşu Şort', originalPrice: 2099, price: 1469, discountRate: 30, cartDiscountRate: 15, lowestPrice10Days: true, colorCount: 3, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83093792/68159e29-08b3-4b45-a460-2039270a9b9b_size640x640_cropCenter.jpg' },
  { giyimOrder: 16, slug: 'nike-sportswear-erkek-beyaz-tshirt', file: 'giyim-16-nike-sw-beyaz.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Erkek', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Sportswear Erkek Beyaz T-Shirt', originalPrice: 1549, price: 1084, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 2, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78382164/ffda8beb-e470-485e-a4d4-51be0838e623_size640x640_cropCenter.jpg' },
  { giyimOrder: 17, slug: 'nike-sportswear-chill-knit-kadin-mor-tshirt', file: 'giyim-17-nike-chill-mor.jpg', brand: 'Nike', brandSlug: 'nike', gender: 'Kadın', category: 'Giyim', categorySlug: 'giyim', name: 'Nike Sportswear Chill Knit Kadın Mor T-Shirt', originalPrice: 1799, price: 1259, discountRate: 30, cartDiscountRate: 30, lowestPrice10Days: true, colorCount: 5, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78387357/3dc55662-7a4b-4c8a-a586-398cf8194d15_size640x640_cropCenter.jpg' },
  { giyimOrder: 18, slug: 'tnf-quest-kapusonlu-erkek-gri-mont', file: 'giyim-18-tnf-quest-gri.jpg', brand: 'The North Face', brandSlug: 'the-north-face', gender: 'Erkek', category: 'Mont', categorySlug: 'mont', name: 'The North Face Quest Kapüşonlu Erkek Gri Mont', originalPrice: 8499, price: 8499, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/25/75691605/ed1275d6-9209-452f-aea1-873929191a65_size640x640_cropCenter.jpg' },
  { giyimOrder: 19, slug: 'tnf-quest-izolasyonlu-erkek-siyah-mont', file: 'giyim-19-tnf-quest-siyah.jpg', brand: 'The North Face', brandSlug: 'the-north-face', gender: 'Erkek', category: 'Mont', categorySlug: 'mont', name: 'The North Face Quest İzolasyonlu Erkek Siyah Mont', originalPrice: 11999, price: 11999, discountRate: 0, cartDiscountRate: 0, lowestPrice10Days: false, colorCount: 1, rating: 0, reviewCount: 0, url: 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/12/09/76518911/ef45b74b-8bb3-47d8-994c-04576f5a2666_size640x640_cropCenter.jpg' },
]

// Tum indirmeleri paralel (10'lu havuz) calistir
await runPool(MEGA_IMAGES, 5, (m) => downloadFile(m.urls, path.join(catImgDir, m.file)))
await runPool(FEATURED_BRANDS, 6, (b) => downloadFile(b.urls, path.join(brandImgDir, b.file)))
await runPool(ALL_BRANDS, 10, (b) => downloadFile(b.logo, path.join(brandImgDir, `logo-${slugify(b.name)}.png`)))
await runPool(GIYIM_ITEMS, 10, (g) => downloadFile(g.url, path.join(catImgDir, g.file), 'https://www.superstep.com.tr/tum-giyim-urunleri/'))
console.log('5 mega gorsel, 6 favori marka, 68 marka logosu ve 19 giyim urun gorseli indirildi.')

// 5) app/data/brandsDirectory.ts olustur
const brandsTs = `export interface FeaturedBrandItem {
  name: string
  slug: string
  image: string
}

export interface DirectoryBrandItem {
  name: string
  slug: string
  logo: string
  tags: string[]
}

export const featuredBrands: FeaturedBrandItem[] = ${JSON.stringify(
  FEATURED_BRANDS.map((b) => ({ name: b.name, slug: b.slug, image: `/images/brands/${b.file}` })),
  null,
  2
)}

export const directoryBrands: DirectoryBrandItem[] = ${JSON.stringify(
  ALL_BRANDS.map((b) => ({
    name: b.name,
    slug: slugify(b.name),
    logo: `/images/brands/logo-${slugify(b.name)}.png`,
    tags: b.tags,
  })),
  null,
  2
)}
`
fs.writeFileSync(path.join(dataDir, 'brandsDirectory.ts'), brandsTs, 'utf8')

// 6) products.json -> Yeni 19 giyim urununu en sona ekle (Kadin ve Erkek siralari bozulmaz), Nike Tech Fleece'e giyimOrder: 20 ver
const productsPath = path.resolve('server-api/data/products.json')
const raw = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const list = Array.isArray(raw) ? raw : raw.products
const tpl = list.find((p) => p.category === 'Giyim' || p.category === 'Mont') || list[0]

const palette = [
  { name: 'Siyah', hex: '#111827' },
  { name: 'Beyaz', hex: '#f3f4f6' },
  { name: 'Bej', hex: '#d6c7b2' },
  { name: 'Pembe', hex: '#f472b6' },
  { name: 'Yeşil', hex: '#4d7c0f' },
  { name: 'Gri', hex: '#6b7280' },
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

for (const p of list) {
  if (p.slug === 'nike-tech-fleece-erkek-siyah-sweatshirt') {
    p.giyimOrder = 20
  }
}

const newSlugs = new Set(GIYIM_ITEMS.map((i) => i.slug))
const kept = list.filter((p) => !newSlugs.has(p.slug))
const isNumericId = typeof tpl.id === 'number'
let nextId = isNumericId ? Math.max(...list.map((p) => Number(p.id) || 0)) + 1 : 0

const clothingSizes = [
  { size: 'XS', stock: 6 },
  { size: 'S', stock: 12 },
  { size: 'M', stock: 15 },
  { size: 'L', stock: 11 },
  { size: 'XL', stock: 7 },
]

const added = GIYIM_ITEMS.map((item, idx) => ({
  ...tpl,
  id: isNumericId ? nextId++ : `giyim-real-${idx + 1}`,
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
  cartDiscountNoEk: true,
  lowestPrice10Days: item.lowestPrice10Days,
  isBestseller: false,
  isFeatured: true,
  isNew: false,
  rating: item.rating,
  reviewCount: item.reviewCount,
  giyimOrder: item.giyimOrder,
  sizes: Array.isArray(tpl.sizes) && tpl.sizes[0] && typeof tpl.sizes[0] === 'object' ? clothingSizes : ['S', 'M', 'L', 'XL'],
  images: buildImages(`/images/catalog/${item.file}`, item.name),
  colors: buildColors(item.colorCount),
}))

const updated = [...kept, ...added]
fs.writeFileSync(
  productsPath,
  JSON.stringify(Array.isArray(raw) ? updated : { ...raw, products: updated }, null, 2),
  'utf8'
)
console.log('products.json guncellendi (19 yeni giyim urunu eklendi, Kadin/Erkek siralari korundu).')

// 7) CatalogProductCard.vue -> cartDiscountNoEk destegi (Giyim kartlari "SEPETTE %15 INDIRIM" yazar)
const cardPath = path.resolve('app/components/molecules/CatalogProductCard.vue')
let cardSrc = fs.readFileSync(cardPath, 'utf8').replace(/\r\n/g, '\n')
if (!cardSrc.includes('cartDiscountNoEk')) {
  cardSrc = cardSrc.replace(
    '  cartDiscountRate?: number\n',
    '  cartDiscountRate?: number\n  cartDiscountNoEk?: boolean\n'
  )
  cardSrc = cardSrc.replace(
    '{{ product.discountRate ? `SEPETTE EK %${cartDiscountRate} İNDİRİM :` : `SEPETTE %${cartDiscountRate} İNDİRİM :` }}',
    '{{ product.discountRate && !ext.cartDiscountNoEk ? `SEPETTE EK %${cartDiscountRate} İNDİRİM :` : `SEPETTE %${cartDiscountRate} İNDİRİM :` }}'
  )
  fs.writeFileSync(cardPath, cardSrc, 'utf8')
}

// 8) app/pages/markalar.vue -> Birebir Markalar sayfasi
const markalarVue = `<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { directoryBrands, featuredBrands, type DirectoryBrandItem } from '../data/brandsDirectory'
import { useProductStore } from '../stores/productsStore'
import { applyPageSeo } from '../composables/useSeo'

const route = useRoute()
const productStore = useProductStore()
const searchQuery = ref<string>('')
const selectedLetter = ref<string>('')

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

applyPageSeo({
  title: 'Markalar | SuperStep',
  description: 'Dünyaca ünlü markaların en trend sneaker, giyim ve aksesuar modellerini SuperStep Markalar sayfasında keşfet.',
  ogTitle: 'Markalar | SuperStep',
  ogDescription: 'SuperStep ile her adımında fark edilir ol!',
})

const availableLetters = computed<Set<string>>(
  () => new Set(directoryBrands.map((b) => b.name.charAt(0).toUpperCase()))
)

const filteredBrands = computed<DirectoryBrandItem[]>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return directoryBrands.filter((brand) => {
    if (selectedLetter.value && brand.name.charAt(0).toUpperCase() !== selectedLetter.value) {
      return false
    }
    if (!q) return true
    return (
      brand.name.toLowerCase().includes(q) ||
      brand.tags.some((t) => t.toLowerCase().includes(q))
    )
  })
})

const groupedBrands = computed<Array<{ letter: string; items: DirectoryBrandItem[] }>>(() => {
  const map = new Map<string, DirectoryBrandItem[]>()
  for (const brand of filteredBrands.value) {
    const letter = brand.name.charAt(0).toUpperCase()
    const bucket = map.get(letter) ?? []
    bucket.push(brand)
    map.set(letter, bucket)
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([letter, items]) => ({ letter, items }))
})

const catalogBrandSlugs = computed<Set<string>>(
  () =>
    new Set(
      productStore.products.flatMap((p) => {
        const list = [p.brand.toLowerCase()]
        if ('brandSlug' in p && typeof (p as { brandSlug?: string }).brandSlug === 'string') {
          list.push(((p as { brandSlug?: string }).brandSlug || '').toLowerCase())
        }
        return list
      })
    )
)

function brandHref(brand: { name: string; slug: string }): string {
  if (
    catalogBrandSlugs.value.has(brand.slug.toLowerCase()) ||
    catalogBrandSlugs.value.has(brand.name.toLowerCase())
  ) {
    return \`/marka/\${brand.slug}\`
  }
  return \`/arama?q=\${encodeURIComponent(brand.name)}\`
}

function tagHref(tag: string, brand: DirectoryBrandItem): string {
  const t = tag.toLowerCase()
  if (t.includes('ayakkab')) return '/kategori/sneaker'
  if (t.includes('giyim')) return '/kategori/giyim'
  if (t.includes('aksesuar')) return '/kategori/canta'
  return brandHref(brand)
}

function jumpToLetter(letter: string): void {
  if (!availableLetters.value.has(letter)) return
  selectedLetter.value = ''
  searchQuery.value = ''
  const target = document.getElementById(\`brand-letter-\${letter}\`)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

onMounted(async (): Promise<void> => {
  if (productStore.products.length === 0) await productStore.loadProducts()
  const qLetter = typeof route.query.letter === 'string' ? route.query.letter.toUpperCase() : ''
  if (qLetter && availableLetters.value.has(qLetter)) {
    setTimeout(() => jumpToLetter(qLetter), 120)
  }
})
</script>

<template>
  <div class="bg-white">
    <div class="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-8">
      <!-- Ust Gri Arama & A-Z Hero Karti -->
      <section class="rounded-md bg-[#f5f5f5] px-6 py-12 text-center sm:py-16">
        <h1 class="text-[22px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
          SuperStep ile her adımında fark edilir ol!
        </h1>
        <p class="mt-2 text-xs text-neutral-600 sm:text-[13.5px]">
          Dünyaca ünlü markaların en trend modelleri ile tarzını konuştur, sınırları aş.
        </p>

        <div class="mx-auto mt-6 max-w-[330px]">
          <label class="relative flex items-center">
            <Search :size="17" class="pointer-events-none absolute left-3.5 text-neutral-600" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Aramak istediğin markayı yaz"
              class="h-11 w-full rounded-md border border-neutral-400 bg-white pl-10 pr-4 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none sm:text-[13px]"
            />
          </label>
        </div>

        <div class="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <button
            v-for="letter in alphabet"
            :key="letter"
            type="button"
            :disabled="!availableLetters.has(letter)"
            class="grid size-8 place-items-center rounded-full border text-xs font-medium transition-colors"
            :class="
              availableLetters.has(letter)
                ? 'cursor-pointer border-neutral-200 bg-white text-neutral-800 hover:border-black hover:bg-black hover:text-white'
                : 'cursor-default border-neutral-100 bg-transparent text-neutral-300'
            "
            @click="jumpToLetter(letter)"
          >
            {{ letter }}
          </button>
        </div>
      </section>

      <!-- One Cikan Favori Markalar (6 Kart) -->
      <section v-if="!searchQuery.trim()" class="mt-12">
        <h2 class="text-[20px] font-bold tracking-tight text-neutral-950">
          Öne çıkan favori markalar
        </h2>
        <div class="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <RouterLink
            v-for="brand in featuredBrands"
            :key="brand.slug"
            :to="brandHref(brand)"
            class="group block aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100"
          >
            <img
              :src="brand.image"
              :alt="brand.name"
              class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </RouterLink>
        </div>
      </section>

      <!-- Tum Markalar (Alfabetik 2 Sutunlu Kartlar) -->
      <section class="mt-14">
        <h2 class="text-[20px] font-bold tracking-tight text-neutral-950">
          Tüm markalar
        </h2>

        <div v-if="groupedBrands.length" class="mt-7 space-y-10">
          <div
            v-for="group in groupedBrands"
            :id="\`brand-letter-\${group.letter}\`"
            :key="group.letter"
            class="flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:items-start sm:gap-8"
          >
            <div class="w-10 shrink-0 pt-2 text-[28px] font-bold leading-none text-neutral-950 sm:w-12 sm:pt-4">
              {{ group.letter }}
            </div>

            <div class="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
              <div
                v-for="brand in group.items"
                :key="brand.name"
                class="flex items-center gap-4 rounded-md bg-[#f5f5f5] px-5 py-4 transition-colors hover:bg-[#efefef]"
              >
                <RouterLink
                  :to="brandHref(brand)"
                  class="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-2 shadow-2xs"
                >
                  <img
                    :src="brand.logo"
                    :alt="brand.name"
                    class="size-full object-contain"
                  />
                </RouterLink>

                <div class="min-w-0">
                  <RouterLink
                    :to="brandHref(brand)"
                    class="block text-sm font-bold text-neutral-950 hover:underline"
                  >
                    {{ brand.name }}
                  </RouterLink>
                  <div v-if="brand.tags.length" class="mt-2 flex flex-wrap items-center gap-1.5">
                    <RouterLink
                      v-for="tag in brand.tags"
                      :key="tag"
                      :to="tagHref(tag, brand)"
                      class="rounded-full border border-neutral-200 bg-white px-3 py-0.5 text-[11px] font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                    >
                      {{ tag }}
                    </RouterLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p v-else class="mt-8 text-sm text-neutral-500">
          Aramana uygun marka bulunamadı.
        </p>
      </section>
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
fs.writeFileSync(path.resolve('app/pages/markalar.vue'), markalarVue, 'utf8')
console.log('app/pages/markalar.vue olusturuldu.')

// 9) app/pages/kategori/[slug].vue -> Yalnizca slug === 'giyim' icin Giyim Koleksiyonu destegi ekle
const catPath = path.resolve('app/pages/kategori/[slug].vue')
let catSrc = fs.readFileSync(catPath, 'utf8').replace(/\r\n/g, '\n')

if (!catSrc.includes("slug.value === 'giyim'")) {
  catSrc = catSrc.replace(
    'type KidsProduct = Product & {\n  kidsGroups?: string[]\n  kizOrder?: number\n  erkekOrder?: number\n}',
    `type KidsProduct = Product & {
  kidsGroups?: string[]
  kizOrder?: number
  erkekOrder?: number
  giyimOrder?: number
}`
  )

  catSrc = catSrc.replace(
    '    const gender = genderBySlug[slug.value]',
    `    if (slug.value === 'giyim') {
      const [response] = await Promise.all([
        api.getProducts({ limit: 300 }),
        productStore.loadProducts(),
      ])
      const allItems = response.data as KidsProduct[]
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
  )

  catSrc = catSrc.replace(
    'if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && activeCategoryFilterCount.value > 0 && productStore.products.length)',
    "if (!genderBySlug[slug.value] && !kidsSubgroupMeta[slug.value] && slug.value !== 'giyim' && activeCategoryFilterCount.value > 0 && productStore.products.length)"
  )

  catSrc = catSrc.replace(
    '<h1 class="mt-3 text-lg font-extrabold uppercase tracking-tight text-neutral-950 sm:text-[20px]">',
    '<h1 class="mt-3 text-lg font-extrabold tracking-tight text-neutral-950 sm:text-[20px]" :class="slug === \'giyim\' ? \'\' : \'uppercase\'">'
  )

  catSrc = catSrc.replace(
    '<div v-else-if="!isKidsSubgroup" class="mt-5 flex flex-wrap items-center gap-2.5">',
    '<div v-else-if="!isKidsSubgroup && slug !== \'giyim\'" class="mt-5 flex flex-wrap items-center gap-2.5">'
  )

  fs.writeFileSync(catPath, catSrc, 'utf8')
  console.log('app/pages/kategori/[slug].vue Giyim Koleksiyonu icin guncellendi.')
}

// 10) app/components/organisms/AppHeader.vue -> Yalnizca SuperStep GIYIM, MARKALAR, INDIRIM panelleri ve /markalar linki
const headerPath = path.resolve('app/components/organisms/AppHeader.vue')
let headerSrc = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n')

headerSrc = headerSrc.replace(
  "layout?: 'columns' | 'brands'",
  "layout?: 'columns' | 'brands' | 'superstep-brands'"
)

headerSrc = headerSrc.replace(
  "{ label: 'Markalar', to: '/marka/nike' },",
  "{ label: 'Markalar', to: '/markalar' },"
)

headerSrc = headerSrc.replaceAll(
  "{ label: 'Tüm Markalar', to: '/marka/nike', underline: true }",
  "{ label: 'Tüm Markalar', to: '/markalar', underline: true }"
)

const giyimMegaRe = /  Giyim: \{[\s\S]*?\n  \},\n  Markalar:/
if (!giyimMegaRe.test(headerSrc)) throw new Error('AppHeader.vue Giyim mega blogu bulunamadi')

const giyimMegaNew = `  Giyim: {
    columns: [
      {
        title: 'Erkek Giyim',
        image: '/images/catalog/mega-giyim-erkek.jpg',
        imageTo: '/kategori/giyim',
        links: [
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Kazak', to: '/kategori/giyim' },
          { label: 'T-Shirt', to: '/kategori/giyim' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Kadın Giyim',
        image: '/images/catalog/mega-giyim-kadin.jpg',
        imageTo: '/kategori/giyim',
        links: [
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'T-Shirt', to: '/kategori/giyim' },
          { label: 'Tayt', to: '/kategori/giyim' },
          { label: 'Elbise & Etek', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/catalog/mega-giyim-markalar.jpg',
        imageTo: '/markalar',
        links: [
          { label: 'Nike', to: '/marka/nike' },
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Tüm Markalar', to: '/markalar', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/mega-giyim-promo.jpg',
    promoLabel: 'GİYİM KOLEKSİYONU',
    promoTo: '/kategori/giyim',
    promoHideOverlay: true,
    pills: [
      { label: 'Champion', to: '/arama?q=champion' },
      { label: 'UNITED4', to: '/arama?q=united4' },
      { label: 'Les Benjamins', to: '/arama?q=les+benjamins' },
      { label: 'Market', to: '/arama?q=market' },
    ],
  },
  Markalar:`
headerSrc = headerSrc.replace(giyimMegaRe, giyimMegaNew)

const markalarMegaRe = /  Markalar: \{[\s\S]*?\n  \},\n  İndirim:/
if (!markalarMegaRe.test(headerSrc)) throw new Error('AppHeader.vue Markalar mega blogu bulunamadi')

const markalarMegaNew = `  Markalar: {
    layout: 'superstep-brands',
    columns: [],
    promoImage: '',
    promoLabel: 'Tüm Markalar',
    promoTo: '/markalar',
    promoHideOverlay: true,
    pills: [],
  },
  İndirim:`
headerSrc = headerSrc.replace(markalarMegaRe, markalarMegaNew)

const indirimMegaRe = /  İndirim: \{[\s\S]*?\n  \},\n  'Trend Modeller':/
if (!indirimMegaRe.test(headerSrc)) throw new Error('AppHeader.vue Indirim mega blogu bulunamadi')

const indirimMegaNew = `  İndirim: {
    columns: [
      {
        title: 'Kadın',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/kadin' },
          { label: 'Sandalet & Terlik', to: '/kategori/kadin' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Bot & Outdoor', to: '/kategori/bot' },
          { label: 'Aksesuar', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kampanyalar', underline: true },
        ],
      },
      {
        title: 'Erkek',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/erkek' },
          { label: 'Sandalet & Terlik', to: '/kategori/erkek' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Ceket & Mont', to: '/kategori/mont' },
          { label: 'Bot & Outdoor', to: '/kategori/bot' },
          { label: 'Aksesuar', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kampanyalar', underline: true },
        ],
      },
      {
        title: 'Çocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/superkids' },
          { label: 'Bot & Outdoor', to: '/superkids' },
          { label: 'Sandalet & Terlik', to: '/superkids' },
          { label: 'Sweatshirt & Hoodie', to: '/superkids' },
          { label: 'T-Shirt & Polo', to: '/superkids' },
          { label: 'Eşofman Altı', to: '/superkids' },
          { label: 'Ceket & Mont', to: '/superkids' },
          { label: 'Aksesuar', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kampanyalar', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/mega-indirim-promo.jpg',
    promoLabel: '%50ye Varan İndirim',
    promoTo: '/kampanyalar',
    promoHideOverlay: true,
    pills: [
      { label: 'adidas İndirim', to: '/marka/adidas' },
      { label: 'New Balance İndirim', to: '/marka/new-balance' },
      { label: 'Nike İndirim', to: '/marka/nike' },
    ],
  },
  'Trend Modeller':`
headerSrc = headerSrc.replace(indirimMegaRe, indirimMegaNew)

const superstepBrandColumnsCode = `
const superstepBrandColumns: Array<{ bold?: boolean; items: MegaLink[] }> = [
  {
    bold: true,
    items: [
      { label: 'adidas', to: '/marka/adidas' },
      { label: 'New Balance', to: '/marka/new-balance' },
      { label: 'UGG', to: '/marka/ugg' },
      { label: 'Nike', to: '/marka/nike' },
      { label: 'Vans', to: '/marka/vans' },
      { label: 'Puma', to: '/marka/puma' },
      { label: 'Converse', to: '/marka/converse' },
      { label: 'Lacoste', to: '/marka/lacoste' },
      { label: 'Skechers', to: '/marka/skechers' },
      { label: 'Anta', to: '/arama?q=anta' },
    ],
  },
  {
    items: [
      { label: 'Alpha Industries', to: '/arama?q=alpha+industries' },
      { label: 'Asics', to: '/arama?q=asics' },
      { label: 'Bearbrick', to: '/arama?q=bearbrick' },
      { label: 'Birkenstock', to: '/arama?q=birkenstock' },
      { label: 'Brooks', to: '/arama?q=brooks' },
      { label: 'Calvin Klein', to: '/arama?q=calvin+klein' },
      { label: 'Crep Protect', to: '/arama?q=crep+protect' },
      { label: 'Champion', to: '/arama?q=champion' },
      { label: 'Columbia', to: '/arama?q=columbia' },
      { label: 'Crocs', to: '/arama?q=crocs' },
    ],
  },
  {
    items: [
      { label: 'Dickies', to: '/arama?q=dickies' },
      { label: 'EA7', to: '/arama?q=ea7' },
      { label: 'Eastpak', to: '/arama?q=eastpak' },
      { label: 'Emu', to: '/arama?q=emu' },
      { label: 'Everlast', to: '/arama?q=everlast' },
      { label: 'Funko', to: '/arama?q=funko' },
      { label: 'GAP', to: '/arama?q=gap' },
      { label: 'Goorin Bros', to: '/arama?q=goorin+bros' },
      { label: 'Gramicci', to: '/arama?q=gramicci' },
      { label: 'Havaianas', to: '/arama?q=havaianas' },
    ],
  },
  {
    items: [
      { label: 'Herschel', to: '/arama?q=herschel' },
      { label: 'Hoka', to: '/arama?q=hoka' },
      { label: 'HUF', to: '/arama?q=huf' },
      { label: 'Hugo', to: '/arama?q=hugo' },
      { label: 'Hunter', to: '/arama?q=hunter' },
      { label: 'Igor', to: '/superkids' },
      { label: 'Jordan', to: '/arama?q=jordan' },
      { label: 'Les Benjamins', to: '/arama?q=les+benjamins' },
      { label: 'Market', to: '/arama?q=market' },
      { label: 'Merrell', to: '/arama?q=merrell' },
    ],
  },
  {
    items: [
      { label: 'Mizuno', to: '/arama?q=mizuno' },
      { label: 'Napapijri', to: '/arama?q=napapijri' },
      { label: 'Nautica', to: '/arama?q=nautica' },
      { label: 'New Era', to: '/arama?q=new+era' },
      { label: 'On', to: '/arama?q=on' },
      { label: 'Ripndip', to: '/arama?q=ripndip' },
      { label: 'Primitive', to: '/arama?q=primitive' },
      { label: 'Reebok', to: '/arama?q=reebok' },
      { label: 'Salomon', to: '/marka/salomon' },
      { label: 'Saucony', to: '/arama?q=saucony' },
    ],
  },
  {
    items: [
      { label: 'Slipstop', to: '/arama?q=slipstop' },
      { label: 'Stanley', to: '/arama?q=stanley' },
      { label: 'Sunnylife', to: '/arama?q=sunnylife' },
      { label: 'The Hundreds', to: '/arama?q=the+hundreds' },
      { label: 'The North Face', to: '/marka/the-north-face' },
      { label: 'Timberland', to: '/marka/timberland' },
      { label: 'Tommy Hilfiger', to: '/arama?q=tommy+hilfiger' },
      { label: 'UCLA', to: '/arama?q=ucla' },
      { label: 'Under Armour', to: '/arama?q=under+armour' },
      { label: 'UNITED4', to: '/arama?q=united4' },
    ],
  },
  {
    items: [
      { label: 'Veja', to: '/arama?q=veja' },
    ],
  },
]
`

if (!headerSrc.includes('const superstepBrandColumns')) {
  headerSrc = headerSrc.replace(
    'const kidsBrandColumns: MegaLink[][] = [',
    `${superstepBrandColumnsCode}\nconst kidsBrandColumns: MegaLink[][] = [`
  )
}

if (!headerSrc.includes("activeMega.layout === 'superstep-brands'")) {
  headerSrc = headerSrc.replace(
    `        <!-- MARKALAR ozel gorunumu (SuperKids) -->
        <template v-if="activeMega.layout === 'brands'">`,
    `        <!-- MARKALAR 7 sutunlu gorunumu (SuperStep) -->
        <template v-if="activeMega.layout === 'superstep-brands'">
          <div class="mx-auto max-w-[1440px] px-8 pb-8 pt-8">
            <h3 class="text-[14px] font-bold text-neutral-950">Tüm Markalar</h3>
            <div class="mt-4 grid grid-cols-7 gap-x-6">
              <ul v-for="(col, colIdx) in superstepBrandColumns" :key="colIdx" class="space-y-2.5">
                <li v-for="item in col.items" :key="item.label">
                  <RouterLink
                    :to="item.to"
                    class="text-[12.5px] leading-5 text-neutral-800 transition-colors hover:text-black hover:underline"
                    :class="col.bold ? 'font-bold text-neutral-950' : ''"
                    @click="closeMegaNow"
                  >
                    {{ item.label }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>

          <div class="border-t border-neutral-100 bg-white">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-8 py-4">
              <span class="mr-3 text-xs font-medium text-neutral-800">Superstep Markalarımız</span>
              <RouterLink
                v-for="letter in kidsBrandLetters"
                :key="letter"
                :to="mutedBrandLetters.has(letter) ? '/markalar' : \`/markalar?letter=\${letter}\`"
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

        <!-- MARKALAR ozel gorunumu (SuperKids) -->
        <template v-else-if="activeMega.layout === 'brands'">`
  )
}

fs.writeFileSync(headerPath, headerSrc, 'utf8')
console.log('TAMAM: GIYIM, MARKALAR, INDIRIM mega menuleri, Giyim Koleksiyonu ve Markalar sayfasi uygulandi.')
