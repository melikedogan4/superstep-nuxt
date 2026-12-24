<script setup lang="ts">
import HeartbeatMegaMenu, { type HeartbeatMegaKey } from './HeartbeatMegaMenu.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-vue-next'
import SearchOverlay from './SearchOverlay.vue'
import { useProductStore } from '../../stores/productsStore'
import { useAuthStore } from '../../stores/authStore'
import { useCartStore } from '../../stores/cartStore'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface HeaderLink {
  label: string
  to: string
  sale?: boolean
}

interface MegaLink {
  label: string
  to: string
  underline?: boolean
}

interface MegaColumn {
  title: string
  image?: string
  imageTo?: string
  links: MegaLink[]
}

interface MegaMenuData {
  layout?: 'columns' | 'brands' | 'superstep-brands'
  columns: MegaColumn[]
  promoImage: string
  promoLabel: string
  promoTo: string
  promoHideOverlay?: boolean
  pills: MegaLink[]
}

const { cartCount = 0, favoriteCount = 0 } = defineProps<{
  cartCount?: number
  favoriteCount?: number
}>()
const emit = defineEmits<{
  'open-cart': []
}>()
const route = useRoute()
const productStore = useProductStore()
const menuOpen = ref<boolean>(false)
const searchOpen = ref<boolean>(false)
const activeMegaKey = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const channel = computed<HeaderChannel>((): HeaderChannel => {
  if (route.path.startsWith('/superkids') || route.path.startsWith('/kategori/kiz-cocuk') || route.path.startsWith('/kategori/erkek-cocuk') || route.path.startsWith('/kategori/cocuk-aksesuar')) return 'kids'
  if (route.path.startsWith('/house-of-superstep')) return 'house'
  if (route.path.startsWith('/heartbeat')) return 'heartbeat'
  return 'superstep'
})

