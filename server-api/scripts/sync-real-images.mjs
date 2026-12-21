import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve('public/images/catalog')
fs.mkdirSync(outDir, { recursive: true })

const IMAGE_SOURCES = {
  // Kategori kapaklari & bannerlar
  'cat-sneaker.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/098c4cbc-9589-4d9b-b047-97c249195e33_size640x640_cropCenter.jpg',
  'cat-bot.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/9434e004-aa77-4462-ba8b-88885910cfa3_size640x640_cropCenter.jpg',
  'cat-esofman.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/bac2091a-6b93-46da-9492-7588d5de586a_size640x640_cropCenter.jpg',
  'cat-sweatshirt.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/f7baff09-ef63-4e89-88d9-e23a6ee060e3_size640x640_cropCenter.jpg',
  'cat-canta.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/2a05c899-d00e-4758-b307-982c67ac7246_size640x640_cropCenter.jpg',
  'cat-bere.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/3e40caf4-d17f-4436-9232-9472bcea56e3_size640x640_cropCenter.jpg',
  'banner-newdrop.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/01/0d297c80-ab71-4f3b-8578-cd5c431095a4_size1920x635_cropCenter.jpg',
  'banner-mont.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/04/8ca1a1e5-fccf-4be1-a448-beedfb2a456d_size1920x635_cropCenter.jpg',
  'banner-yilbasi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/21/7fd13280-058c-4203-bc54-90498ac5dcac_size1920x635_cropCenter.jpg',
  'banner-markalar.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/78c009ba-045e-4b53-aaea-9e10e0c00525_size1920x1180_cropCenter.jpg',
  'banner-kampanyalar.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/b83e051a-59b7-4e0c-9053-934fed1467a6_size1920x1180_cropCenter.jpg',
  'banner-lacoste.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/15/55e220f2-5d59-4000-a792-aeb0329300c1_size1920x317_cropCenter.jpg',

  // Nike
  'nike-af1-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/29/78281629/e061c861-18cf-438b-a524-06a5ac3a0950.jpg',
  'nike-af1-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/29/78281646/efddca87-6e42-40ea-a6d7-50cc909918bb.jpg',
  'nike-af1-yesil.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/29/78282882/f50cc9e0-5e72-426a-b924-d7dfea5dc457.jpg',
  'nike-dunk-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/01/21886188/ffb4954f-db80-4a59-9cb6-3b74610c300b.jpg',
  'nike-dunk-pembe.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/27/78281621/32c339d5-d8ed-4023-99a9-04a210cc4477.jpg',
  'nike-airmax-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/05/13/78064270/3f0965af-acfa-452a-8e89-b06eee052f3c.jpg',
  'nike-airmax-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/12/78303102/6f2df9ce-1498-4564-96e5-f5f84138c021.jpg',
  'nike-v5-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/16/77298320/9de309e9-3804-4ff1-ae59-8ae05f9ac75d.jpg',

  // adidas
  'adidas-samba-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/02/154867/2fbc4572-5bc7-45f7-8c13-b4a9ee0b8224_size640x640_cropCenter.jpg',
  'adidas-samba-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/20/154743/d7629ec7-708d-4f89-88a2-765a9c7e3a46_size640x640_cropCenter.jpg',
  'adidas-samba-kirmizi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278296/aa472af6-ac84-4278-99ff-3ad77bf8a396_size640x640_cropCenter.jpg',
  'adidas-samba-lacivert.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/03/06/51821648/5e00448c-db05-43e9-8f40-46ebeaed2811_size640x640_cropCenter.jpg',
  'adidas-gazelle.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278198/b33ac7c5-f9cf-4ed3-9b49-496c2303d537_size640x640_cropCenter.jpg',
  'adidas-spezial.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/78278275/f5cf785c-abbc-42ab-9a88-327e958b408c_size640x640_cropCenter.jpg',

  // New Balance
  'nb-530-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/24/314256/fc475445-1e66-4e43-a1b7-5a5917a9faf5_size640x640_cropCenter.jpg',
  'nb-530-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/26/5780905/7c03c7dc-9180-4596-baba-2a1d83c5c007_size640x640_cropCenter.jpg',
  'nb-9060-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/5781456/d8a9c46c-9ddd-429b-8a3e-5b32d72920bb_size640x640_cropCenter.jpg',
  'nb-9060-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/798018/17c956bf-9fb2-4b42-9cea-015acb8d4804_size640x640_cropCenter.jpg',
  'nb-9060-bej.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76770528/de7aa541-c5ea-4f99-9bb3-13c531f746f2_size640x640_cropCenter.jpg',
  'nb-1906-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76771535/43a08a5b-e5a3-4a0f-88db-8d986327e5d3_size640x640_cropCenter.jpg',
  'nb-740-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76764826/9c6c7704-2178-4a0d-a49b-ceb5d062b015_size640x640_cropCenter.jpg',
  'nb-740-yesil.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/25/76764860/049a4895-6efd-4522-8cd4-69d35fd2c138_size640x640_cropCenter.jpg',

  // Vans & Converse
  'vans-krem.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/11/77329577/389eb76a-48d9-450d-8cd4-b84fe92efddd_size640x640_cropCenter.jpg',
  'vans-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/26/77329443/f13da94e-c578-48a7-80f4-a4d3ce342f37_size640x640_cropCenter.jpg',
  'vans-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/11/77355446/a9847664-aae7-41f2-b8c7-77bb40d8b6ef_size640x640_cropCenter.jpg',
  'converse-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/27/274867/c95dbbd4-3de2-4649-b3b3-5cfb9f0e4629_size640x640_cropCenter.jpg',
  'converse-krem.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/01/26/309109/6b36fbb5-89a5-4b3b-96e2-dd3a63f2e659_size640x640_cropCenter.jpg',
  'converse-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/04/02/21830682/6b6de407-c2a7-4ffd-9044-11fdfd1fcce7_size640x640_cropCenter.jpg',

  // Puma
  'puma-palermo.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/17/49403166/7fe0c9f1-e24c-4bc8-bfb2-a9ab3b239e17.jpg',
  'puma-speedcat-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/49402851/6a77e9f9-9971-4e77-908a-8ca48a8542ef.jpg',
  'puma-speedcat-kirmizi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/05/49402917/bdd0d213-55aa-42f0-9ea8-258794e13b3d.jpg',
  'puma-speedcat-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/20/76809383/97bc29a6-f2e8-4f8e-af16-23a81692ee89.jpg',
  'puma-capro-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/17/75072885/338f723d-5cfb-4883-bef3-67e60df8d766.jpg',
  'puma-mayze.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/07/23/21896339/eb5c8a00-417b-474f-9438-6c6e8f56a5ca.jpg',

  // Lacoste
  'lacoste-backcourt.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/06/19/73993467/e92dd800-8be1-440b-a463-0a08ac20b3eb.jpg',
  'lacoste-elite-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/24/75793999/13d4dc36-4edc-4d65-b358-1ca49764041d.jpg',
  'lacoste-elite-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/07/78298850/76e0e5be-08b9-4275-98b0-c5d51058a39c.jpg',
  'lacoste-ayakkabi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/09/22/75673091/8309430c-63a7-4d13-9865-11a8c1b8bd88.jpg',

  // Salomon & Skechers
  'salomon-genesis.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76816922/c4c0808f-8309-4be3-90f9-661cc04d3f13.jpg',
  'salomon-pulsar.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76810434/9cb47ba5-2813-491b-9770-09e4ad25491f.jpg',
  'salomon-spectur.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/09/75803691/43018bb0-ba59-4f93-82ac-69f2d06fa014.jpg',
  'salomon-aeroglide.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76820008/43715abf-9680-4f44-9dab-9f20924ffe93.jpg',
  'skechers-max.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/03/17/77625576/47a54fa5-96a3-427d-b925-26d0e3374456.jpg',
  'skechers-dlux.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/03/20/21892265/00f275cf-4e42-48c2-bba5-00f30c3df41e.jpg',
  'skechers-gorun.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/02/23/77485739/fa65e9fd-28b8-4e5e-87a5-2e25e5233ca3.jpg',

  // UGG yetiskin
  'ugg-ultra-mini.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/09/30/77323715/e2e5a09b-0629-44d1-907c-a6a757606ccd_size640x640_cropCenter.jpg',
  'ugg-classic-mini.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2022/09/22/369434/d1ad82a5-dff1-4bee-b68e-be538d39a9c1_size640x640_cropCenter.jpg',
  'ugg-tasman-kadin.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/02/79870799/58d66983-b39e-4c11-a665-39823bb7033b_size640x640_cropCenter.jpg',
  'ugg-tasman-erkek.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/08/24/78305555/6e0d408d-e6af-47ec-8aa7-1bda97d6488b_size640x640_cropCenter.jpg',
  'ugg-tazz-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/cms/2026/12/03/1404bdb6-65fa-48de-976f-939a10a06978_size384x384_cropCenter.jpg',

  // Terlik & Sapka
  'terlik-adilette.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/06/03/21589536/f00d446f-2f1a-4d37-9791-700160503260.jpg',
  'terlik-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/05/16/49046355/936d3da3-2658-4878-963e-3124b5df8527.jpg',
  'terlik-gri.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/04/24/49046362/b2c2a2fe-9ff3-47c5-8ba6-83e8df452df7.jpg',
  'sapka-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2024/11/20/290034/85e701b9-1428-4a0d-83cf-e40c484b6a7d.jpg',
  'sapka-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2021/04/12/322931/4d9c2a78-1e68-473b-87cb-be91772225e1.jpg',

  // Giyim (Mont, Sweatshirt, Esofman, Tisort)
  'mont-nike-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76827787/23e51718-fb84-4cd3-b80b-5e041a308822_size640x640_cropCenter.jpg',
  'mont-nike-ceket.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76827972/a2fd1196-c0f1-49d0-886c-97a5d7de467b_size640x640_cropCenter.jpg',
  'mont-adidas-krem.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/14/78405523/9a290b24-33bd-418e-8149-62257892b0e1_size640x640_cropCenter.jpg',
  'mont-nb-bej.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/20/78361219/888f908a-b53b-4ce2-84fb-45fc9c1fd7b0_size640x640_cropCenter.jpg',
  'sweat-nike-tech.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/07/48586833/3bb0fad5-3026-4744-8d21-12738e7bbb87_size640x640_cropCenter.jpg',
  'sweat-nike-kadin.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/01/15/76827812/dd19733f-b027-4316-8052-b686bffea15e_size640x640_cropCenter.jpg',
  'sweat-nike-bej.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/02/19/49797614/dc7132ac-b36b-4efe-95fa-69a34eb5abd3_size640x640_cropCenter.jpg',
  'sweat-nike-kahve.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83094802/e175849e-d884-4937-b950-94588cbc5dde_size640x640_cropCenter.jpg',
  'sweat-nb-bej.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/10/16/75467452/8cfe3710-7467-4804-8962-dd73f55b3da9_size640x640_cropCenter.jpg',
  'esofman-siyah-erkek.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/01/78266710/b6050c2e-17d4-4cac-bb2a-23af878f7c3d_size640x640_cropCenter.jpg',
  'esofman-siyah-kadin.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/05/08/66271843/14b46f4c-5a68-4b4b-a88e-24967babd27d_size640x640_cropCenter.jpg',
  'esofman-haki.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/11/03/79955488/ff368783-a431-403e-923f-e745c15126e8_size640x640_cropCenter.jpg',
  'tisort-adidas-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/07/10/78269501/10d338d7-9d49-43b2-bade-1b552a9e03c0_size640x640_cropCenter.jpg',
  'tisort-nike-beyaz.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/10/13/78382164/ffda8beb-e470-485e-a4d4-51be0838e623_size640x640_cropCenter.jpg',
  'tisort-nike-mavi.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2025/07/31/75008570/b9053955-a279-46b2-8b62-94e6e85ff61b_size640x640_cropCenter.jpg',
  'tisort-nike-siyah.jpg': 'https://8f08a8-ss.akinoncloudcdn.com/products/2026/12/10/83088921/f504e817-549f-4b26-b318-4c9634b3c89a_size640x640_cropCenter.jpg',
}

