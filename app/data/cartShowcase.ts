export interface CartLookCard {
  id: string
  image: string
  alt: string
  to: string
  hotspots: { x: number; y: number }[]
}

export interface CartRecommendedProduct {
  id: string
  slug: string
  brand: string
  name: string
  price: number
  image: string
  badge?: string
  colorCount?: number
}

export const CART_LOOK_CARDS: CartLookCard[] = [
  {
    "id": "look-1",
    "image": "/images/cart/look-1.jpg",
    "alt": "Kombin 1",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 63,
        "y": 47
      },
      {
        "x": 52,
        "y": 63
      }
    ]
  },
  {
    "id": "look-2",
    "image": "/images/cart/look-2.jpg",
    "alt": "Kombin 2",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 70,
        "y": 31
      },
      {
        "x": 59,
        "y": 40
      },
      {
        "x": 69,
        "y": 81
      }
    ]
  },
  {
    "id": "look-3",
    "image": "/images/cart/look-3.jpg",
    "alt": "Kombin 3",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 47,
        "y": 47
      },
      {
        "x": 52,
        "y": 74
      }
    ]
  },
  {
    "id": "look-4",
    "image": "/images/cart/look-4.jpg",
    "alt": "Kombin 4",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 55,
        "y": 36
      },
      {
        "x": 48,
        "y": 68
      }
    ]
  },
  {
    "id": "look-5",
    "image": "/images/cart/look-5.jpg",
    "alt": "Kombin 5",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 60,
        "y": 42
      },
      {
        "x": 45,
        "y": 72
      }
    ]
  },
  {
    "id": "look-6",
    "image": "/images/cart/look-6.jpg",
    "alt": "Kombin 6",
    "to": "/trend-modeller",
    "hotspots": [
      {
        "x": 54,
        "y": 38
      },
      {
        "x": 61,
        "y": 75
      }
    ]
  }
]

export const CART_RECOMMENDED_PRODUCTS: CartRecommendedProduct[] = [
  {
    "id": "cart-rec-1",
    "slug": "adidas-samba-mary-jane-kadin-beyaz-babet",
    "brand": "adidas",
    "name": "adidas Samba Mary Jane Kadın Beyaz Babet",
    "price": 6599,
    "image": "/images/cart/rec-1.jpg"
  },
  {
    "id": "cart-rec-2",
    "slug": "adidas-samba-mary-jane-kadin-siyah-babet",
    "brand": "adidas",
    "name": "adidas Samba Mary Jane Kadın Siyah Babet",
    "price": 6599,
    "image": "/images/cart/rec-2.jpg"
  },
  {
    "id": "cart-rec-3",
    "slug": "new-balance-1906-lifestyle-unisex-beyaz-spor-ayakkabi",
    "brand": "New Balance",
    "name": "New Balance 1906 Lifestyle Unisex Beyaz Spor Ayakkabı",
    "price": 9990,
    "image": "/images/cart/rec-3.jpg"
  },
  {
    "id": "cart-rec-4",
    "slug": "nike-air-max-moto-2k-erkek-gri-spor-ayakkabi",
    "brand": "Nike",
    "name": "Nike Air Max Moto 2K Erkek Gri Spor Ayakkabı",
    "price": 7199,
    "colorCount": 5,
    "image": "/images/cart/rec-4.jpg"
  },
  {
    "id": "cart-rec-5",
    "slug": "nike-icon-futura-erkek-siyah-t-shirt",
    "brand": "Nike",
    "name": "Nike Icon Futura Erkek Siyah T-Shirt",
    "price": 1399,
    "colorCount": 3,
    "image": "/images/cart/rec-5.jpg"
  },
  {
    "id": "cart-rec-6",
    "slug": "new-balance-2000-lifestyle-unisex-gri-spor-ayakkabi",
    "brand": "New Balance",
    "name": "New Balance 2000 Lifestyle Unisex Gri Spor Ayakkabı",
    "price": 9990,
    "image": "/images/cart/rec-6.jpg"
  },
  {
    "id": "cart-rec-7",
    "slug": "adidas-samba-og-kadin-gumus-spor-ayakkabi",
    "brand": "adidas",
    "name": "adidas Samba Og Kadın Gümüş Spor Ayakkabı",
    "price": 7799,
    "image": "/images/cart/rec-7.jpg"
  },
  {
    "id": "cart-rec-8",
    "slug": "new-balance-2002-unisex-gri-spor-ayakkabi",
    "brand": "New Balance",
    "name": "New Balance 2002 Unisex Gri Spor Ayakkabı",
    "price": 12490,
    "image": "/images/cart/rec-8.jpg"
  },
  {
    "id": "cart-rec-9",
    "slug": "new-balance-530-lifestyle-unisex-beyaz-spor-ayakkabi",
    "brand": "New Balance",
    "name": "New Balance 530 Lifestyle Unisex Beyaz Spor Ayakkabı",
    "price": 7499,
    "badge": "BESTSELLER",
    "image": "/images/cart/rec-9.jpg"
  },
  {
    "id": "cart-rec-10",
    "slug": "adidas-crazychaos-2000-erkek-yesil-spor-ayakkabi",
    "brand": "adidas",
    "name": "adidas Crazychaos 2000 Erkek Yeşil Spor Ayakkabı",
    "price": 4699,
    "image": "/images/cart/rec-10.jpg"
  },
  {
    "id": "cart-rec-11",
    "slug": "new-balance-1906-lifestyle-unisex-gri-spor-ayakkabi",
    "brand": "New Balance",
    "name": "New Balance 1906 Lifestyle Unisex Gri Spor Ayakkabı",
    "price": 9290,
    "image": "/images/cart/rec-11.jpg"
  }
]