const links = computed<HeaderLink[]>((): HeaderLink[] => {
  if (channel.value === 'kids') {
    return [
      { label: 'KIZ ÇOCUK', to: '/kategori/kiz-cocuk' },
      { label: 'ERKEK ÇOCUK', to: '/kategori/erkek-cocuk' },
      { label: 'AKSESUAR', to: '/kategori/cocuk-aksesuar' },
      { label: 'MARKALAR', to: '/marka/nike' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  if (channel.value === 'house') {
    return [
    { label: 'Kadın', to: '/kategori/kadin' },
    { label: 'Erkek', to: '/kategori/erkek' },
    { label: 'Çocuk', to: '/superkids' },
    { label: 'Markalar', to: '/markalar' },
    { label: 'İndirim', to: '/kampanyalar', sale: true },
    { label: 'Trend Modeller', to: '/trend-modeller' },
  ]
  }
  if (channel.value === 'heartbeat') {
    return [
      { label: 'KADIN', to: '/heartbeat-kadin' },
      { label: 'ERKEK', to: '/heartbeat-erkek' },
      { label: 'RUNNING', to: '/heartbeat-running' },
      { label: 'TRAINING & GYM', to: '/heartbeat-training' },
      { label: 'MARKALAR', to: '/markalar' },
      { label: 'KOLEKSİYONLAR', to: '/trend-modeller' },
      { label: 'İNDİRİM', to: '/kampanyalar', sale: true },
    ]
  }
  return [
    { label: 'Kadın', to: '/kategori/kadin' },
    { label: 'Erkek', to: '/kategori/erkek' },
    { label: 'Çocuk', to: '/superkids' },
    { label: 'Giyim', to: '/kategori/giyim' },
    { label: 'Markalar', to: '/markalar' },
    { label: 'İndirim', to: '/kampanyalar', sale: true },
    { label: 'Trend Modeller', to: '/trend-modeller' },
  ]
})

const defaultPills: MegaLink[] = [
  { label: 'adidas Samba', to: '/arama?q=samba' },
  { label: 'Vans Old Skool', to: '/arama?q=old+skool' },
  { label: 'New Balance 530', to: '/arama?q=530' },
  { label: 'UGG Tazz', to: '/arama?q=ugg' },
]

const megaMenus: Record<string, MegaMenuData> = {
  Kadın: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/sneaker' },
          { label: 'Bot & Çizme', to: '/kategori/bot' },
          { label: 'Outdoor Ayakkabı', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yürüyüş Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Sandalet & Terlik', to: '/arama?q=terlik' },
          { label: 'Tümünü Gör', to: '/kategori/kadin', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Polar', to: '/kategori/giyim' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Triko & Kazak', to: '/kategori/giyim' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Bra & Sporcu Sütyeni', to: '/kategori/giyim' },
          { label: 'Tayt', to: '/kategori/giyim' },
          { label: 'Elbise & Etek', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Bere', to: '/kategori/canta' },
          { label: 'Şapka', to: '/kategori/canta' },
          { label: 'Valiz', to: '/kategori/canta' },
          { label: 'Çanta & Cüzdan', to: '/kategori/canta' },
          { label: 'Spor Aksesuarları', to: '/kategori/canta' },
          { label: 'Figür', to: '/kategori/canta' },
          { label: 'Basketbol Topu', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Tüm Markalar', to: '/markalar', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TREND MODELLER',
    promoTo: '/trend-modeller',
    pills: defaultPills,
  },
  Erkek: {
    columns: [
      {
        title: 'Ayakkabı',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/sneaker' },
          { label: 'Bot & Çizme', to: '/kategori/bot' },
          { label: 'Outdoor Ayakkabı', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Yürüyüş Ayakkabıları', to: '/kategori/kosu-ayakkabisi' },
          { label: 'Sandalet & Terlik', to: '/arama?q=terlik' },
          { label: 'Tümünü Gör', to: '/kategori/erkek', underline: true },
        ],
      },
      {
        title: 'Giyim',
        links: [
          { label: 'Mont & Yelek', to: '/kategori/mont' },
          { label: 'Ceket', to: '/kategori/mont' },
          { label: 'Yağmurluk & Rüzgarlık', to: '/kategori/mont' },
          { label: 'Polar', to: '/kategori/giyim' },
          { label: 'Sweatshirt & Hoodie', to: '/kategori/sweatshirt' },
          { label: 'Eşofman Altı', to: '/kategori/giyim' },
          { label: 'Triko & Kazak', to: '/kategori/giyim' },
          { label: 'T-Shirt & Polo', to: '/kategori/giyim' },
          { label: 'Pantolon', to: '/kategori/giyim' },
          { label: 'Gömlek', to: '/kategori/giyim' },
          { label: 'Boxer', to: '/kategori/giyim' },
          { label: 'Deniz Şortu', to: '/kategori/giyim' },
          { label: 'Tümünü Gör', to: '/kategori/giyim', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        links: [
          { label: 'Şapka & Bere', to: '/kategori/canta' },
          { label: 'Çanta & Cüzdan', to: '/kategori/canta' },
          { label: 'Çorap', to: '/kategori/canta' },
          { label: 'Spor Aksesuarları', to: '/kategori/canta' },
          { label: 'Valiz', to: '/kategori/canta' },
          { label: 'Figür', to: '/kategori/canta' },
          { label: 'Basketbol Topu', to: '/kategori/canta' },
          { label: 'Tümünü Gör', to: '/kategori/canta', underline: true },
        ],
      },
      {
        title: 'Markalar',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Nike', to: '/marka/nike' },
          { label: 'Vans', to: '/marka/vans' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Lacoste', to: '/marka/lacoste' },
          { label: 'Tüm Markalar', to: '/markalar', underline: true },
        ],
      },
    ],
    promoImage: '/images/catalog/mega-erkek-bestsellers.jpg',
    promoLabel: 'BESTSELLERS',
    promoTo: '/kategori/erkek',
    promoHideOverlay: true,
    pills: [
      { label: 'New Balance 740', to: '/arama?q=740' },
      { label: 'Vans Sk8', to: '/arama?q=sk8' },
      { label: 'Puma Speedcat', to: '/arama?q=speedcat' },
      { label: 'adidas Spezial', to: '/arama?q=spezial' },
    ],
  },
  Çocuk: {
    columns: [
      {
        title: 'Kız Çocuk',
        image: '/images/superkids/mega-kiz-giyim.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/kiz-cocuk' },
          { label: 'Bot & Çizme', to: '/kategori/kiz-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/kiz-cocuk' },
          { label: 'Sweatshirt', to: '/kategori/kiz-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Erkek Çocuk',
        image: '/images/superkids/mega-erkek-yas.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/erkek-cocuk' },
          { label: 'Bot & Outdoor', to: '/kategori/erkek-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/erkek-cocuk' },
          { label: 'Sweatshirt', to: '/kategori/erkek-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Aksesuar',
        image: '/images/superkids/mega-aks-cocuk.jpg',
        imageTo: '/kategori/cocuk-aksesuar',
        links: [
          { label: 'Çanta', to: '/kategori/cocuk-aksesuar' },
          { label: 'Şapka & Bere', to: '/kategori/cocuk-aksesuar' },
          { label: 'Termos', to: '/kategori/cocuk-aksesuar' },
          { label: 'Tümünü Gör', to: '/kategori/cocuk-aksesuar', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-kiz-markalar.jpg',
        imageTo: '/superkids',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Tüm Markalar', to: '/superkids', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-kiz-promo.jpg',
    promoLabel: 'ÖNE ÇIKANLAR',
    promoTo: '/superkids',
    promoHideOverlay: true,
    pills: [
      { label: 'UGG', to: '/marka/ugg' },
      { label: 'adidas Samba', to: '/arama?q=samba' },
      { label: 'New Balance 9060', to: '/arama?q=9060' },
      { label: 'İndirim', to: '/kampanyalar' },
    ],
  },
  Giyim: {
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
  Markalar: {
    layout: 'superstep-brands',
    columns: [],
    promoImage: '',
    promoLabel: 'Tüm Markalar',
    promoTo: '/markalar',
    promoHideOverlay: true,
    pills: [],
  },
  İndirim: {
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
  'Trend Modeller': {
    columns: [
      {
        title: 'İkonik Sneakerlar',
        links: [
          { label: 'adidas Samba', to: '/arama?q=samba' },
          { label: 'adidas SL 72', to: '/arama?q=sl+72' },
          { label: 'Puma Speedcat', to: '/arama?q=speedcat' },
          { label: 'Vans Old Skool', to: '/arama?q=old+skool' },
          { label: 'New Balance 530', to: '/arama?q=530' },
        ],
      },
      {
        title: 'Sezon Favorileri',
        links: [
          { label: 'UGG Classic Ultra Mini', to: '/arama?q=ultra+mini' },
          { label: 'UGG Classic Micro', to: '/arama?q=micro' },
          { label: 'The North Face Nuptse', to: '/arama?q=nuptse' },
          { label: 'Tüm Trendler', to: '/trend-modeller', underline: true },
        ],
      },
      {
        title: 'Koşu & Performans',
        links: [
          { label: 'adidas Adizero Evo SL', to: '/arama?q=adizero' },
          { label: 'adidas Adistar Control', to: '/arama?q=adistar' },
          { label: 'Salomon XT-6', to: '/marka/salomon' },
        ],
      },
      {
        title: 'Keşfet',
        links: [
          { label: 'Kadın Çok Satanlar', to: '/kategori/kadin' },
          { label: 'Erkek Çok Satanlar', to: '/kategori/erkek' },
          { label: 'Yeni Gelenler', to: '/arama?q=yeni' },
        ],
      },
    ],
    promoImage: '/images/catalog/kadin-21-tnf-nuptse-murdum.jpg',
    promoLabel: 'TREND MODELLER',
    promoTo: '/trend-modeller',
    pills: defaultPills,
  },
}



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

const kidsBrandColumns: MegaLink[][] = [
  [
    { label: 'adidas', to: '/marka/adidas' },
    { label: 'Anta', to: '/arama?q=anta' },
    { label: 'Birkenstock', to: '/arama?q=birkenstock' },
    { label: 'Champion', to: '/arama?q=champion' },
    { label: 'Crocs', to: '/arama?q=crocs' },
    { label: 'Converse', to: '/marka/converse' },
    { label: 'Eastpak', to: '/kategori/canta' },
    { label: 'Funko', to: '/kategori/canta' },
    { label: 'GAP', to: '/superkids' },
    { label: 'Goorin Bros', to: '/kategori/canta' },
  ],
  [
    { label: 'Havaianas', to: '/superkids' },
    { label: 'Herschel', to: '/kategori/canta' },
    { label: 'Igor', to: '/superkids' },
    { label: 'Lacoste', to: '/marka/lacoste' },
    { label: 'New Balance', to: '/marka/new-balance' },
    { label: 'New Era', to: '/kategori/canta' },
    { label: 'Nike', to: '/marka/nike' },
    { label: 'Puma', to: '/marka/puma' },
    { label: 'Skechers', to: '/marka/skechers' },
    { label: 'Slipstop', to: '/superkids' },
  ],
  [
    { label: 'Stanley', to: '/kategori/canta' },
    { label: 'Timberland', to: '/marka/timberland' },
    { label: 'The North Face', to: '/marka/the-north-face' },
    { label: 'Tommy Hilfiger', to: '/superkids' },
    { label: 'UGG', to: '/marka/ugg' },
    { label: 'Vans', to: '/marka/vans' },
  ],
]

const kidsBrandLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const mutedBrandLetters = new Set(['Q', 'W', 'X', 'Y', 'Z'])

const kidsMegaMenus: Record<string, MegaMenuData> = {
  'KIZ ÇOCUK': {
    columns: [
      {
        title: 'Kız Çocuk Ayakkabı',
        image: '/images/superkids/mega-kiz-ayakkabi.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/kiz-cocuk' },
          { label: 'Bot & Çizme', to: '/kategori/kiz-cocuk' },
          { label: 'Sandalet & Terlik', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Kız Çocuk Giyim',
        image: '/images/superkids/mega-kiz-giyim.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Sweatshirt', to: '/kategori/kiz-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/kiz-cocuk' },
          { label: 'Eşofman', to: '/kategori/kiz-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/kiz-cocuk' },
          { label: 'Tayt & Şort', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Yaşa Göre Çocuk',
        image: '/images/superkids/mega-kiz-yas.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'Bebek (0-3 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Küçük Çocuk (3-7 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Genç Çocuk (7-15 Yaş)', to: '/kategori/kiz-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-kiz-markalar.jpg',
        imageTo: '/kategori/kiz-cocuk',
        links: [
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'Skechers', to: '/marka/skechers' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Tümünü Gör', to: '/kategori/kiz-cocuk', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-kiz-promo.jpg',
    promoLabel: 'Öne Çıkanlar',
    promoTo: '/kategori/kiz-cocuk',
    promoHideOverlay: true,
    pills: [],
  },
  'ERKEK ÇOCUK': {
    columns: [
      {
        title: 'Erkek Çocuk Ayakkabı',
        image: '/images/superkids/mega-erkek-ayakkabi.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Spor Ayakkabı & Sneaker', to: '/kategori/erkek-cocuk' },
          { label: 'Bot & Outdoor', to: '/kategori/erkek-cocuk' },
          { label: 'Sandalet & Terlik', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Erkek Çocuk Giyim',
        image: '/images/superkids/mega-erkek-giyim.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Sweatshirt', to: '/kategori/erkek-cocuk' },
          { label: 'Ceket & Mont', to: '/kategori/erkek-cocuk' },
          { label: 'Eşofman', to: '/kategori/erkek-cocuk' },
          { label: 'T-Shirt & Polo', to: '/kategori/erkek-cocuk' },
          { label: 'Şort', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Yaşa Göre Çocuk',
        image: '/images/superkids/mega-erkek-yas.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'Bebek (0-3 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Küçük Çocuk (3-7 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Genç Çocuk (7-15 Yaş)', to: '/kategori/erkek-cocuk' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-erkek-markalar.jpg',
        imageTo: '/kategori/erkek-cocuk',
        links: [
          { label: 'New Balance', to: '/marka/new-balance' },
          { label: 'adidas', to: '/marka/adidas' },
          { label: 'Puma', to: '/marka/puma' },
          { label: 'Converse', to: '/marka/converse' },
          { label: 'Tümünü Gör', to: '/kategori/erkek-cocuk', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-erkek-promo.jpg',
    promoLabel: 'Yeni Gelenler',
    promoTo: '/kategori/erkek-cocuk',
    promoHideOverlay: true,
    pills: [],
  },
  AKSESUAR: {
    columns: [
      {
        title: 'Çocuk Aksesuarları',
        image: '/images/superkids/mega-aks-cocuk.jpg',
        imageTo: '/kategori/cocuk-aksesuar',
        links: [
          { label: 'Şapka', to: '/kategori/cocuk-aksesuar' },
          { label: 'Termos', to: '/kategori/cocuk-aksesuar' },
          { label: 'Çanta', to: '/kategori/cocuk-aksesuar' },
          { label: 'Tümünü Gör', to: '/kategori/cocuk-aksesuar', underline: true },
        ],
      },
      {
        title: 'Markalar',
        image: '/images/superkids/mega-aks-markalar.jpg',
        imageTo: '/kategori/cocuk-aksesuar',
        links: [
          { label: 'Eastpak', to: '/kategori/cocuk-aksesuar' },
          { label: 'Funko', to: '/kategori/cocuk-aksesuar' },
          { label: 'Herschel', to: '/kategori/cocuk-aksesuar' },
          { label: 'New Era', to: '/kategori/cocuk-aksesuar' },
          { label: 'Slipstop', to: '/superkids' },
          { label: 'Tümünü Gör', to: '/kategori/cocuk-aksesuar', underline: true },
        ],
      },
    ],
    promoImage: '/images/superkids/mega-aks-promo.jpg',
    promoLabel: 'Yeni Gelenler',
    promoTo: '/kategori/cocuk-aksesuar',
    promoHideOverlay: true,
    pills: [],
  },
  MARKALAR: {
    layout: 'brands',
    columns: [],
    promoImage: '/images/superkids/mega-markalar-top.jpg',
    promoLabel: 'Markalar',
    promoTo: '/superkids',
    promoHideOverlay: true,
    pills: [],
  },
}

const activeMega = computed<MegaMenuData | null>(() => {
  if (!activeMegaKey.value) return null
  if ((channel.value === 'superstep' || channel.value === 'house')) return megaMenus[activeMegaKey.value] ?? null
  if (channel.value === 'kids') return kidsMegaMenus[activeMegaKey.value] ?? null
  return null
})

function openMega(label: string): void {
  if (channel.value !== 'superstep' && channel.value !== 'kids' && channel.value !== 'house') return
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  activeMegaKey.value = label
}

function scheduleCloseMega(): void {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    activeMegaKey.value = null
  }, 120)
}

function cancelCloseMega(): void {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function closeMegaNow(): void {
  if (closeTimer) clearTimeout(closeTimer)
  activeMegaKey.value = null
}

const logoTo = computed<string>((): string => {
  if (channel.value === 'kids') return '/superkids'
  if (channel.value === 'house') return '/house-of-superstep'
  if (channel.value === 'heartbeat') return '/heartbeat'
  return '/'
})

const logoLabel = computed<string>((): string => {
  if (channel.value === 'kids') return 'Super KIDS'
  if (channel.value === 'house') return 'House of SuperStep'
  if (channel.value === 'heartbeat') return 'HeartBeat'
  return 'SuperStep'
})

onMounted((): void => {
  if (productStore.products.length === 0) void productStore.loadProducts()
})

const HEARTBEAT_MEGA_KEYS: ReadonlySet<HeartbeatMegaKey> = new Set<HeartbeatMegaKey>([
  'KADIN',
  'ERKEK',
  'RUNNING',
  'TRAINING & GYM',
  'MARKALAR',
  'KOLEKSİYONLAR',
])
const activeHbMega = ref<HeartbeatMegaKey | null>(null)
let hbCloseTimer: ReturnType<typeof setTimeout> | null = null

function cancelCloseHbMega(): void {
  if (hbCloseTimer) {
    clearTimeout(hbCloseTimer)
    hbCloseTimer = null
  }
}

function closeHbMegaNow(): void {
  cancelCloseHbMega()
  activeHbMega.value = null
}

function scheduleCloseHbMega(): void {
  cancelCloseHbMega()
  hbCloseTimer = setTimeout(() => {
    activeHbMega.value = null
  }, 140)
}

function openHbMega(label: string): void {
  cancelCloseHbMega()
  const key = label.toLocaleUpperCase('tr-TR') as HeartbeatMegaKey
  activeHbMega.value = HEARTBEAT_MEGA_KEYS.has(key) ? key : null
}

watch(() => route.fullPath, closeHbMegaNow)

const authStore = useAuthStore()
const accountMenuOpen = ref<boolean>(false)
let accountCloseTimer: ReturnType<typeof setTimeout> | null = null

function openAccountMenu(): void {
  if (accountCloseTimer) {
    clearTimeout(accountCloseTimer)
    accountCloseTimer = null
  }
  closeMegaNow()
  closeHbMegaNow()
  accountMenuOpen.value = true
}

function scheduleCloseAccountMenu(): void {
  if (accountCloseTimer) clearTimeout(accountCloseTimer)
  accountCloseTimer = setTimeout(() => {
    accountMenuOpen.value = false
  }, 140)
}

function closeAccountMenuNow(): void {
  if (accountCloseTimer) {
    clearTimeout(accountCloseTimer)
    accountCloseTimer = null
  }
  accountMenuOpen.value = false
}

watch(() => route.fullPath, () => {
  closeAccountMenuNow()
  searchOpen.value = false
})

const cartStore = useCartStore()
const cartMenuOpen = ref<boolean>(false)
let cartCloseTimer: ReturnType<typeof setTimeout> | null = null

const formattedCartSubtotal = computed<string>(() =>
  cartStore.subtotal.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' TL'
)

function openCartMenu(): void {
  if (cartCloseTimer) {
    clearTimeout(cartCloseTimer)
    cartCloseTimer = null
  }
  closeMegaNow()
  closeHbMegaNow()
  closeAccountMenuNow()
  cartMenuOpen.value = true
}

function scheduleCloseCartMenu(): void {
  if (cartCloseTimer) clearTimeout(cartCloseTimer)
  cartCloseTimer = setTimeout(() => {
    cartMenuOpen.value = false
  }, 150)
}

function closeCartMenuNow(): void {
  if (cartCloseTimer) {
    clearTimeout(cartCloseTimer)
    cartCloseTimer = null
  }
  cartMenuOpen.value = false
}

watch(() => route.fullPath, closeCartMenuNow)

const mobileOpenSections = ref<Record<string, boolean>>({})
const mobileOpenSubSections = ref<Record<string, boolean>>({})

function getMobileMegaData(label: string): MegaMenuData | null {
  const upper = label.toLocaleUpperCase('tr-TR')
  if (upper === 'TREND MODELLER') return null
  const source = channel.value === 'kids' ? kidsMegaMenus : megaMenus
  if (source[label]) return source[label]
  if (source[upper]) return source[upper]
  const foundKey = Object.keys(source).find(
    (k) => k.toLocaleUpperCase('tr-TR') === upper
  )
  return foundKey ? (source[foundKey] ?? null) : null
}

function isMobileBrandMenu(label: string): boolean {
  const data = getMobileMegaData(label)
  return data?.layout === 'superstep-brands' || data?.layout === 'brands'
}

function getMobileColumns(label: string): MegaColumn[] {
  return getMobileMegaData(label)?.columns || []
}

function getMobileBrandItems(label: string): MegaLink[] {
  const data = getMobileMegaData(label)
  if (!data) return []
  const list =
    data.layout === 'superstep-brands'
      ? superstepBrandColumns.flatMap((col) => col.items)
      : data.layout === 'brands'
        ? kidsBrandColumns.flat()
        : []
  const hasAll = list.some((item) => item.label.toLocaleLowerCase('tr-TR') === 'tüm markalar')
  return hasAll ? list : [...list, { label: 'Tüm Markalar', to: '/markalar' }]
}

function toggleMobileSection(label: string): void {
  mobileOpenSections.value[label] = !mobileOpenSections.value[label]
}

function toggleMobileSubSection(key: string): void {
  mobileOpenSubSections.value[key] = !mobileOpenSubSections.value[key]
}

watch(menuOpen, (isOpen) => {
  if (!isOpen) {
    mobileOpenSections.value = {}
    mobileOpenSubSections.value = {}
  }
})
</script>

<template>
  <header class="relative z-40 bg-white text-black" @mouseleave="scheduleCloseMega(); scheduleCloseHbMega()">
    <template v-if="channel === 'kids'">
      <div class="flex min-h-10 items-center justify-center gap-3 bg-rose-600 px-4 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
        <span>SuperMember'a Katıl, Puanlarını Biriktir, Hediye Çeki Kazan!</span>
        <RouterLink to="/kayit" class="rounded-full bg-black px-4 py-1.5 text-[10px] font-bold uppercase text-white">Üye Ol</RouterLink>
      </div>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-semibold text-white sm:text-xs">Bonus kartlara özel vade farksız 4 taksit!</div>
    </template>
    <template v-else>
      <div class="bg-black px-4 py-2 text-center text-[10px] font-bold text-white sm:text-xs">APP'e Özel Seçili Ürünlerde %15 İndirim! Kupon Kodu: APP15</div>
    </template>

    <div class="mx-auto hidden max-w-[1440px] items-center justify-between bg-white px-4 pb-0.5 pt-2 text-[11px] font-medium text-neutral-800 xl:flex xl:px-8">
      <nav class="inline-flex items-center gap-1 rounded-full bg-[#f5f5f5] p-1" aria-label="Grup markaları">
        <RouterLink to="/" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'superstep' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="h-[13px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/superkids" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'kids' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-[16px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/house-of-superstep" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'house' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="h-[14px] w-auto object-contain" /></RouterLink>
        <RouterLink to="/heartbeat" class="flex h-7 items-center rounded-full px-3.5 transition-colors" :class="channel === 'heartbeat' ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'hover:bg-white/60'"><img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="h-[14px] w-auto object-contain" /></RouterLink>
      </nav>
      <nav class="flex items-center gap-4 text-[11px] text-neutral-700" aria-label="Yardım bağlantıları"><RouterLink to="/magazalar" class="hover:text-black">Mağazalar</RouterLink><span class="text-neutral-300">|</span><RouterLink to="/sss" class="hover:text-black">Yardım & Destek</RouterLink></nav>
    </div>

    <div class="mx-auto flex min-h-[44px] pb-0.5 pt-0.5 max-w-[1440px] items-center gap-2 px-4 sm:px-8">
      <button type="button" class="grid size-10 shrink-0 place-items-center xl:hidden" aria-label="Menüyü aç" @click="menuOpen = true"><Menu :size="22" /></button>
      <RouterLink :to="logoTo" class="shrink-0 text-[23px] font-black uppercase tracking-[0.08em]" :class="channel === 'kids' ? 'text-sky-600' : ''" @click="closeMegaNow">
        <template v-if="channel === 'kids'"><img src="/images/superkids/logo-superkids.png" alt="Super KIDS" class="h-10 w-[155px] object-contain object-left" /></template>
        <template v-else-if="channel === 'house'"><img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="block h-[21px] w-auto object-contain object-left" /></template>
        <template v-else-if="channel === 'heartbeat'"><img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="block h-[25px] w-auto object-contain object-left" /></template>
        <template v-else><img src="/images/brands/logo-superstep-main.svg" alt="SuperStep" class="block h-[21px] w-auto object-contain object-left sm:h-[23px] xl:h-[27px]" /></template>
      </RouterLink>

      <nav class="hidden flex-1 items-center justify-center gap-6 xl:flex" aria-label="Ana menü">
        <RouterLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="whitespace-nowrap border-b-2 py-1.5 text-[12.5px] font-medium tracking-[0.05em] transition-colors hover:text-[#d71920]"
          :class="[
            link.sale ? 'text-[#d71920]' : 'text-[#111111]',
            (activeMegaKey === link.label && (channel === 'superstep' || channel === 'kids')) || (channel === 'heartbeat' && activeHbMega === link.label.toLocaleUpperCase('tr-TR')) ? 'border-black' : 'border-transparent',
          ]"
          @mouseenter="channel === 'heartbeat' ? openHbMega(link.label) : openMega(link.label)"
          @click="closeMegaNow(); closeHbMegaNow()"
        >
          {{ link.label.toLocaleUpperCase('tr-TR') }}
        </RouterLink>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
        <RouterLink
          :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
          class="mr-1.5 hidden shrink-0 items-center lg:inline-flex"
          aria-label="Super Members"
          @click="closeMegaNow(); closeHbMegaNow()"
        >
          <img
            src="/images/superkids/logo-supermember.svg"
            alt="super members"
            class="h-[27px] w-auto object-contain"
          />
        </RouterLink>

        <button
          type="button"
          class="grid size-9 cursor-pointer place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Aramayı aç"
          :aria-expanded="searchOpen"
          @click="closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow(); searchOpen = true"
        >
          <Search :size="21" :stroke-width="1.5" />
        </button>

        <div
          class="relative"
          @mouseenter="openAccountMenu"
          @mouseleave="scheduleCloseAccountMenu"
        >
          <RouterLink
            :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
            class="grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
            aria-label="Hesabım"
            @click="closeAccountMenuNow(); closeMegaNow(); closeHbMegaNow()"
          >
            <UserRound :size="21" :stroke-width="1.5" />
          </RouterLink>

          <Transition name="mega-panel">
            <div
              v-if="accountMenuOpen"
              class="absolute right-[-76px] top-full z-50 pt-2.5"
              @mouseenter="openAccountMenu"
              @mouseleave="scheduleCloseAccountMenu"
            >
              <div class="w-[280px] sm:w-[310px] rounded-2xl border border-neutral-100 bg-white p-5 shadow-[0_10px_34px_rgba(0,0,0,0.12)]">
                <template v-if="!authStore.isAuthenticated">
                  <RouterLink
                    to="/giris"
                    class="flex h-[46px] w-full items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeAccountMenuNow"
                  >
                    Üye Ol / Giriş Yap
                  </RouterLink>
                </template>
                <template v-else>
                  <RouterLink
                    to="/hesabim"
                    class="flex h-[46px] w-full items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeAccountMenuNow"
                  >
                    Hesabım ({{ authStore.user?.firstName || 'Üye' }})
                  </RouterLink>
                </template>

                <div class="my-4 border-t border-neutral-100" />

                <RouterLink
                  to="/sss"
                  class="flex items-center gap-3 py-1 text-[14px] font-medium text-neutral-900 transition-colors hover:text-black"
                  @click="closeAccountMenuNow"
                >
                  <svg
                    class="size-[21px] shrink-0 text-neutral-900"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7.5v5" />
                    <circle cx="12" cy="16.2" r="0.6" fill="currentColor" stroke="none" />
                  </svg>
                  <span>Yardım &amp; Destek</span>
                </RouterLink>

                <button
                  v-if="authStore.isAuthenticated"
                  type="button"
                  class="mt-3 flex w-full cursor-pointer items-center justify-start border-t border-neutral-100 pt-3 text-[13px] font-medium text-neutral-600 transition-colors hover:text-black"
                  @click="authStore.logout(); closeAccountMenuNow()"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <RouterLink
          :to="authStore.isAuthenticated ? '/hesabim/favorilerim' : '/giris'"
          class="relative grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
          aria-label="Favorilerim"
          @click="closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow(); closeCartMenuNow()"
        >
          <Heart :size="21" :stroke-width="1.5" />
          <span
            v-if="favoriteCount"
            class="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white"
          >
            {{ favoriteCount }}
          </span>
        </RouterLink>

        <div
          class="relative"
          @mouseenter="openCartMenu"
          @mouseleave="scheduleCloseCartMenu"
        >
          <RouterLink
            to="/sepet"
            class="grid size-9 place-items-center text-neutral-950 transition-colors hover:text-black"
            aria-label="Sepetim"
            @click="closeCartMenuNow(); closeMegaNow(); closeHbMegaNow(); closeAccountMenuNow()"
          >
            <span class="relative grid size-9 place-items-center">
              <ShoppingBag :size="20" :stroke-width="1.5" />
              <span
                v-if="cartCount"
                class="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white"
              >
                {{ cartCount }}
              </span>
            </span>
          </RouterLink>

          <Transition name="mega-panel">
            <div
              v-if="cartMenuOpen"
              class="absolute right-0 top-full z-50 pt-2.5"
              @mouseenter="openCartMenu"
              @mouseleave="scheduleCloseCartMenu"
            >
              <div class="w-[370px] max-w-[calc(100vw-24px)] rounded-2xl border border-neutral-100 bg-white p-6 shadow-[0_10px_34px_rgba(0,0,0,0.12)]">
                <div class="flex items-center justify-between gap-4">
                  <p class="text-[20px] font-bold tracking-tight text-neutral-950">
                    Sepetim({{ cartStore.itemCount }} ürün)
                  </p>
                  <button
                    type="button"
                    aria-label="Sepet önizlemesini kapat"
                    class="grid size-7 cursor-pointer place-items-center text-neutral-800 transition-colors hover:text-black"
                    @click="closeCartMenuNow"
                  >
                    <X :size="18" :stroke-width="1.6" />
                  </button>
                </div>

                <div
                  v-if="cartStore.items.length"
                  class="mt-4 max-h-[200px] divide-y divide-neutral-100 overflow-y-auto border-y border-neutral-100 py-1"
                >
                  <div
                    v-for="item in cartStore.items"
                    :key="item.key"
                    class="flex items-center gap-3 py-2.5"
                  >
                    <img
                      v-if="typeof item.image === 'string' ? item.image : item.image?.url"
                      :src="typeof item.image === 'string' ? item.image : item.image?.url"
                      :alt="item.name"
                      class="size-12 shrink-0 rounded bg-[#f6f6f6] object-contain p-1"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-[12px] font-semibold text-neutral-950">{{ item.name }}</p>
                      <p class="text-[11px] text-neutral-500">
                        Beden: {{ item.size }} · Adet: {{ item.quantity }}
                      </p>
                    </div>
                    <span class="shrink-0 text-[12px] font-bold text-neutral-950">
                      {{ (item.price * item.quantity).toLocaleString('tr-TR') }} TL
                    </span>
                  </div>
                </div>

                <div class="mt-5 flex items-baseline justify-between gap-4">
                  <span class="text-[14.5px] font-normal text-neutral-900">Ara toplam:</span>
                  <span class="text-[20px] font-bold tracking-tight text-neutral-950">
                    {{ formattedCartSubtotal }}
                  </span>
                </div>

                <div class="mt-7 flex items-center justify-between gap-4">
                  <RouterLink
                    to="/sepet"
                    class="mx-auto text-[14.5px] font-medium text-neutral-950 underline underline-offset-4 transition-opacity hover:opacity-75"
                    @click="closeCartMenuNow"
                  >
                    Sepete Git
                  </RouterLink>
                  <RouterLink
                    :to="cartStore.items.length ? '/odeme' : '/sepet'"
                    class="flex h-[46px] shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-black"
                    @click="closeCartMenuNow"
                  >
                    Alışverişi Tamamla
                  </RouterLink>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <!-- SuperStep & SuperKids Hover Mega Menu -->
    <Transition name="mega-panel">
      <div
        v-if="activeMega"
        class="absolute inset-x-0 top-full z-50 hidden border-t border-neutral-100 bg-white shadow-xl xl:block"
        @mouseenter="cancelCloseMega"
        @mouseleave="scheduleCloseMega"
      >
        <!-- MARKALAR 7 sutunlu gorunumu (SuperStep) -->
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
                :to="mutedBrandLetters.has(letter) ? '/markalar' : `/markalar?letter=${letter}`"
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
        <template v-else-if="activeMega.layout === 'brands'">
          <div class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 pb-8 pt-8">
            <div class="flex-1">
              <h3 class="text-[14px] font-bold text-neutral-950">Tüm Markalar</h3>
              <div class="mt-4 grid grid-cols-3 gap-x-10">
                <ul v-for="(col, colIdx) in kidsBrandColumns" :key="colIdx" class="space-y-2.5">
                  <li v-for="item in col" :key="item.label">
                    <RouterLink
                      :to="item.to"
                      class="text-[12.5px] leading-5 text-neutral-800 transition-colors hover:text-black hover:underline"
                      @click="closeMegaNow"
                    >
                      {{ item.label }}
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </div>

            <div class="w-[225px] shrink-0 space-y-3">
              <RouterLink
                :to="activeMega.promoTo"
                class="block h-[132px] w-full overflow-hidden rounded-xl bg-neutral-100"
                @click="closeMegaNow"
              >
                <img
                  :src="activeMega.promoImage"
                  :alt="activeMega.promoLabel"
                  class="size-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </RouterLink>

              <div class="rounded-xl bg-[#f5f5f5] p-3.5">
                <p class="text-[11px] font-extrabold uppercase tracking-wide text-neutral-950">POPÜLER MARKALAR</p>
                <div class="mt-3 flex items-center justify-between gap-2">
                  <RouterLink
                    to="/marka/adidas"
                    class="grid size-10 place-items-center rounded-full bg-white text-[9px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="adidas"
                    @click="closeMegaNow"
                  >
                    <svg class="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 4c-1.8 2.2-2.7 4.9-2.5 8 .9.4 1.8.8 2.5 1.3.7-.5 1.6-.9 2.5-1.3.2-3.1-.7-5.8-2.5-8ZM5.5 7.5c.3 2.7 1.4 4.9 3.3 6.5.6-.3 1.2-.5 1.9-.7-.5-2.6-2.2-4.6-5.2-5.8Zm13 0c-3 1.2-4.7 3.2-5.2 5.8.7.2 1.3.4 1.9.7 1.9-1.6 3-3.8 3.3-6.5ZM4 15.2h16v1.2H4v-1.2Zm1.4 2.1h13.2v1.2H5.4v-1.2Z" />
                    </svg>
                  </RouterLink>
                  <RouterLink
                    to="/marka/puma"
                    class="grid size-10 place-items-center rounded-full bg-white text-[9px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="Puma"
                    @click="closeMegaNow"
                  >
                    PUMA
                  </RouterLink>
                  <RouterLink
                    to="/marka/converse"
                    class="grid size-10 place-items-center rounded-full bg-white text-[8px] font-black uppercase text-neutral-950 shadow-xs transition-transform hover:scale-105"
                    aria-label="Converse"
                    @click="closeMegaNow"
                  >
                    ★ CNV
                  </RouterLink>
                  <RouterLink
                    to="/superkids"
                    class="grid size-10 place-items-center rounded-full bg-neutral-900 text-xs font-bold tracking-widest text-white transition-transform hover:scale-105"
                    aria-label="Tüm markalar"
                    @click="closeMegaNow"
                  >
                    •••
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>

          <div class="border-t border-neutral-100 bg-white">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-8 py-4">
              <span class="mr-3 text-xs font-medium text-neutral-800">Superstep Markalarımız</span>
              <RouterLink
                v-for="letter in kidsBrandLetters"
                :key="letter"
                :to="mutedBrandLetters.has(letter) ? '/superkids' : `/arama?q=${letter}`"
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

        <!-- Standart 4 sutunlu (metin veya gorselli) Mega Menu -->
        <template v-else>
          <div class="mx-auto flex max-w-[1440px] items-start justify-between gap-10 px-8 py-8">
            <div class="grid flex-1 grid-cols-4 gap-6">
              <div v-for="col in activeMega.columns" :key="col.title">
                <h3 class="text-[13px] font-bold text-neutral-950">{{ col.title }}</h3>
                <RouterLink
                  v-if="col.image"
                  :to="col.imageTo || col.links[col.links.length - 1]?.to || '/superkids'"
                  class="mt-3 block h-[112px] w-full overflow-hidden rounded-xl bg-neutral-100"
                  @click="closeMegaNow"
                >
                  <img
                    :src="col.image"
                    :alt="col.title"
                    class="size-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </RouterLink>
                <ul class="mt-3.5 space-y-2">
                  <li v-for="item in col.links" :key="item.label">
                    <RouterLink
                      :to="item.to"
                      class="text-[12.5px] leading-5 text-neutral-700 transition-colors hover:text-black"
                      :class="item.underline ? 'font-medium text-neutral-950 underline underline-offset-4' : ''"
                      @click="closeMegaNow"
                    >
                      {{ item.label }}
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </div>

            <RouterLink
              :to="activeMega.promoTo"
              class="group relative block h-[290px] w-[225px] shrink-0 overflow-hidden rounded-xl bg-neutral-100"
              @click="closeMegaNow"
            >
              <img
                :src="activeMega.promoImage"
                :alt="activeMega.promoLabel"
                class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                v-if="!activeMega.promoHideOverlay"
                class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4"
              >
                <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
                  {{ activeMega.promoLabel }}
                  <ArrowRight :size="14" />
                </span>
              </div>
            </RouterLink>
          </div>

          <div v-if="activeMega.pills.length" class="border-t border-neutral-100 bg-[#f7f7f7]">
            <div class="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-8 py-4">
              <RouterLink
                v-for="pill in activeMega.pills"
                :key="pill.label"
                :to="pill.to"
                class="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-black hover:text-black"
                @click="closeMegaNow"
              >
                {{ pill.label }}
              </RouterLink>
            </div>
          </div>
        </template>
      </div>
    </Transition>

    <SearchOverlay :open="searchOpen" :channel="channel" :products="productStore.products" @close="searchOpen = false" />
    <div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/55 xl:hidden" @click.self="menuOpen = false">
      <div class="relative flex h-full w-[min(82vw,375px)] flex-col bg-white shadow-2xl">
        <!-- Sag Dis Kenara Yapisik X Kapatma Sekmesi -->
        <button
          type="button"
          class="absolute left-full top-0 z-10 grid h-[54px] w-[50px] cursor-pointer place-items-center rounded-r-xl bg-white text-neutral-900 shadow-md transition-colors hover:bg-neutral-50"
          aria-label="Menüyü kapat"
          @click="menuOpen = false"
        >
          <X :size="18" :stroke-width="1.6" />
        </button>

        <!-- Ust Arama Kutusu + 2x2 Grup Markalari -->
        <div class="shrink-0 px-5 pt-6">
          <button
            type="button"
            class="flex h-[54px] w-full cursor-pointer items-center gap-3 rounded-[10px] border border-neutral-400 bg-white px-4 text-left transition-colors hover:border-neutral-700"
            @click="menuOpen = false; searchOpen = true"
          >
            <Search :size="21" :stroke-width="1.5" class="shrink-0 text-neutral-900" />
            <span class="truncate text-[13.5px] font-normal text-neutral-400">
              Kategori, Ürün, Marka veya Sayfa Ara
            </span>
          </button>

          <div class="mt-5 grid grid-cols-2 gap-3">
            <RouterLink
              to="/"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'superstep' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="h-[14px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/superkids"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'kids' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-[16px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/house-of-superstep"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'house' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="h-[13px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/heartbeat"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'heartbeat' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="h-[15px] w-auto object-contain" />
            </RouterLink>
          </div>
        </div>

        <!-- Cizgisiz Kategori Listesi (+ Acilir Alt Basliklar) -->
        <nav class="mt-4 flex-1 overflow-y-auto px-5 pb-4" aria-label="Mobil menü">
          <div v-for="link in links" :key="link.label">
            <div class="flex items-center justify-between">
              <RouterLink
                :to="link.to"
                class="flex-1 py-3.5 text-[15px] font-normal tracking-[0.01em] transition-colors"
                :class="link.sale ? 'text-[#c8102e]' : 'text-neutral-950 hover:text-black'"
                @click="menuOpen = false"
              >
                {{ link.label.toLocaleUpperCase('tr-TR') }}
              </RouterLink>

              <button
                v-if="getMobileMegaData(link.label)"
                type="button"
                class="grid size-9 shrink-0 cursor-pointer place-items-center text-neutral-900 transition-opacity hover:opacity-60"
                :aria-label="link.label + ' alt başlıklarını aç'"
                :aria-expanded="Boolean(mobileOpenSections[link.label])"
                @click="toggleMobileSection(link.label)"
              >
                <svg
                  class="size-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>

            <!-- 1. Seviye Alt Basliklar -->
            <div
              v-if="mobileOpenSections[link.label] && getMobileMegaData(link.label)"
              class="pb-2 pl-4"
            >
              <!-- MARKALAR listesi -->
              <template v-if="isMobileBrandMenu(link.label)">
                <RouterLink
                  v-for="brandItem in getMobileBrandItems(link.label)"
                  :key="brandItem.label"
                  :to="brandItem.to"
                  class="block py-3 text-[15px] font-normal text-neutral-950 transition-colors hover:text-black"
                  @click="menuOpen = false"
                >
                  {{ brandItem.label }}
                </RouterLink>
              </template>

              <!-- KADIN / ERKEK / COCUK / GIYIM / INDIRIM alt basliklari -->
              <template v-else>
                <div
                  v-for="col in getMobileColumns(link.label)"
                  :key="col.title"
                >
                  <button
                    type="button"
                    class="flex w-full cursor-pointer items-center justify-between py-3 pr-3 text-left text-[15px] font-normal text-neutral-950 transition-colors hover:text-black"
                    :aria-expanded="Boolean(mobileOpenSubSections[link.label + ':' + col.title])"
                    @click="toggleMobileSubSection(link.label + ':' + col.title)"
                  >
                    <span>{{ col.title }}</span>
                    <svg
                      class="size-[15px] shrink-0 text-neutral-900"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>

                  <!-- 2. Seviye Alt Linkler -->
                  <div
                    v-if="mobileOpenSubSections[link.label + ':' + col.title]"
                    class="pb-2 pl-4"
                  >
                    <RouterLink
                      v-for="subLink in col.links"
                      :key="subLink.label"
                      :to="subLink.to"
                      class="block py-2 text-[13.5px] font-normal text-neutral-700 transition-colors hover:text-black"
                      :class="subLink.underline ? 'font-medium text-neutral-950 underline underline-offset-4' : ''"
                      @click="menuOpen = false"
                    >
                      {{ subLink.label }}
                    </RouterLink>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </nav>

        <!-- Alt Sabit SuperMembers + Siparislerim / Favorilerim -->
        <div class="mt-auto shrink-0 bg-white">
          <RouterLink
            :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
            class="flex h-[74px] items-center justify-center bg-[#fafafa] transition-opacity hover:opacity-80"
            aria-label="Super Members"
            @click="menuOpen = false"
          >
            <img
              src="/images/superkids/logo-supermember.svg"
              alt="super members"
              class="h-[36px] w-auto object-contain"
            />
          </RouterLink>

          <div class="relative grid h-[56px] grid-cols-2 items-center border-t border-neutral-200 bg-white">
            <span
              class="pointer-events-none absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-200"
              aria-hidden="true"
            />
            <RouterLink
              :to="authStore.isAuthenticated ? '/hesabim/siparislerim' : '/giris'"
              class="flex h-full items-center justify-center gap-2 text-[14px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
              @click="menuOpen = false"
            >
              <svg
                class="size-[19px] shrink-0 text-neutral-950"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              <span>Siparişlerim</span>
            </RouterLink>

            <RouterLink
              :to="authStore.isAuthenticated ? '/hesabim/favorilerim' : '/giris'"
              class="flex h-full items-center justify-center gap-2 text-[14px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
              @click="menuOpen = false"
            >
              <Heart :size="19" :stroke-width="1.6" class="shrink-0 text-neutral-950" />
              <span>Favorilerim</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  
    <Transition name="mega-panel">
      <HeartbeatMegaMenu
        v-if="channel === 'heartbeat' && activeHbMega"
        :active-key="activeHbMega"
        @mouseenter="cancelCloseHbMega"
        @mouseleave="scheduleCloseHbMega"
        @close="closeHbMegaNow"
      />
    </Transition>
  </header>
</template>

<style scoped>
.search-panel-enter-active, .search-panel-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.search-panel-enter-from, .search-panel-leave-to { opacity: 0; transform: translateY(-5px); }
.mega-panel-enter-active, .mega-panel-leave-active { transition: opacity 150ms ease, transform 150ms ease; }
.mega-panel-enter-from, .mega-panel-leave-to { opacity: 0; transform: translateY(-4px); }
.announcement-enter-active, .announcement-leave-active { transition: opacity 160ms ease, transform 160ms ease; }
.announcement-enter-from { opacity: 0; transform: translateY(4px); }
.announcement-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