const entries = Object.entries(IMAGE_SOURCES)
let ok = 0
const failed = []

for (let i = 0; i < entries.length; i += 8) {
  await Promise.all(
    entries.slice(i, i + 8).map(async ([filename, url]) => {
      const target = path.join(outDir, filename)
      if (fs.existsSync(target) && fs.statSync(target).size > 1000) {
        ok++
        return
      }
      try {
        const res = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            Referer: 'https://www.superstep.com.tr/',
          },
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const buf = Buffer.from(await res.arrayBuffer())
        if (buf.length < 1000) throw new Error('Too small')
        fs.writeFileSync(target, buf)
        ok++
      } catch (err) {
        failed.push(`${filename} (${err.message})`)
      }
    })
  )
}

console.log(`Indirilen gorsel: ${ok}/${entries.length}`)
if (failed.length) {
  console.error('Basarisiz olanlar:', failed)
  process.exit(1)
}

const genFile = path.resolve('server-api/scripts/generate-data.mjs')
let genSrc = fs.readFileSync(genFile, 'utf8')

const START = '// === REAL_CATALOG_IMAGES_START ==='
const END = '// === REAL_CATALOG_IMAGES_END ==='
const stripRe = new RegExp(`${START}[\\s\\S]*?${END}\\r?\\n?`, 'g')
genSrc = genSrc.replace(stripRe, '')