export const DRAWER_RECOMMENDED_PRODUCTS: CartRecommendedProduct[] = [
  ...[
  {
    "id": "drawer-rec-ss-094",
    "slug": "ugg-tazz-platform-kadin-terlik",
    "brand": "UGG",
    "name": "Tazz Platform Kadın Terlik",
    "price": 8999,
    "image": "/images/catalog/ugg-tazz-kahve.jpg",
    "badge": "BESTSELLER",
    "colorCount": 2
  },
  {
    "id": "drawer-rec-kadin-real-7",
    "slug": "ugg-classic-ultra-mini-kadin-gri-bot",
    "brand": "UGG",
    "name": "UGG Classic Ultra Mini Kadın Gri Bot",
    "price": 13999,
    "image": "/images/catalog/kadin-7-ugg-ultra-mini-gri.jpg",
    "badge": "BESTSELLER",
    "colorCount": 8
  },
  {
    "id": "drawer-rec-kadin-real-8",
    "slug": "ugg-classic-ultra-mini-chestnut-kadin-bot",
    "brand": "UGG",
    "name": "UGG Classic Ultra Mini Chestnut Kadın Kahverengi Bot",
    "price": 13999,
    "image": "/images/catalog/kadin-8-ugg-ultra-mini-chestnut.jpg",
    "badge": "BESTSELLER",
    "colorCount": 8
  },
  {
    "id": "drawer-rec-kadin-real-11",
    "slug": "ugg-classic-micro-kadin-kahverengi-bot",
    "brand": "UGG",
    "name": "UGG Classic Micro Kadın Kahverengi Bot",
    "price": 11999,
    "image": "/images/catalog/kadin-11-ugg-micro-koyu.jpg",
    "badge": "BESTSELLER",
    "colorCount": 5
  },
  {
    "id": "drawer-rec-kadin-real-12",
    "slug": "ugg-classic-micro-kadin-acik-kahverengi-bot",
    "brand": "UGG",
    "name": "Ugg Classic Micro Kadın Kahverengi Bot",
    "price": 11999,
    "image": "/images/catalog/kadin-12-ugg-micro-acik.jpg",
    "badge": "BESTSELLER",
    "colorCount": 5
  },
  {
    "id": "drawer-rec-sk-ugg-tazz-krem",
    "slug": "ugg-tazz-cocuk-krem-terlik",
    "brand": "UGG",
    "name": "Tazz Çocuk Krem Terlik",
    "price": 9999,
    "image": "/images/superkids/ugg-tazz-krem.jpg",
    "badge": "BESTSELLER"
  },
  {
    "id": "drawer-rec-sk-ugg-tazz-kahverengi",
    "slug": "ugg-tazz-cocuk-kahverengi-terlik",
    "brand": "UGG",
    "name": "Tazz Çocuk Kahverengi Terlik",
    "price": 9999,
    "image": "/images/superkids/ugg-tazz-kahverengi.jpg",
    "badge": "BESTSELLER"
  },
  {
    "id": "drawer-rec-sk-ugg-tasman-siyah",
    "slug": "ugg-tasman-cocuk-siyah-terlik",
    "brand": "UGG",
    "name": "Tasman Çocuk Siyah Terlik",
    "price": 8999,
    "image": "/images/superkids/ugg-tasman-siyah.jpg",
    "badge": "BESTSELLER"
  }
],
  ...CART_RECOMMENDED_PRODUCTS,
].filter((item, idx, arr) => arr.findIndex((x) => x.slug === item.slug) === idx).slice(0, 10)
