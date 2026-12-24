export type HeartbeatCategoryKey = 'kadin' | 'erkek' | 'running' | 'training'

export interface HeartbeatCatalogProduct {
  id: string
  brand: string
  name: string
  price: number
  retailPrice: number
  image: string
  badge?: string
  colorCount?: number
  rating?: number
  reviewCount?: number
  basketLabel?: string
  basketPrice?: number
}

export interface HeartbeatCategoryConfig {
  key: HeartbeatCategoryKey
  title: string
  breadcrumb: string
  totalCount: number
  items: HeartbeatCatalogProduct[]
}

export const HEARTBEAT_CATALOG: Record<HeartbeatCategoryKey, HeartbeatCategoryConfig> = {
  "kadin": {
    "key": "kadin",
    "title": "KADIN",
    "breadcrumb": "Kadın",
    "totalCount": 1465,
    "items": [
      {
        "id": "hb-kadin-1",
        "brand": "Hoka",
        "name": "Hoka Clifton 10 Kadın Pembe Koşu Ayakkabısı",
        "price": 8999,
        "retailPrice": 8999,
        "colorCount": 10,
        "rating": 5,
        "reviewCount": 1,
        "image": "/images/heartbeat/catalog/hb-p-001.jpg"
      },
      {
        "id": "hb-kadin-2",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Beyaz Yol Koşu Ayakkabısı",
        "price": 12999,
        "retailPrice": 12999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-002.jpg"
      },
      {
        "id": "hb-kadin-3",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-003.jpg"
      },
      {
        "id": "hb-kadin-4",
        "brand": "Anta",
        "name": "Anta Petal Kadın Gri Koşu Ayakkabısı",
        "price": 4198,
        "retailPrice": 4198,
        "image": "/images/heartbeat/catalog/hb-p-004.jpg"
      },
      {
        "id": "hb-kadin-5",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Kadın Siyah Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-005.jpg"
      },
      {
        "id": "hb-kadin-6",
        "brand": "On",
        "name": "On Cloudnova Form 2 Kadın Siyah Spor Ayakkabı",
        "price": 11999,
        "retailPrice": 11999,
        "image": "/images/heartbeat/catalog/hb-p-006.jpg"
      },
      {
        "id": "hb-kadin-7",
        "brand": "Nike",
        "name": "Nike Zoom Vomero 5 Kadın Gri Spor Ayakkabı",
        "price": 9999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-007.jpg"
      },
      {
        "id": "hb-kadin-8",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-008.jpg"
      },
      {
        "id": "hb-kadin-9",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Unisex Beyaz Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-009.jpg"
      },
      {
        "id": "hb-kadin-10",
        "brand": "Anta",
        "name": "Anta Air Walker Kadın Yeşil Spor Ayakkabı",
        "price": 2086,
        "retailPrice": 3478,
        "image": "/images/heartbeat/catalog/hb-p-010.jpg"
      },
      {
        "id": "hb-kadin-11",
        "brand": "adidas",
        "name": "adidas Gym BP Unisex Yeşil Sırt Çantası",
        "price": 2599,
        "retailPrice": 2599,
        "image": "/images/heartbeat/catalog/hb-p-011.jpg"
      },
      {
        "id": "hb-kadin-12",
        "brand": "Skechers",
        "name": "Skechers Go Run Consistent 2.0 Kadın Siyah Koşu Ayakkabısı",
        "price": 4094,
        "retailPrice": 6299,
        "image": "/images/heartbeat/catalog/hb-p-012.jpg"
      },
      {
        "id": "hb-kadin-13",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Gri Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-013.jpg"
      },
      {
        "id": "hb-kadin-14",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Siyah Yol Koşusu Ayakkabısı",
        "price": 12999,
        "retailPrice": 12999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-014.jpg"
      },
      {
        "id": "hb-kadin-15",
        "brand": "Hoka",
        "name": "Hoka Challenger 8 Kadın Mavi Koşu Ayakkabısı",
        "price": 6599,
        "retailPrice": 8799,
        "colorCount": 5,
        "rating": 5,
        "reviewCount": 1,
        "image": "/images/heartbeat/catalog/hb-p-015.jpg"
      },
      {
        "id": "hb-kadin-16",
        "brand": "Hoka",
        "name": "Hoka Clifton10 Kadın Mavi Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "colorCount": 10,
        "rating": 5,
        "reviewCount": 1,
        "basketLabel": "SEPETTE %30 İNDİRİM",
        "basketPrice": 6999,
        "image": "/images/heartbeat/catalog/hb-p-016.jpg"
      },
      {
        "id": "hb-kadin-17",
        "brand": "Anta",
        "name": "Anta Millennium 8.0 Kadın Krem/Yeşil Spor Ayakkabı",
        "price": 2878,
        "retailPrice": 4798,
        "image": "/images/heartbeat/catalog/hb-p-017.jpg"
      },
      {
        "id": "hb-kadin-18",
        "brand": "Hoka",
        "name": "Hoka Speedgoat 6 Kadın Bordo Koşu Ayakkabısı",
        "price": 4599,
        "retailPrice": 9199,
        "image": "/images/heartbeat/catalog/hb-p-018.jpg"
      },
      {
        "id": "hb-kadin-19",
        "brand": "Hoka",
        "name": "Hoka Clifton 10 Kadın Bej Spor Ayakkabı",
        "price": 9999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-019.jpg"
      },
      {
        "id": "hb-kadin-20",
        "brand": "Hoka",
        "name": "Hoka Kawana 3 Kadın Beyaz Spor Ayakkabı",
        "price": 9599,
        "retailPrice": 9599,
        "image": "/images/heartbeat/catalog/hb-p-020.jpg"
      },
      {
        "id": "hb-kadin-21",
        "brand": "Skechers",
        "name": "Skechers Go Run Consistent 2.0 Kadın Beyaz Koşu Ayakkabısı",
        "price": 3704,
        "retailPrice": 5699,
        "image": "/images/heartbeat/catalog/hb-p-021.jpg"
      },
      {
        "id": "hb-kadin-22",
        "brand": "Hoka",
        "name": "Hoka Speedgoat 6 Kadın Beyaz Koşu Ayakkabısı",
        "price": 6899,
        "retailPrice": 9199,
        "image": "/images/heartbeat/catalog/hb-p-022.jpg"
      },
      {
        "id": "hb-kadin-23",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Kadın Gri Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-023.jpg"
      },
      {
        "id": "hb-kadin-24",
        "brand": "Anta",
        "name": "Anta Breeze Kadın Beyaz Koşu Ayakkabısı",
        "price": 3958,
        "retailPrice": 3958,
        "image": "/images/heartbeat/catalog/hb-p-024.jpg"
      }
    ]
  },
  "erkek": {
    "key": "erkek",
    "title": "ERKEK",
    "breadcrumb": "Erkek",
    "totalCount": 943,
    "items": [
      {
        "id": "hb-erkek-1",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Erkek Beyaz Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-025.jpg"
      },
      {
        "id": "hb-erkek-2",
        "brand": "adidas",
        "name": "adidas Adizero Evo SL Erkek Siyah Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-026.jpg"
      },
      {
        "id": "hb-erkek-3",
        "brand": "On",
        "name": "On Cloudnova Form 2 Unisex Siyah Spor Ayakkabı",
        "price": 11999,
        "retailPrice": 11999,
        "image": "/images/heartbeat/catalog/hb-p-027.jpg"
      },
      {
        "id": "hb-erkek-4",
        "brand": "On",
        "name": "On Cloudvista 3 Waterproof Erkek Kahverengi Spor Ayakkabı",
        "price": 14899,
        "retailPrice": 14899,
        "badge": "SU GEÇİRMEZ",
        "image": "/images/heartbeat/catalog/hb-p-028.jpg"
      },
      {
        "id": "hb-erkek-5",
        "brand": "On",
        "name": "On Cloudultra 3 Erkek Siyah Koşu Ayakkabısı",
        "price": 14299,
        "retailPrice": 14299,
        "image": "/images/heartbeat/catalog/hb-p-029.jpg"
      },
      {
        "id": "hb-erkek-6",
        "brand": "On",
        "name": "On Cloudhorizon 2 Erkek Kahverengi Spor Ayakkabı",
        "price": 13999,
        "retailPrice": 13999,
        "image": "/images/heartbeat/catalog/hb-p-030.jpg"
      },
      {
        "id": "hb-erkek-7",
        "brand": "Mizuno",
        "name": "Mizuno Wave Rider 29 Unisex Beyaz Koşu Ayakkabısı",
        "price": 12299,
        "retailPrice": 20499,
        "image": "/images/heartbeat/catalog/hb-p-031.jpg"
      },
      {
        "id": "hb-erkek-8",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Erkek Gri Koşu Ayakkabısı",
        "price": 8999,
        "retailPrice": 8999,
        "image": "/images/heartbeat/catalog/hb-p-032.jpg"
      },
      {
        "id": "hb-erkek-9",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Atr Erkek Bej Koşu Ayakkabısı",
        "price": 9599,
        "retailPrice": 9599,
        "image": "/images/heartbeat/catalog/hb-p-033.jpg"
      },
      {
        "id": "hb-erkek-10",
        "brand": "On",
        "name": "On Cloudvista 3 Waterproof Erkek Siyah Spor Ayakkabı",
        "price": 14899,
        "retailPrice": 14899,
        "badge": "SU GEÇİRMEZ",
        "image": "/images/heartbeat/catalog/hb-p-034.jpg"
      },
      {
        "id": "hb-erkek-11",
        "brand": "Salomon",
        "name": "Salomon S/Lab Spectur Unisex Beyaz Koşu Ayakkabısı",
        "price": 12299,
        "retailPrice": 20499,
        "image": "/images/heartbeat/catalog/hb-p-035.jpg"
      },
      {
        "id": "hb-erkek-12",
        "brand": "On",
        "name": "On Cloudhorizon 2 Erkek Gri Spor Ayakkabı",
        "price": 13999,
        "retailPrice": 13999,
        "image": "/images/heartbeat/catalog/hb-p-036.jpg"
      },
      {
        "id": "hb-erkek-13",
        "brand": "Hoka",
        "name": "Hoka Clifton 10 Erkek Siyah Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-037.jpg"
      },
      {
        "id": "hb-erkek-14",
        "brand": "Salomon",
        "name": "Salomon S/Lab Phantasm Unisex Beyaz Koşu Ayakkabısı",
        "price": 9599,
        "retailPrice": 15999,
        "image": "/images/heartbeat/catalog/hb-p-038.jpg"
      },
      {
        "id": "hb-erkek-15",
        "brand": "Nike",
        "name": "Nike Pegasus Erkek Beyaz Koşu Ayakkabısı",
        "price": 9099,
        "retailPrice": 12999,
        "image": "/images/heartbeat/catalog/hb-p-039.jpg"
      },
      {
        "id": "hb-erkek-16",
        "brand": "The North Face",
        "name": "The North Face Vectiv Enduris 4 Erkek Yeşil Patika Koşu Ayakkabısı",
        "price": 6299,
        "retailPrice": 10499,
        "image": "/images/heartbeat/catalog/hb-p-040.jpg"
      },
      {
        "id": "hb-erkek-17",
        "brand": "Nike",
        "name": "Nike Vaporfly 4 Erkek Kırmızı Koşu Ayakkabısı",
        "price": 8399,
        "retailPrice": 13999,
        "image": "/images/heartbeat/catalog/hb-p-041.jpg"
      },
      {
        "id": "hb-erkek-18",
        "brand": "Salomon",
        "name": "Salomon Aero Glide 4 Erkek Turuncu Yol Koşu Ayakkabısı",
        "price": 7199,
        "retailPrice": 11999,
        "image": "/images/heartbeat/catalog/hb-p-042.jpg"
      },
      {
        "id": "hb-erkek-19",
        "brand": "Brooks",
        "name": "Brooks Glycerin Gts 23 Erkek Siyah Koşu Ayakkabısı",
        "price": 6599,
        "retailPrice": 10999,
        "image": "/images/heartbeat/catalog/hb-p-043.jpg"
      },
      {
        "id": "hb-erkek-20",
        "brand": "Nike",
        "name": "Nike Pegasus Premium Erkek Beyaz Koşu Ayakkabısı",
        "price": 7799,
        "retailPrice": 12999,
        "image": "/images/heartbeat/catalog/hb-p-044.jpg"
      },
      {
        "id": "hb-erkek-21",
        "brand": "Nike",
        "name": "Nike Air Zoom Pegasus 42 Ess Erkek Krem Koşu Ayakkabısı",
        "price": 5879,
        "retailPrice": 8399,
        "image": "/images/heartbeat/catalog/hb-p-045.jpg"
      },
      {
        "id": "hb-erkek-22",
        "brand": "Hoka",
        "name": "Hoka Bondi Erkek Siyah Koşu Ayakkabısı",
        "price": 12999,
        "retailPrice": 12999,
        "image": "/images/heartbeat/catalog/hb-p-046.jpg"
      },
      {
        "id": "hb-erkek-23",
        "brand": "Nike",
        "name": "Nike Zoomx Vaporfly Next% 4 Fk Erkek Siyah Spor Ayakkabı",
        "price": 11199,
        "retailPrice": 15999,
        "image": "/images/heartbeat/catalog/hb-p-047.jpg"
      },
      {
        "id": "hb-erkek-24",
        "brand": "Nike",
        "name": "Nike Kiger 10 Erkek Beyaz Koşu Ayakkabısı",
        "price": 5279,
        "retailPrice": 8799,
        "image": "/images/heartbeat/catalog/hb-p-048.jpg"
      }
    ]
  },
  "running": {
    "key": "running",
    "title": "Running",
    "breadcrumb": "Running",
    "totalCount": 882,
    "items": [
      {
        "id": "hb-running-1",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Siyah Yol Koşusu Ayakkabısı",
        "price": 12999,
        "retailPrice": 12999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-014.jpg"
      },
      {
        "id": "hb-running-2",
        "brand": "Hoka",
        "name": "Hoka Bondi 9 Kadın Pembe Yol Koşusu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "colorCount": 11,
        "image": "/images/heartbeat/catalog/hb-p-003.jpg"
      },
      {
        "id": "hb-running-3",
        "brand": "adidas",
        "name": "adidas Adizero Evo SL Erkek Siyah Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-026.jpg"
      },
      {
        "id": "hb-running-4",
        "brand": "adidas",
        "name": "adidas Adizero Evo Sl Erkek Beyaz Koşu Ayakkabısı",
        "price": 10199,
        "retailPrice": 10199,
        "rating": 3,
        "reviewCount": 1,
        "image": "/images/heartbeat/catalog/hb-p-025.jpg"
      },
      {
        "id": "hb-running-5",
        "brand": "New Balance",
        "name": "New Balance Running Kadın Bej Koşu Ayakkabısı",
        "price": 4799,
        "retailPrice": 7999,
        "image": "/images/heartbeat/catalog/hb-p-049.jpg"
      },
      {
        "id": "hb-running-6",
        "brand": "On",
        "name": "On Cloudmonster 3 Kadın Siyah Koşu Ayakkabısı",
        "price": 14999,
        "retailPrice": 14999,
        "image": "/images/heartbeat/catalog/hb-p-050.jpg"
      },
      {
        "id": "hb-running-7",
        "brand": "Nike",
        "name": "Nike Vomero 18 Gore-Tex Kadın Yeşil Koşu Ayakkabısı",
        "price": 8999,
        "retailPrice": 8999,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-051.jpg"
      },
      {
        "id": "hb-running-8",
        "brand": "Under Armour",
        "name": "Under Armour Gri Ua Infinite Pro 2 Kadın Gri Koşu Ayakkabısı",
        "price": 4500,
        "retailPrice": 7499,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-052.jpg"
      },
      {
        "id": "hb-running-9",
        "brand": "Under Armour",
        "name": "Under Armour Infinite Elite 2 Erkek Siyah Koşu Ayakkabısı",
        "price": 5100,
        "retailPrice": 8500,
        "image": "/images/heartbeat/catalog/hb-p-053.jpg"
      },
      {
        "id": "hb-running-10",
        "brand": "Brooks",
        "name": "Brooks Ghost Max Kadın Mavi Koşu Ayakkabısı",
        "price": 5099,
        "retailPrice": 8499,
        "image": "/images/heartbeat/catalog/hb-p-054.jpg"
      },
      {
        "id": "hb-running-11",
        "brand": "Brooks",
        "name": "Brooks Glycerin Flex Erkek Beyaz Koşu Ayakkabısı",
        "price": 5999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-055.jpg"
      },
      {
        "id": "hb-running-12",
        "brand": "On",
        "name": "On Cloudsurfer 2 Erkek Siyah Koşu Ayakkabısı",
        "price": 12499,
        "retailPrice": 12499,
        "image": "/images/heartbeat/catalog/hb-p-056.jpg"
      },
      {
        "id": "hb-running-13",
        "brand": "Asics",
        "name": "Asics Fujispeed 4 Unisex Siyah Koşu Ayakkabısı",
        "price": 6999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-057.jpg"
      },
      {
        "id": "hb-running-14",
        "brand": "Asics",
        "name": "Asics Fujispeed 4 Unisex Beyaz Koşu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-058.jpg"
      },
      {
        "id": "hb-running-15",
        "brand": "Hoka",
        "name": "Hoka Gaviota 6 Kadın Siyah Yol Koşusu Ayakkabısı",
        "price": 6599,
        "retailPrice": 10999,
        "image": "/images/heartbeat/catalog/hb-p-059.jpg"
      },
      {
        "id": "hb-running-16",
        "brand": "New Balance",
        "name": "New Balance 1080 Kadın Beyaz Koşu Ayakkabısı",
        "price": 5994,
        "retailPrice": 9990,
        "image": "/images/heartbeat/catalog/hb-p-060.jpg"
      },
      {
        "id": "hb-running-17",
        "brand": "New Balance",
        "name": "New Balance 1080 Kadın Mavi Koşu Ayakkabısı",
        "price": 5994,
        "retailPrice": 9990,
        "image": "/images/heartbeat/catalog/hb-p-061.jpg"
      },
      {
        "id": "hb-running-18",
        "brand": "adidas",
        "name": "adidas Adizero Boston 13 Erkek Beyaz Koşu Ayakkabısı",
        "price": 9599,
        "retailPrice": 9599,
        "image": "/images/heartbeat/catalog/hb-p-062.jpg"
      },
      {
        "id": "hb-running-19",
        "brand": "adidas",
        "name": "adidas Adizero Boston 13 Unisex Beyaz Koşu Ayakkabısı",
        "price": 9599,
        "retailPrice": 9599,
        "image": "/images/heartbeat/catalog/hb-p-063.jpg"
      },
      {
        "id": "hb-running-20",
        "brand": "Hoka",
        "name": "Hoka Mach 7 Kadın Yeşil Yol Koşusu Ayakkabısı",
        "price": 6119,
        "retailPrice": 10199,
        "image": "/images/heartbeat/catalog/hb-p-064.jpg"
      },
      {
        "id": "hb-running-21",
        "brand": "Hoka",
        "name": "Hoka Rocket X 3 Unisex Bej Yol Koşusu Ayakkabısı",
        "price": 9599,
        "retailPrice": 15999,
        "image": "/images/heartbeat/catalog/hb-p-065.jpg"
      },
      {
        "id": "hb-running-22",
        "brand": "Nike",
        "name": "Nike Pegasus Premium Kadın Siyah Koşu Ayakkabısı",
        "price": 12999,
        "retailPrice": 12999,
        "image": "/images/heartbeat/catalog/hb-p-066.jpg"
      },
      {
        "id": "hb-running-23",
        "brand": "Nike",
        "name": "Nike Zoomx Ultrafly Trail Erkek Pembe Koşu Ayakkabısı",
        "price": 9799,
        "retailPrice": 13999,
        "image": "/images/heartbeat/catalog/hb-p-067.jpg"
      },
      {
        "id": "hb-running-24",
        "brand": "Nike",
        "name": "Nike Zoomx Zegama Trail 2 Erkek Yeşil Koşu Ayakkabısı",
        "price": 9999,
        "retailPrice": 9999,
        "image": "/images/heartbeat/catalog/hb-p-068.jpg"
      }
    ]
  },
  "training": {
    "key": "training",
    "title": "Training & Gym",
    "breadcrumb": "Training & Gym",
    "totalCount": 188,
    "items": [
      {
        "id": "hb-training-1",
        "brand": "Nike",
        "name": "Nike Free Metcon 7 Kadın Yeşil Antrenman Ayakkabısı",
        "price": 4319,
        "retailPrice": 7199,
        "image": "/images/heartbeat/catalog/hb-p-069.jpg"
      },
      {
        "id": "hb-training-2",
        "brand": "adidas",
        "name": "adidas All Me 5inch Kadın Siyah Antrenman Taytı",
        "price": 1979,
        "retailPrice": 3299,
        "image": "/images/heartbeat/catalog/hb-p-070.jpg"
      },
      {
        "id": "hb-training-3",
        "brand": "Nike",
        "name": "Nike LeBron TR 1 Erkek Beyaz Basketbol Ayakkabısı",
        "price": 7199,
        "retailPrice": 7199,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-071.jpg"
      },
      {
        "id": "hb-training-4",
        "brand": "adidas",
        "name": "adidas by Stella McCartney Solarglide Kadın Bej Koşu Ayakkabısı",
        "price": 11999,
        "retailPrice": 11999,
        "image": "/images/heartbeat/catalog/hb-p-072.jpg"
      },
      {
        "id": "hb-training-5",
        "brand": "adidas",
        "name": "adidas Gym BP Unisex Yeşil Sırt Çantası",
        "price": 2599,
        "retailPrice": 2599,
        "image": "/images/heartbeat/catalog/hb-p-011.jpg"
      },
      {
        "id": "hb-training-6",
        "brand": "Nike",
        "name": "Nike Impossiblysoft Kadın Beyaz T-Shirt",
        "price": 4999,
        "retailPrice": 4999,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-073.jpg"
      },
      {
        "id": "hb-training-7",
        "brand": "Nike",
        "name": "Nike Impossiblysoft Kadın Siyah T-Shirt",
        "price": 4999,
        "retailPrice": 4999,
        "colorCount": 2,
        "basketLabel": "SEPETTE %30 İNDİRİM",
        "basketPrice": 3499,
        "image": "/images/heartbeat/catalog/hb-p-074.jpg"
      },
      {
        "id": "hb-training-8",
        "brand": "Nike",
        "name": "Nike Primary Erkek Siyah Antrenman T-Shirt",
        "price": 1889,
        "retailPrice": 2699,
        "colorCount": 3,
        "basketLabel": "SEPETTE %30 İNDİRİM",
        "basketPrice": 1322,
        "image": "/images/heartbeat/catalog/hb-p-075.jpg"
      },
      {
        "id": "hb-training-9",
        "brand": "Nike",
        "name": "Nike Refuel Bottle Grip 0.70L Unisex Siyah Suluk",
        "price": 999,
        "retailPrice": 999,
        "image": "/images/heartbeat/catalog/hb-p-076.jpg"
      },
      {
        "id": "hb-training-10",
        "brand": "Puma",
        "name": "Puma Cloudspun Kadın Kahverengi T-Shirt",
        "price": 1199,
        "retailPrice": 2399,
        "colorCount": 2,
        "basketLabel": "SEPETTE EK %15 İNDİRİM",
        "basketPrice": 1019,
        "image": "/images/heartbeat/catalog/hb-p-077.jpg"
      },
      {
        "id": "hb-training-11",
        "brand": "Nike",
        "name": "Nike Refuel Bottle Locking Lid 0.7L Unisex Mavi Suluk",
        "price": 1199,
        "retailPrice": 1199,
        "colorCount": 8,
        "image": "/images/heartbeat/catalog/hb-p-078.jpg"
      },
      {
        "id": "hb-training-12",
        "brand": "Nike",
        "name": "Nike Fundamental Towel Medium Np Unisex Siyah Havlu",
        "price": 1399,
        "retailPrice": 1399,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-079.jpg"
      },
      {
        "id": "hb-training-13",
        "brand": "Nike",
        "name": "Nike Recharge Paslanmaz Çelik 0.70L Unisex Siyah Suluk",
        "price": 2499,
        "retailPrice": 2499,
        "image": "/images/heartbeat/catalog/hb-p-080.jpg"
      },
      {
        "id": "hb-training-14",
        "brand": "Puma",
        "name": "Puma Cloudspun Kadın Siyah T-Shirt",
        "price": 1199,
        "retailPrice": 2399,
        "colorCount": 2,
        "image": "/images/heartbeat/catalog/hb-p-081.jpg"
      },
      {
        "id": "hb-training-15",
        "brand": "Nike",
        "name": "Nike Refuel Locking Lid 700 ml Unisex Sarı Suluk",
        "price": 1199,
        "retailPrice": 1199,
        "image": "/images/heartbeat/catalog/hb-p-082.jpg"
      },
      {
        "id": "hb-training-16",
        "brand": "Nike",
        "name": "Nike Refuel Bottle Locking Lid 700 ml Unisex Kırmızı Suluk",
        "price": 1199,
        "retailPrice": 1199,
        "image": "/images/heartbeat/catalog/hb-p-083.jpg"
      },
      {
        "id": "hb-training-17",
        "brand": "Nike",
        "name": "Nike Refuel Bottle Locking Lid 700 ml Suluk",
        "price": 1199,
        "retailPrice": 1199,
        "image": "/images/heartbeat/catalog/hb-p-084.jpg"
      },
      {
        "id": "hb-training-18",
        "brand": "Nike",
        "name": "Nike One Fitted Dri-FIT Kadın Siyah Crop T-Shirt",
        "price": 749,
        "retailPrice": 1249,
        "image": "/images/heartbeat/catalog/hb-p-085.jpg"
      },
      {
        "id": "hb-training-19",
        "brand": "Nike",
        "name": "Nike Primary Erkek Kahverengi Eşofman Altı",
        "price": 4099,
        "retailPrice": 4099,
        "image": "/images/heartbeat/catalog/hb-p-086.jpg"
      },
      {
        "id": "hb-training-20",
        "brand": "Nike",
        "name": "Nike Dri-Fit Kadın Siyah Antrenman Eşofman Altı",
        "price": 5299,
        "retailPrice": 5299,
        "image": "/images/heartbeat/catalog/hb-p-087.jpg"
      },
      {
        "id": "hb-training-21",
        "brand": "Nike",
        "name": "Nike Primary Erkek Siyah Sweatshirt",
        "price": 4099,
        "retailPrice": 4099,
        "image": "/images/heartbeat/catalog/hb-p-088.jpg"
      },
      {
        "id": "hb-training-22",
        "brand": "Nike",
        "name": "Nike Fundamental Unisex Beyaz Havlu",
        "price": 1399,
        "retailPrice": 1399,
        "image": "/images/heartbeat/catalog/hb-p-089.jpg"
      },
      {
        "id": "hb-training-23",
        "brand": "Nike",
        "name": "Nike Renew Charge 700ml Unisex Pembe Suluk",
        "price": 1439,
        "retailPrice": 1439,
        "image": "/images/heartbeat/catalog/hb-p-090.jpg"
      },
      {
        "id": "hb-training-24",
        "brand": "Nike",
        "name": "Nike Refuel Bottle Locking Lid 24 Oz Unisex Siyah Suluk",
        "price": 1199,
        "retailPrice": 1199,
        "image": "/images/heartbeat/catalog/hb-p-091.jpg"
      }
    ]
  }
}