const INJECT = `${START}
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

for (const p of products) {
  const mapped = PRODUCT_IMGS_BY_ID[p.id]
  if (mapped) {
    p.images = mapped.map((url, idx) => ({
      url,
      fallback: FALLBACK_SVG,
      alt: idx === 0 ? \`\${p.brand} \${p.name}\` : \`\${p.brand} \${p.name} #\${idx + 1}\`,
    }))
  } else if (p.images.some((img) => img.url.includes('unsplash.com'))) {
    const fallbackUrl =
      p.categorySlug === 'sneaker' || p.categorySlug === 'kosu-ayakkabisi'
        ? BRAND_FALLBACK[p.brandSlug] || '/images/catalog/cat-sneaker.jpg'
        : CAT_IMG_BY_SLUG[p.categorySlug] || '/images/catalog/cat-sneaker.jpg'
    p.images = [{ url: fallbackUrl, fallback: FALLBACK_SVG, alt: \`\${p.brand} \${p.name}\` }]
  }
}
${END}

`

const marker = 'const files = {'
if (!genSrc.includes(marker)) {
  throw new Error('generate-data.mjs icinde "const files = {" bulunamadi')
}
genSrc = genSrc.replace(marker, INJECT + marker)
fs.writeFileSync(genFile, genSrc, 'utf8')

// CategoryStrip.vue gercek gorsellerle guncelle
const stripFile = path.resolve('app/components/organisms/CategoryStrip.vue')
let stripSrc = fs.readFileSync(stripFile, 'utf8')
stripSrc = stripSrc.replace(
  /const visibleCategories = computed<Category\[\]>\(\(\): Category\[\] => \[[\s\S]*?\]\)/,
  `const visibleCategories = computed<Category[]>((): Category[] => [
  { id: 'sneaker', name: 'Sneaker', slug: 'sneaker', image: '/images/catalog/cat-sneaker.jpg', description: '' },
  { id: 'bot', name: 'Bot', slug: 'bot', image: '/images/catalog/cat-bot.jpg', description: '' },
  { id: 'mont', name: 'Mont', slug: 'mont', image: '/images/catalog/mont-nike-siyah.jpg', description: '' },
  { id: 'sweatshirt', name: 'Sweatshirt', slug: 'sweatshirt', image: '/images/catalog/cat-sweatshirt.jpg', description: '' },
  { id: 'esofman-alti', name: 'Eşofman Altı', slug: 'esofman-alti', image: '/images/catalog/cat-esofman.jpg', description: '' },
  { id: 'bere', name: 'Bere', slug: 'bere', image: '/images/catalog/cat-bere.jpg', description: '' },
])`
)
fs.writeFileSync(stripFile, stripSrc, 'utf8')
console.log('generate-data.mjs ve CategoryStrip.vue guncellendi.')
