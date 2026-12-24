import fs from 'node:fs'
import path from 'node:path'

// 1) app/data/turkeyLocations.ts -> Arama kutulu Il / Ilce / Mahalle verileri
const locationsTs = `export interface DistrictData {
  name: string
  neighborhoods: string[]
}

export interface ProvinceData {
  name: string
  plate: string
  districts: DistrictData[]
}

const DEFAULT_NEIGHBORHOODS = [
  'ATATÜRK MAH',
  'CUMHURİYET MAH',
  'FATİH MAH',
  'HÜRRİYET MAH',
  'İSTİKLAL MAH',
  'MERKEZ MAH',
  'YENİ MAH',
  'ZAFER MAH',
]

const DETAILED_PROVINCES: ProvinceData[] = [
  {
    name: 'DENİZLİ',
    plate: '20',
    districts: [
      {
        name: 'MERKEZEFENDİ',
        neighborhoods: [
          '1200 EVLER MAH',
          'ADALET MAH',
          'AKÇEŞME MAH',
          'ALPASLAN MAH',
          'ALTINTEPE MAH',
          'BAHÇELİEVLER MAH',
          'BARBAROS MAH',
          'BEREKETLİ MAH',
          'ÇAKMAK MAH',
          'GERZELE MAH',
          'GÜMÜŞÇAY MAH',
          'HACI KAPLANLAR MAH',
          'KARAMAN MAH',
          'KAYHAN MAH',
          'MEHMET AKİF ERSOY MAH',
          'SELÇUKBEY MAH',
          'SERVERGAZİ MAH',
          'SÜMER MAH',
          'ŞEMİKLER MAH',
          'YENİŞEHİR MAH',
        ],
      },
      {
        name: 'PAMUKKALE',
        neighborhoods: [
          'AKTEPE MAH',
          'ANAFARTALAR MAH',
          'ASMALIEVLER MAH',
          'ATALAR MAH',
          'BAĞBAŞI MAH',
          'ÇAMLIK MAH',
          'DELİKTAŞ MAH',
          'FATİH MAH',
          'INCİLİPINAR MAH',
          'KERVANSARAY MAH',
          'KINIKLI MAH',
          'MEHMETÇİK MAH',
          'PELİTLİBAĞ MAH',
          'YUNUS EMRE MAH',
          'ZEYTİNKÖY MAH',
        ],
      },
      { name: 'ACIPAYAM', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ÇİVRİL', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'HONAZ', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'SARAYKÖY', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'TAVAS', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'İSTANBUL',
    plate: '34',
    districts: [
      {
        name: 'KADIKÖY',
        neighborhoods: [
          'ACIBADEM MAH',
          'BOSTANCI MAH',
          'CADDEBOSTAN MAH',
          'CAFERAĞA MAH',
          'ERENKÖY MAH',
          'FENERBAHÇE MAH',
          'FENERYOLU MAH',
          'GÖZTEPE MAH',
          'KOZYATAĞI MAH',
          'OSMANAĞA MAH',
          'SUADİYE MAH',
        ],
      },
      {
        name: 'BEŞİKTAŞ',
        neighborhoods: [
          'ABBASAGA MAH',
          'AKAT MAH',
          'ARNAVUTKÖY MAH',
          'BEBEK MAH',
          'ETİLER MAH',
          'GAYRETTEPE MAH',
          'LEVENT MAH',
          'ORTAKÖY MAH',
          'SİNANPAŞA MAH',
          'ULUS MAH',
        ],
      },
      {
        name: 'ŞİŞLİ',
        neighborhoods: [
          '19 MAYIS MAH',
          'ESENTEPE MAH',
          'FULYA MAH',
          'GÜLBAHAR MAH',
          'HALASKARGAZİ MAH',
          'HARBİYE MAH',
          'MECİDİYEKÖY MAH',
          'MEŞRUTİYET MAH',
          'TEŞVİKİYE MAH',
        ],
      },
      {
        name: 'ÜSKÜDAR',
        neighborhoods: [
          'ACIBADEM MAH',
          'ALTUNİZADE MAH',
          'BEYLERBEYİ MAH',
          'BULGURLU MAH',
          'ÇENGELKÖY MAH',
          'KUZGUNCUK MAH',
          'MİMAR SİNAN MAH',
          'VALİDE-İ ATİK MAH',
        ],
      },
      {
        name: 'ATAŞEHİR',
        neighborhoods: [
          'ATATÜRK MAH',
          'BARBAROS MAH',
          'İÇERENKÖY MAH',
          'KAYIŞDAĞI MAH',
          'KÜÇÜKBAKKALKÖY MAH',
          'YENİŞEHİR MAH',
        ],
      },
      {
        name: 'BAKIRKÖY',
        neighborhoods: [
          'ATAKÖY 1. KISIM MAH',
          'CEVİZLİK MAH',
          'FLORYA MAH',
          'KARTALTEPE MAH',
          'YEŞİLKÖY MAH',
          'ZUHURATBABA MAH',
        ],
      },
      { name: 'BEYOĞLU', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'FATİH', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'MALTEPE', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'PENDİK', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'SARIYER', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ÜMRANİYE', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'YALOVA',
    plate: '77',
    districts: [
      {
        name: 'MERKEZ',
        neighborhoods: [
          'ADNAN MENDERES MAH',
          'BAĞLARBAŞI MAH',
          'BAHÇELİEVLER MAH',
          'BAYRAKTEPE MAH',
          'DERE MAH',
          'FEVZİ ÇAKMAK MAH',
          'GAZİOSMANPAŞA MAH',
          'İSMETPAŞA MAH',
          'KAZIM KARABEKİR MAH',
          'MUSTAFA KEMAL PAŞA MAH',
          'PAŞAKENT MAH',
          'RÜSTEMPAŞA MAH',
          'SÜLEYMANBEY MAH',
        ],
      },
      { name: 'ALTINOVA', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ARMUTLU', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ÇINARCIK', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ÇİFTLİKKÖY', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'TERMAL', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'ANKARA',
    plate: '06',
    districts: [
      {
        name: 'ÇANKAYA',
        neighborhoods: [
          'AYRANCI MAH',
          'BAHÇELİEVLER MAH',
          'BALGAT MAH',
          'ÇAYYOLU MAH',
          'EMEK MAH',
          'GAZİOSMANPAŞA MAH',
          'KAVAKLIDERE MAH',
          'KIZILAY MAH',
          'ORAN MAH',
          'ÜMİTKÖY MAH',
          'YILDIZEVLER MAH',
        ],
      },
      { name: 'ETİMESGUT', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'GÖLBAŞI', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KEÇİÖREN', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'MAMAK', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'SİNCAN', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'YENİMAHALLE', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'İZMİR',
    plate: '35',
    districts: [
      {
        name: 'KARŞIYAKA',
        neighborhoods: [
          'AKSOY MAH',
          'ALAYBEY MAH',
          'ATAKENT MAH',
          'BOSTANLI MAH',
          'DONANMACI MAH',
          'MAVİŞEHİR MAH',
          'NERGİZ MAH',
        ],
      },
      {
        name: 'BORNOVA',
        neighborhoods: [
          'ATATÜRK MAH',
          'ERGUVAN MAH',
          'EVKA 3 MAH',
          'KAZIMDİRİK MAH',
          'KÜÇÜKPARK MAH',
          'ÖZKANLAR MAH',
        ],
      },
      { name: 'BUCA', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ÇİĞLİ', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'GAZİEMİR', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KONAK', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'NARLIDERE', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'BURSA',
    plate: '16',
    districts: [
      {
        name: 'NİLÜFER',
        neighborhoods: [
          '23 NİSAN MAH',
          'ATAEVLER MAH',
          'BALAT MAH',
          'BEŞEVLER MAH',
          'ERTUĞRUL MAH',
          'FETHİYE MAH',
          'GÖRÜKLE MAH',
          'İHSANİYE MAH',
          'ÖZLUCE MAH',
        ],
      },
      { name: 'OSMANGAZİ', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'YILDIRIM', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'MUDANYA', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'ANTALYA',
    plate: '07',
    districts: [
      { name: 'MURATPAŞA', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KONYAALTI', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KEPEZ', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'ALANYA', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'KOCAELİ',
    plate: '41',
    districts: [
      { name: 'İZMİT', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'GEBZE', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'BAŞİSKELE', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'GÖLCÜK', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KARTEPE', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
  {
    name: 'KONYA',
    plate: '42',
    districts: [
      { name: 'SELÇUKLU', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'MERAM', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'KARATAY', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'SEYDİŞEHİR', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  },
]

const OTHER_PROVINCES: Array<[string, string]> = [
  ['ADANA', '01'], ['ADIYAMAN', '02'], ['AFYONKARAHİSAR', '03'], ['AĞRI', '04'],
  ['AKSARAY', '68'], ['AMASYA', '05'], ['ARDAHAN', '75'], ['ARTVİN', '08'],
  ['AYDIN', '09'], ['BALIKESİR', '10'], ['BARTIN', '74'], ['BATMAN', '72'],
  ['BAYBURT', '69'], ['BİLECİK', '11'], ['BİNGÖL', '12'], ['BİTLİS', '13'],
  ['BOLU', '14'], ['BURDUR', '15'], ['ÇANAKKALE', '17'], ['ÇANKIRI', '18'],
  ['ÇORUM', '19'], ['DİYARBAKIR', '21'], ['DÜZCE', '81'], ['EDİRNE', '22'],
  ['ELAZIĞ', '23'], ['ERZİNCAN', '24'], ['ERZURUM', '25'], ['ESKİŞEHİR', '26'],
  ['GAZİANTEP', '27'], ['GİRESUN', '28'], ['GÜMÜŞHANE', '29'], ['HAKKARİ', '30'],
  ['HATAY', '31'], ['IĞDIR', '76'], ['ISPARTA', '32'], ['KAHRAMANMARAŞ', '46'],
  ['KARABÜK', '78'], ['KARAMAN', '70'], ['KARS', '36'], ['KASTAMONU', '37'],
  ['KAYSERİ', '38'], ['KIRIKKALE', '71'], ['KIRKLARELİ', '39'], ['KIRŞEHİR', '40'],
  ['KİLİS', '79'], ['KÜTAHYA', '43'], ['MALATYA', '44'], ['MANİSA', '45'],
  ['MARDİN', '47'], ['MERSİN', '33'], ['MUĞLA', '48'], ['MUŞ', '49'],
  ['NEVŞEHİR', '50'], ['NİĞDE', '51'], ['ORDU', '52'], ['OSMANİYE', '80'],
  ['RİZE', '53'], ['SAKARYA', '54'], ['SAMSUN', '55'], ['SİİRT', '56'],
  ['SİNOP', '57'], ['SİVAS', '58'], ['ŞANLIURFA', '63'], ['ŞIRNAK', '73'],
  ['TEKİRDAĞ', '59'], ['TOKAT', '60'], ['TRABZON', '61'], ['TUNCELİ', '62'],
  ['UŞAK', '64'], ['VAN', '65'], ['YOZGAT', '66'], ['ZONGULDAK', '67'],
]

export const TURKEY_PROVINCES: ProvinceData[] = [
  ...DETAILED_PROVINCES,
  ...OTHER_PROVINCES.map(([name, plate]): ProvinceData => ({
    name,
    plate,
    districts: [
      { name: 'MERKEZ', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'YENİŞEHİR', neighborhoods: DEFAULT_NEIGHBORHOODS },
      { name: 'CUMHURİYET', neighborhoods: DEFAULT_NEIGHBORHOODS },
    ],
  })),
].sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'))
`

fs.writeFileSync(path.resolve('app/data/turkeyLocations.ts'), locationsTs, 'utf8')
console.log('OK: app/data/turkeyLocations.ts olusturuldu.')

// 2) app/pages/odeme.vue -> Birebir sag adres paneli, secili adres karti, kargo ve 2. odeme secenekleri
const odemeVue = `<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
  Store,
  X,
} from 'lucide-vue-next'
import type { PaymentMethod } from '~/types'
import type { StoreOrderItem } from '../stores/authStore'
import type { StoreCartItem } from '../stores/cartStore'
import type { OrderCreateInput } from '../stores/ordersStore'
import { useFormValidation } from '../composables/useFormValidation'
import { useToast } from '../composables/useToast'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useOrdersStore } from '../stores/ordersStore'
import { useUiStore } from '../stores/uiStore'
import { applyPageSeo } from '../composables/useSeo'
import { TURKEY_PROVINCES } from '../data/turkeyLocations'

definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'] })

applyPageSeo({
  title: 'Güvenli Ödeme | SuperStep',
  description: 'SuperStep güvenli ödeme ve teslimat adımları.',
})

type CheckoutStep = 1 | 2 | 3
type AddressTarget = 'delivery' | 'billing'
type AddressPersonType = 'individual' | 'corporate'
type PaymentTabKey = 'credit-card' | 'garanti-pay' | 'bnpl' | 'world-pay'
type LocationDropdownKey = 'city' | 'district' | 'neighborhood' | null

interface SavedCheckoutAddress {
  id: string
  personType: AddressPersonType
  title: string
  firstName: string
  lastName: string
  phone: string
  phoneDigits: string
  city: string
  district: string
  neighborhood: string
  addressLine: string
  postalCode: string
  companyName?: string
  taxOffice?: string
  taxNumber?: string
}

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const uiStore = useUiStore()
const validation = useFormValidation()
const toast = useToast()

// Adim 0 (Odeme adimina gecmeden once) durumu
const guestEmail = ref<string>('')
const authGatePassed = ref<boolean>(false)
const authContactInput = ref<string>('')
const authContactError = ref<string>('')

// Adim 1 / 2 durumu
const step = ref<CheckoutStep>(1)
const billingSameAsDelivery = ref<boolean>(false)
const deliveryAddresses = ref<SavedCheckoutAddress[]>([])
const billingAddresses = ref<SavedCheckoutAddress[]>([])
const selectedDeliveryId = ref<string>('')
const selectedBillingId = ref<string>('')
const pickupInStore = ref<boolean>(false)
const selectedStore = ref<string>('SuperStep İstinyePark')

// Yeni Adres Ekle Sag Cekmecesi
const addressDrawerOpen = ref<boolean>(false)
const addressDrawerTarget = ref<AddressTarget>('delivery')
const editingAddressId = ref<string | null>(null)
const addressForm = ref({
  personType: 'individual' as AddressPersonType,
  title: '',
  firstName: '',
  lastName: '',
  phone: '',
  city: '',
  district: '',
  neighborhood: '',
  addressLine: '',
  postalCode: '',
  companyName: '',
  taxOffice: '',
  taxNumber: '',
})
const addressErrors = ref({
  title: '',
  firstName: '',
  lastName: '',
  phone: '',
  city: '',
  district: '',
  neighborhood: '',
  addressLine: '',
  companyName: '',
  taxOffice: '',
  taxNumber: '',
})

// Arama kutulu Il / Ilce / Mahalle acilir panelleri
const openDropdown = ref<LocationDropdownKey>(null)
const citySearch = ref<string>('')
const districtSearch = ref<string>('')
const neighborhoodSearch = ref<string>('')

// Adim 2: Odeme Secenekleri
const activePaymentTab = ref<PaymentTabKey>('credit-card')
const cardNumber = ref<string>('')
const cardHolder = ref<string>('')
const expiryDate = ref<string>('')
const cvv = ref<string>('')
const selectedInstallment = ref<number>(1)
const contractsAccepted = ref<boolean>(false)
const contractError = ref<string>('')
const cvcInfoOpen = ref<boolean>(false)
const altPayPhone = ref<string>('')
const paymentErrors = ref<Record<'cardNumber' | 'cardHolder' | 'expiryDate' | 'cvv', string>>({
  cardNumber: '',
  cardHolder: '',
  expiryDate: '',
  cvv: '',
})
const submitting = ref<boolean>(false)

// Sozlesme / Aydinlatma modali
const activeLegalModal = ref<'kvkk' | 'pre-info' | 'distance-sales' | 'withdrawal' | null>(null)

const storeList = [
  'SuperStep İstinyePark',
  'SuperStep Akasya AVM',
  'SuperStep Zorlu Center',
  'SuperStep Vega AVM Yalova',
]

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape') {
    if (openDropdown.value) {
      openDropdown.value = null
    } else if (addressDrawerOpen.value) {
      addressDrawerOpen.value = false
    } else if (activeLegalModal.value) {
      activeLegalModal.value = null
    }
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('keydown', handleKeydown)
    const saved = sessionStorage.getItem('superstep_guest_email') || ''
    if (saved) guestEmail.value = saved
    if (route.query.guest === '1' || saved) {
      authGatePassed.value = true
    }
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', handleKeydown)
  }
})

watch(
  () => route.query.guest,
  (val) => {
    if (val === '1') authGatePassed.value = true
  }
)

watch(
  step,
  (currentStep: CheckoutStep): void => {
    uiStore.setCheckoutStep(currentStep)
  },
  { immediate: true }
)

const showAuthGate = computed<boolean>(
  () => !authStore.isAuthenticated && !authGatePassed.value
)

const activeDeliveryAddress = computed<SavedCheckoutAddress | null>(
  () => deliveryAddresses.value.find((a) => a.id === selectedDeliveryId.value) ?? null
)

const extraCartDiscount = computed<number>(() => {
  const eligibleTotal = cartStore.items.reduce(
    (sum, item) => sum + (item.app15Eligible ? item.price * item.quantity : 0),
    0
  )
  return Math.round(eligibleTotal * 0.15 * 100) / 100
})

const totalDiscounts = computed<number>(
  () => Math.round((extraCartDiscount.value + cartStore.discount) * 100) / 100
)

const shippingCost = computed<number>(() => {
  if (!activeDeliveryAddress.value || pickupInStore.value) return 0
  return 99.9
})

const total = computed<number>(() =>
  Math.max(0, cartStore.subtotal - totalDiscounts.value) + shippingCost.value
)

// Arama kutulu Il / Ilce / Mahalle filtreleri
const filteredCities = computed(() => {
  const q = citySearch.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return TURKEY_PROVINCES
  return TURKEY_PROVINCES.filter((p) => p.name.toLocaleLowerCase('tr-TR').includes(q))
})

const selectedProvinceObj = computed(
  () => TURKEY_PROVINCES.find((p) => p.name === addressForm.value.city) ?? null
)

const filteredDistricts = computed(() => {
  const list = selectedProvinceObj.value?.districts ?? []
  const q = districtSearch.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return list
  return list.filter((d) => d.name.toLocaleLowerCase('tr-TR').includes(q))
})

const selectedDistrictObj = computed(
  () => selectedProvinceObj.value?.districts.find((d) => d.name === addressForm.value.district) ?? null
)

const filteredNeighborhoods = computed(() => {
  const list = selectedDistrictObj.value?.neighborhoods ?? []
  const q = neighborhoodSearch.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return list
  return list.filter((n) => n.toLocaleLowerCase('tr-TR').includes(q))
})

const showInstallmentOptions = computed<boolean>(
  () => cardNumber.value.replace(/\\D/g, '').length >= 6
)

const installmentRows = computed(() => {
  const base = total.value
  return [
    { count: 1, label: 'Tek Çekim', monthly: base, total: base },
    { count: 2, label: '2 Taksit', monthly: base / 2, total: base },
    { count: 3, label: '3 Taksit', monthly: base / 3, total: base },
  ]
})

function formatTLFull(val: number): string {
  return (
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' TL'
  )
}

function itemImageUrl(item: StoreCartItem): string {
  if (typeof item.image === 'string') return item.image
  return item.image?.url || ''
}

function formatPhoneMask(raw: string): string {
  let digits = raw.replace(/\\D/g, '')
  if (!digits) return ''
  if (!digits.startsWith('0')) {
    digits = digits.startsWith('5') ? '0' + digits : '0' + digits
  }
  digits = digits.slice(0, 11)
  if (digits.length <= 1) return digits
  const area = digits.slice(1, 4)
  const mid = digits.slice(4, 7)
  const last = digits.slice(7, 11)
  if (digits.length <= 4) return '0 (' + area
  if (digits.length <= 7) return '0 (' + area + ') ' + mid
  return '0 (' + area + ') ' + mid + '-' + last
}

function onPhoneInput(event: Event): void {
  const target = event.target as HTMLInputElement
  addressForm.value.phone = formatPhoneMask(target.value)
}

function onCardNumberInput(event: Event): void {
  const target = event.target as HTMLInputElement
  const digits = target.value.replace(/\\D/g, '').slice(0, 16)
  cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim()
}

function onExpiryInput(event: Event): void {
  const target = event.target as HTMLInputElement
  const digits = target.value.replace(/\\D/g, '').slice(0, 4)
  expiryDate.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits
}

function onCvvInput(event: Event): void {
  const target = event.target as HTMLInputElement
  cvv.value = target.value.replace(/\\D/g, '').slice(0, 4)
}

function handleAuthGateContinue(): void {
  authContactError.value = ''
  const raw = authContactInput.value.trim()
  const isEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(raw)
  const digits = raw.replace(/\\D/g, '')
  const isPhone = digits.length >= 10 && digits.length <= 12

  if (!isEmail && !isPhone) {
    authContactError.value = 'Lütfen geçerli bir e-posta adresi veya cep telefonu numarası girin.'
    return
  }

  if (isEmail) {
    guestEmail.value = raw
    if (import.meta.client) sessionStorage.setItem('superstep_guest_email', raw)
  }

  authGatePassed.value = true
  toast.success('Bilgiler doğrulandı, teslimat adımına geçiliyor.')
}

function resetAddressErrors(): void {
  addressErrors.value = {
    title: '',
    firstName: '',
    lastName: '',
    phone: '',
    city: '',
    district: '',
    neighborhood: '',
    addressLine: '',
    companyName: '',
    taxOffice: '',
    taxNumber: '',
  }
}

function openAddressDrawer(target: AddressTarget, existing?: SavedCheckoutAddress): void {
  addressDrawerTarget.value = target
  openDropdown.value = null
  citySearch.value = ''
  districtSearch.value = ''
  neighborhoodSearch.value = ''
  resetAddressErrors()

  if (existing) {
    editingAddressId.value = existing.id
    addressForm.value = {
      personType: existing.personType,
      title: existing.title,
      firstName: existing.firstName,
      lastName: existing.lastName,
      phone: existing.phone,
      city: existing.city,
      district: existing.district,
      neighborhood: existing.neighborhood,
      addressLine: existing.addressLine,
      postalCode: existing.postalCode,
      companyName: existing.companyName || '',
      taxOffice: existing.taxOffice || '',
      taxNumber: existing.taxNumber || '',
    }
  } else {
    editingAddressId.value = null
    const nameParts = (authStore.user?.name || '').trim().split(/\\s+/)
    addressForm.value = {
      personType: 'individual',
      title: '',
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
      phone: '',
      city: '',
      district: '',
      neighborhood: '',
      addressLine: '',
      postalCode: '',
      companyName: '',
      taxOffice: '',
      taxNumber: '',
    }
  }

  addressDrawerOpen.value = true
}

function toggleLocationDropdown(key: LocationDropdownKey): void {
  if (key === 'district' && !addressForm.value.city) {
    toast.info('Önce il seçiniz.')
    return
  }
  if (key === 'neighborhood' && !addressForm.value.district) {
    toast.info('Önce ilçe seçiniz.')
    return
  }
  openDropdown.value = openDropdown.value === key ? null : key
  if (key === 'city') citySearch.value = ''
  if (key === 'district') districtSearch.value = ''
  if (key === 'neighborhood') neighborhoodSearch.value = ''
}

function pickCity(cityName: string): void {
  addressForm.value.city = cityName
  addressForm.value.district = ''
  addressForm.value.neighborhood = ''
  const prov = TURKEY_PROVINCES.find((p) => p.name === cityName)
  if (prov && !addressForm.value.postalCode) {
    addressForm.value.postalCode = prov.plate + '000'
  }
  openDropdown.value = null
}

function pickDistrict(districtName: string): void {
  addressForm.value.district = districtName
  addressForm.value.neighborhood = ''
  openDropdown.value = null
}

function pickNeighborhood(neighborhoodName: string): void {
  addressForm.value.neighborhood = neighborhoodName
  openDropdown.value = null
}

function saveAddressFromDrawer(): void {
  resetAddressErrors()
  const errs = addressErrors.value

  if (!addressForm.value.title.trim()) errs.title = 'Adres başlığı zorunludur.'
  if (!addressForm.value.firstName.trim()) errs.firstName = 'Ad zorunludur.'
  if (!addressForm.value.lastName.trim()) errs.lastName = 'Soyad zorunludur.'

  const digits = addressForm.value.phone.replace(/\\D/g, '')
  if (digits.length < 10) errs.phone = 'Geçerli bir cep telefonu numarası giriniz.'

  if (!addressForm.value.city) errs.city = 'İl seçiniz.'
  if (!addressForm.value.district) errs.district = 'İlçe seçiniz.'
  if (!addressForm.value.neighborhood) errs.neighborhood = 'Mahalle seçiniz.'
  if (addressForm.value.addressLine.trim().length < 5) {
    errs.addressLine = 'Açık adres giriniz.'
  }

  if (addressForm.value.personType === 'corporate') {
    if (!addressForm.value.companyName.trim()) errs.companyName = 'Firma adı zorunludur.'
    if (!addressForm.value.taxOffice.trim()) errs.taxOffice = 'Vergi dairesi zorunludur.'
    if (addressForm.value.taxNumber.replace(/\\D/g, '').length < 10) {
      errs.taxNumber = 'Geçerli bir vergi numarası giriniz.'
    }
  }

  if (Object.values(errs).some((m) => m.length > 0)) return

  const prov = TURKEY_PROVINCES.find((p) => p.name === addressForm.value.city)
  const record: SavedCheckoutAddress = {
    id: editingAddressId.value || 'addr-' + Date.now(),
    personType: addressForm.value.personType,
    title: addressForm.value.title.trim(),
    firstName: addressForm.value.firstName.trim(),
    lastName: addressForm.value.lastName.trim(),
    phone: formatPhoneMask(digits),
    phoneDigits: digits.startsWith('0') ? digits : '0' + digits,
    city: addressForm.value.city,
    district: addressForm.value.district,
    neighborhood: addressForm.value.neighborhood,
    addressLine: addressForm.value.addressLine.trim(),
    postalCode: addressForm.value.postalCode.trim() || (prov ? prov.plate + '000' : ''),
    companyName: addressForm.value.companyName.trim() || undefined,
    taxOffice: addressForm.value.taxOffice.trim() || undefined,
    taxNumber: addressForm.value.taxNumber.trim() || undefined,
  }

  const list = addressDrawerTarget.value === 'delivery' ? deliveryAddresses : billingAddresses
  const existingIdx = list.value.findIndex((item) => item.id === record.id)

  if (existingIdx !== -1) {
    list.value.splice(existingIdx, 1, record)
  } else {
    list.value.push(record)
  }

  if (addressDrawerTarget.value === 'delivery') {
    const wasFirst = deliveryAddresses.value.length === 1 && existingIdx === -1
    selectedDeliveryId.value = record.id
    if (wasFirst) {
      billingSameAsDelivery.value = true
    }
  } else {
    selectedBillingId.value = record.id
  }

  addressDrawerOpen.value = false
  toast.success(existingIdx !== -1 ? 'Adres güncellendi.' : 'Adres kaydedildi.')
}

function deleteAddress(target: AddressTarget, id: string): void {
  const list = target === 'delivery' ? deliveryAddresses : billingAddresses
  const next = list.value.filter((a) => a.id !== id)
  list.value = next
  if (target === 'delivery') {
    selectedDeliveryId.value = next[0]?.id ?? ''
    if (!next.length) {
      pickupInStore.value = false
      billingSameAsDelivery.value = false
    }
  } else {
    selectedBillingId.value = next[0]?.id ?? ''
  }
  toast.info('Adres silindi.')
}

function handleStorePickupClick(): void {
  if (!activeDeliveryAddress.value) {
    toast.info('Mağazadan teslim alabilmek için önce bir adres eklemelisiniz.')
    return
  }
  pickupInStore.value = !pickupInStore.value
}

function goToPaymentStep(): void {
  if (!activeDeliveryAddress.value) {
    toast.error('Devam etmek için önce bir teslimat adresi eklemelisiniz.')
    openAddressDrawer('delivery')
    return
  }
  if (!billingSameAsDelivery.value && !selectedBillingId.value) {
    billingSameAsDelivery.value = true
  }
  step.value = 2
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToTop(): void {
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}

function validatePaymentStep(): boolean {
  paymentErrors.value = { cardNumber: '', cardHolder: '', expiryDate: '', cvv: '' }
  contractError.value = ''

  if (activePaymentTab.value === 'credit-card') {
    const cardRes = validation.cardNumber(cardNumber.value)
    const expRes = validation.expiryDate(expiryDate.value)
    const cvvRes = validation.cvv(cvv.value)
    if (!cardRes.valid) paymentErrors.value.cardNumber = cardRes.message
    if (cardHolder.value.trim().length < 3) paymentErrors.value.cardHolder = 'Kart sahibi adını giriniz.'
    if (!expRes.valid) paymentErrors.value.expiryDate = expRes.message
    if (!cvvRes.valid) paymentErrors.value.cvv = cvvRes.message
  }

  if (!contractsAccepted.value) {
    contractError.value = 'Siparişi tamamlamak için sözleşmeleri onaylamanız gerekir.'
  }

  const hasFieldErr = Object.values(paymentErrors.value).some((m) => m.length > 0)
  return !hasFieldErr && !contractError.value
}

function mapOrderItems(items: StoreCartItem[]): StoreOrderItem[] {
  return items.map((item: StoreCartItem): StoreOrderItem => ({
    productId: item.productId,
    slug: item.slug,
    brand: item.brand,
    name: item.name,
    image: itemImageUrl(item),
    color: item.color,
    size: item.size,
    price: item.price,
    quantity: item.quantity,
  }))
}

async function submitOrder(): Promise<void> {
  if (!activeDeliveryAddress.value) {
    step.value = 1
    toast.error('Lütfen teslimat adresi seçin.')
    return
  }
  if (!validatePaymentStep() || !cartStore.items.length) return

  submitting.value = true
  const orderNumber = 'SS-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-6)
  const orderItems = mapOrderItems(cartStore.items)
  const addr = activeDeliveryAddress.value
  const mappedMethod: PaymentMethod =
    activePaymentTab.value === 'credit-card' ? 'credit-card' : 'bank-transfer'

  const orderInput: OrderCreateInput = {
    id: orderNumber,
    orderNumber,
    total: total.value,
    subtotal: cartStore.subtotal,
    discount: totalDiscounts.value,
    shipping: shippingCost.value,
    paymentMethod: mappedMethod,
    email: authStore.user?.email || guestEmail.value || undefined,
    userId: authStore.user?.id,
    address: {
      fullName: addr.firstName + ' ' + addr.lastName,
      phone: addr.phone,
      city: addr.city,
      district: addr.district,
      address: pickupInStore.value
        ? 'Mağazadan Teslim: ' + selectedStore.value
        : addr.addressLine + ' ' + addr.neighborhood,
      addressLine: pickupInStore.value
        ? 'Mağazadan Teslim: ' + selectedStore.value
        : addr.addressLine + ' ' + addr.neighborhood,
    },
    items: orderItems,
  }

  try {
    const createdId = await ordersStore.createOrder(orderInput)
    authStore.addOrder({ ...orderInput, id: createdId })
    cartStore.clearCart()
    if (import.meta.client) sessionStorage.removeItem('superstep_guest_email')
    toast.success('Siparişin oluşturuldu.')
    await router.push({ path: '/siparis-onayi', query: { order: orderNumber } })
  } catch {
    toast.error('Sipariş oluşturulamadı. Lütfen tekrar dene.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <!-- ADIM 0: ODEME ADIMINA GECMEDEN ONCE -->
  <section
    v-if="showAuthGate"
    class="mx-auto flex max-w-[490px] flex-col items-center pb-16 pt-6 text-center sm:pt-10"
  >
    <h1 class="text-[24px] font-bold tracking-tight text-neutral-950 sm:text-[26px]">
      Ödeme adımına geçmeden önce
    </h1>
    <p class="mt-2.5 text-[15px] text-neutral-800">
      Üye ol veya giriş yap
    </p>

    <form class="mt-7 w-full" novalidate @submit.prevent="handleAuthGateContinue">
      <input
        v-model="authContactInput"
        type="text"
        autocomplete="email"
        placeholder="E-posta veya cep telefonu numarası"
        class="h-[48px] w-full rounded-md border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
        :class="authContactError ? 'border-[#c8102e] focus:border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
      />
      <p v-if="authContactError" class="mt-2 text-left text-[12px] text-[#c8102e]">
        {{ authContactError }}
      </p>

      <p class="mx-auto mt-5 max-w-[380px] text-[12px] leading-[1.6] text-neutral-800">
        Doğrulama süreçleri kapsamındaki kişisel veri işleme faaliyetine ilişkin
        <button
          type="button"
          class="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-75"
          @click="activeLegalModal = 'kvkk'"
        >
          Aydınlatma Metni
        </button>'ni inceleyebilirsin.
      </p>

      <button
        type="submit"
        class="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
      >
        Devam Et
      </button>
    </form>

    <NuxtLink
      to="/odeme-misafir"
      class="mt-8 inline-block border-b border-neutral-900 pb-0.5 text-[14px] font-medium text-neutral-950 transition-opacity hover:opacity-70"
    >
      Üye Olmadan Devam Et
    </NuxtLink>
  </section>

  <!-- ADIM 1 & 2: ADRES & KARGO BILGILERI -> ODEME SECENEKLERI -->
  <div v-else>
    <!-- Ust Yatay Adim Cubugu -->
    <nav
      aria-label="Ödeme adımları"
      class="mb-7 flex flex-wrap items-center gap-3 text-[12.5px] sm:gap-4"
    >
      <button
        type="button"
        class="cursor-pointer transition-colors"
        :class="step === 1 ? 'font-medium text-neutral-950' : 'text-neutral-400 hover:text-neutral-700'"
        @click="step = 1"
      >
        1. Adres &amp; Kargo Bilgileri
      </button>
      <ArrowRight :size="13" :stroke-width="1.5" class="text-neutral-300" aria-hidden="true" />
      <button
        type="button"
        class="transition-colors"
        :class="step === 2 ? 'font-medium text-neutral-950' : 'text-neutral-400'"
        :disabled="!activeDeliveryAddress"
        @click="activeDeliveryAddress && (step = 2)"
      >
        2. Ödeme Seçenekleri
      </button>
      <ArrowRight :size="13" :stroke-width="1.5" class="text-neutral-300" aria-hidden="true" />
      <span class="text-neutral-400">3. Onay</span>
    </nav>

    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
      <!-- SOL ANA ALAN -->
      <div>
        <!-- ==================== ADIM 1 ==================== -->
        <template v-if="step === 1">
          <div class="overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <!-- Teslimat Adresi -->
            <div class="flex flex-wrap items-center justify-between gap-3 bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Teslimat Adresi
              </h2>
              <label class="inline-flex cursor-pointer items-center gap-2 text-[12.5px] text-neutral-800 select-none">
                <input
                  v-model="billingSameAsDelivery"
                  type="checkbox"
                  class="size-[18px] cursor-pointer rounded border-neutral-300 accent-[#1a1a1a]"
                />
                <span>Fatura adresim aynı</span>
              </label>
            </div>

            <div class="px-6 py-6">
              <p class="text-[13px] text-neutral-700">
                Lütfen bir teslimat adresi seç
              </p>

              <!-- Adres yoksa kucuk buton, varsa kare kart + es boyutta Yeni Adres Ekle karti -->
              <div v-if="!deliveryAddresses.length" class="mt-4">
                <button
                  type="button"
                  class="inline-flex h-[46px] min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 text-[13px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                  @click="openAddressDrawer('delivery')"
                >
                  <Plus :size="14" :stroke-width="2" />
                  <span>Yeni Adres Ekle</span>
                </button>
              </div>

              <div v-else class="mt-4 flex flex-wrap gap-3">
                <div
                  v-for="addr in deliveryAddresses"
                  :key="addr.id"
                  role="button"
                  tabindex="0"
                  class="flex min-h-[192px] w-[190px] cursor-pointer flex-col justify-between rounded-lg p-4 text-left transition-colors"
                  :class="selectedDeliveryId === addr.id ? 'border-[1.8px] border-neutral-950 bg-white' : 'border border-neutral-200 bg-white hover:border-neutral-400'"
                  @click="selectedDeliveryId = addr.id"
                  @keydown.enter="selectedDeliveryId = addr.id"
                >
                  <div>
                    <div class="flex items-center gap-2">
                      <span
                        class="grid size-[16px] shrink-0 place-items-center rounded-full border"
                        :class="selectedDeliveryId === addr.id ? 'border-neutral-300 bg-white' : 'border-neutral-300 bg-white'"
                      >
                        <span
                          v-if="selectedDeliveryId === addr.id"
                          class="size-[10px] rounded-full bg-[#1a1a1a]"
                        />
                      </span>
                      <span class="text-[12px] font-bold text-neutral-950">
                        {{ selectedDeliveryId === addr.id ? 'Seçtiğin Adres' : addr.title }}
                      </span>
                    </div>

                    <p class="mt-3 text-[11.5px] leading-[1.48] text-neutral-700 break-words">
                      <span class="block">{{ addr.title }}</span>
                      <span>{{ addr.phoneDigits }} {{ addr.addressLine }} {{ addr.district }} / {{ addr.city }}</span>
                    </p>
                  </div>

                  <div class="mt-4 flex items-center justify-between pt-2 text-[11.5px] text-neutral-700">
                    <button
                      type="button"
                      class="cursor-pointer underline underline-offset-2 hover:text-black"
                      @click.stop="openAddressDrawer('delivery', addr)"
                    >
                      düzenle
                    </button>
                    <button
                      type="button"
                      class="cursor-pointer underline underline-offset-2 hover:text-[#c8102e]"
                      @click.stop="deleteAddress('delivery', addr.id)"
                    >
                      sil
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  class="flex min-h-[192px] w-[190px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 text-[12.5px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                  @click="openAddressDrawer('delivery')"
                >
                  <Plus :size="14" :stroke-width="2" />
                  <span>Yeni Adres Ekle</span>
                </button>
              </div>
            </div>

            <!-- Fatura Adresi (Fatura adresim ayni secili degilse) -->
            <template v-if="!billingSameAsDelivery">
              <div class="border-t border-neutral-200 bg-[#f4f4f4] px-6 py-4">
                <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                  Fatura Adresi
                </h2>
              </div>

              <div class="px-6 py-6">
                <p class="text-[13px] text-neutral-700">
                  Lütfen bir fatura adresi seç
                </p>

                <div v-if="!billingAddresses.length" class="mt-4">
                  <button
                    type="button"
                    class="inline-flex h-[46px] min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 text-[13px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                    @click="openAddressDrawer('billing')"
                  >
                    <Plus :size="14" :stroke-width="2" />
                    <span>Yeni Adres Ekle</span>
                  </button>
                </div>

                <div v-else class="mt-4 flex flex-wrap gap-3">
                  <div
                    v-for="addr in billingAddresses"
                    :key="addr.id"
                    role="button"
                    tabindex="0"
                    class="flex min-h-[192px] w-[190px] cursor-pointer flex-col justify-between rounded-lg p-4 text-left transition-colors"
                    :class="selectedBillingId === addr.id ? 'border-[1.8px] border-neutral-950 bg-white' : 'border border-neutral-200 bg-white hover:border-neutral-400'"
                    @click="selectedBillingId = addr.id"
                    @keydown.enter="selectedBillingId = addr.id"
                  >
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="grid size-[16px] shrink-0 place-items-center rounded-full border border-neutral-300 bg-white">
                          <span
                            v-if="selectedBillingId === addr.id"
                            class="size-[10px] rounded-full bg-[#1a1a1a]"
                          />
                        </span>
                        <span class="text-[12px] font-bold text-neutral-950">
                          {{ selectedBillingId === addr.id ? 'Seçtiğin Adres' : addr.title }}
                        </span>
                      </div>
                      <p class="mt-3 text-[11.5px] leading-[1.48] text-neutral-700 break-words">
                        <span class="block">{{ addr.title }}</span>
                        <span>{{ addr.phoneDigits }} {{ addr.addressLine }} {{ addr.district }} / {{ addr.city }}</span>
                      </p>
                    </div>
                    <div class="mt-4 flex items-center justify-between pt-2 text-[11.5px] text-neutral-700">
                      <button
                        type="button"
                        class="cursor-pointer underline underline-offset-2 hover:text-black"
                        @click.stop="openAddressDrawer('billing', addr)"
                      >
                        düzenle
                      </button>
                      <button
                        type="button"
                        class="cursor-pointer underline underline-offset-2 hover:text-[#c8102e]"
                        @click.stop="deleteAddress('billing', addr.id)"
                      >
                        sil
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    class="flex min-h-[192px] w-[190px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 text-[12.5px] font-semibold text-neutral-950 transition-colors hover:border-neutral-900"
                    @click="openAddressDrawer('billing')"
                  >
                    <Plus :size="14" :stroke-width="2" />
                    <span>Yeni Adres Ekle</span>
                  </button>
                </div>
              </div>
            </template>

            <!-- Magazadan Teslimat -->
            <div class="border-t border-neutral-200 bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Mağazadan Teslimat
              </h2>
            </div>

            <div class="px-6 py-6">
              <button
                type="button"
                class="flex h-[156px] w-[156px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border p-4 text-center transition-colors"
                :class="pickupInStore ? 'border-neutral-950 bg-neutral-50 text-neutral-950' : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'"
                @click="handleStorePickupClick"
              >
                <Store :size="20" :stroke-width="1.6" />
                <span class="text-[12px] font-bold text-neutral-900">Mağazadan Teslim Al</span>
              </button>

              <p v-if="!activeDeliveryAddress" class="mt-4 text-[12.5px] text-neutral-700">
                Mağazadan teslim alabilmek için önce bir adres eklemelisiniz.
              </p>

              <div v-else-if="pickupInStore" class="mt-4 max-w-sm">
                <label class="block text-[12px] font-semibold text-neutral-800">Teslim Alınacak Mağaza</label>
                <select
                  v-model="selectedStore"
                  class="mt-1.5 h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-[13px] outline-none focus:border-black"
                >
                  <option v-for="st in storeList" :key="st" :value="st">{{ st }}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Kargo Secenekleri (gercek sitedeki 2 kolonlu tasarim + Kaydet ve Devam Et) -->
          <div class="mt-4 overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <div class="bg-[#f4f4f4] px-6 py-4">
              <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
                Kargo Seçenekleri
              </h2>
            </div>

            <div class="px-6 py-6">
              <p v-if="!activeDeliveryAddress" class="text-[12.5px] text-neutral-700">
                Devam etmek için bir teslimat adresi seçin.
              </p>

              <template v-else>
                <p class="text-[12.5px] text-neutral-700">
                  Şunun için bir teslimat seçeneği seç:
                  <strong class="font-medium uppercase text-neutral-900">{{ activeDeliveryAddress.city }}</strong>
                </p>

                <div class="mt-4 grid grid-cols-1 items-center gap-6 md:grid-cols-[290px_minmax(0,1fr)]">
                  <!-- Sol urun kutusu -->
                  <div class="rounded-lg border border-neutral-200 bg-white p-4">
                    <p class="border-b border-neutral-100 pb-2.5 text-[11.5px] text-neutral-700">
                      <strong class="font-bold text-neutral-950">Superstep</strong> tarafından gönderilecek ürünler
                    </p>
                    <div class="mt-3 space-y-2.5">
                      <div
                        v-for="item in cartStore.items"
                        :key="'ship-' + item.key"
                        class="flex items-center gap-3"
                      >
                        <div class="flex size-[52px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-1">
                          <img
                            v-if="itemImageUrl(item)"
                            :src="itemImageUrl(item)"
                            :alt="item.name"
                            class="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <p class="line-clamp-2 text-[11.5px] leading-snug text-neutral-800">
                          {{ item.name }}
                        </p>
                      </div>
                    </div>
                  </div>

                  <!-- Sag kargo secenegi -->
                  <div class="flex items-center justify-between gap-4">
                    <div>
                      <p class="text-[13.5px] font-bold text-neutral-950">
                        {{ pickupInStore ? 'Mağazadan Teslimat' : 'Standart Teslimat' }}
                      </p>
                      <p class="mt-1 text-[12px] leading-snug text-neutral-500">
                        {{ pickupInStore ? selectedStore + ' mağazasından ücretsiz teslim al.' : 'Siparişin 2-5 iş günü arasında kargoya verilecektir.' }}
                      </p>
                    </div>

                    <div class="flex shrink-0 items-center gap-2.5">
                      <span class="text-[12.5px] font-medium text-neutral-800">
                        {{ pickupInStore ? 'Ücretsiz' : '+ 99,90 TL' }}
                      </span>
                      <span class="grid size-[16px] place-items-center rounded-full border border-neutral-300 bg-white">
                        <span class="size-[10px] rounded-full bg-[#1a1a1a]" />
                      </span>
                    </div>
                  </div>
                </div>

                <div class="mt-6">
                  <button
                    type="button"
                    class="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-black"
                    @click="goToPaymentStep"
                  >
                    Kaydet ve Devam Et
                  </button>
                </div>
              </template>
            </div>
          </div>
        </template>

        <!-- ==================== ADIM 2: ODEME SECENEKLERI ==================== -->
        <template v-else>
          <!-- 4'lu Odeme Sekme Seridi -->
          <div class="flex flex-wrap items-end gap-2">
            <button
              type="button"
              class="relative flex h-[54px] cursor-pointer items-center justify-center rounded-t-lg border px-5 text-[13px] transition-colors"
              :class="
                activePaymentTab === 'credit-card'
                  ? 'z-10 -mb-px border-neutral-200 border-b-white bg-white font-bold text-neutral-950'
                  : 'border-neutral-200 bg-white/80 font-medium text-neutral-600 hover:text-black'
              "
              @click="activePaymentTab = 'credit-card'"
            >
              Kredi Kartı ile Öde
            </button>

            <button
              type="button"
              class="relative flex h-[54px] cursor-pointer items-center justify-center gap-1.5 rounded-t-lg border px-4 transition-colors"
              :class="
                activePaymentTab === 'garanti-pay'
                  ? 'z-10 -mb-px border-neutral-200 border-b-white bg-white'
                  : 'border-neutral-200 bg-white/80 opacity-85 hover:opacity-100'
              "
              @click="activePaymentTab = 'garanti-pay'"
            >
              <svg class="size-4 text-[#58a846]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="6.5" r="3.2" />
                <circle cx="17.5" cy="12" r="3.2" />
                <circle cx="12" cy="17.5" r="3.2" />
                <circle cx="6.5" cy="12" r="3.2" />
              </svg>
              <span class="text-[13px] font-semibold tracking-tight text-neutral-700">Garanti</span>
              <span class="text-[15px] font-extrabold italic tracking-tight text-[#58a846]">pay</span>
            </button>

            <button
              type="button"
              class="relative flex h-[54px] cursor-pointer items-center justify-center gap-2 rounded-t-lg border px-4 transition-colors"
              :class="
                activePaymentTab === 'bnpl'
                  ? 'z-10 -mb-px border-neutral-200 border-b-white bg-white'
                  : 'border-neutral-200 bg-white/80 opacity-85 hover:opacity-100'
              "
              @click="activePaymentTab = 'bnpl'"
            >
              <span class="grid size-5 place-items-center rounded-full bg-[#5b718f] text-[10px] font-bold text-white">H</span>
              <span class="text-left text-[11px] font-bold leading-[1.15] text-neutral-600">
                Hemen Al<br />Sonra Öde
              </span>
            </button>

            <button
              type="button"
              class="relative flex h-[54px] cursor-pointer items-center justify-center gap-1 rounded-t-lg border px-4 transition-colors"
              :class="
                activePaymentTab === 'world-pay'
                  ? 'z-10 -mb-px border-neutral-200 border-b-white bg-white'
                  : 'border-neutral-200 bg-white/80 opacity-85 hover:opacity-100'
              "
              @click="activePaymentTab = 'world-pay'"
            >
              <span class="text-[9.5px] font-extrabold tracking-widest text-[#7c3b8e]">WORLD</span>
              <span class="text-[16px] font-black italic tracking-tight text-[#b468c8]">PAY</span>
            </button>
          </div>

          <!-- Ana Odeme Karti -->
          <div class="overflow-hidden rounded-b-lg rounded-tr-lg border border-neutral-200 bg-white">
            <!-- Kart Ust Baslik Satiri -->
            <div class="grid grid-cols-1 border-b border-neutral-200 md:grid-cols-2">
              <div class="px-6 py-4 text-[14.5px] font-bold text-neutral-950">
                {{
                  activePaymentTab === 'credit-card'
                    ? 'Kredi Kartı İle Ödeme'
                    : activePaymentTab === 'garanti-pay'
                      ? 'Garanti Pay İle Ödeme'
                      : activePaymentTab === 'bnpl'
                        ? 'Hemen Al Sonra Öde'
                        : 'World Pay İle Ödeme'
                }}
              </div>
              <div class="hidden px-6 py-4 text-[14.5px] font-bold text-neutral-950 md:block">
                Taksit Seçenekleri
              </div>
            </div>

            <!-- 2 Kolonlu Govde -->
            <div class="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-neutral-200">
              <!-- Sol Kolon: Kart Formu veya Alternatif Odeme -->
              <div class="p-6 pb-8">
                <template v-if="activePaymentTab === 'credit-card'">
                  <p class="text-[12.5px] text-neutral-700">Lütfen kart bilgilerini yaz.</p>

                  <div class="mt-7 space-y-5">
                    <div>
                      <label class="block text-[12.5px] font-medium text-neutral-800">Kart Numarası</label>
                      <input
                        :value="cardNumber"
                        type="text"
                        inputmode="numeric"
                        autocomplete="cc-number"
                        placeholder="____ ____ ____ ____"
                        class="mt-2 h-[42px] w-full rounded-full border px-4 text-[13.5px] tracking-wider text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
                        :class="paymentErrors.cardNumber ? 'border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
                        @input="onCardNumberInput"
                      />
                      <p v-if="paymentErrors.cardNumber" class="mt-1 text-[11px] text-[#c8102e]">
                        {{ paymentErrors.cardNumber }}
                      </p>
                    </div>

                    <div>
                      <label class="block text-[12.5px] font-medium text-neutral-800">Kart Sahibi Adı</label>
                      <input
                        v-model="cardHolder"
                        type="text"
                        autocomplete="cc-name"
                        placeholder="Ad Soyad"
                        class="mt-2 h-[42px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
                        :class="paymentErrors.cardHolder ? 'border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
                      />
                      <p v-if="paymentErrors.cardHolder" class="mt-1 text-[11px] text-[#c8102e]">
                        {{ paymentErrors.cardHolder }}
                      </p>
                    </div>

                    <div class="grid grid-cols-[1.45fr_1fr] gap-3">
                      <div>
                        <label class="block text-[12.5px] font-medium text-neutral-800">Son Kullanma Tarihi</label>
                        <input
                          :value="expiryDate"
                          type="text"
                          inputmode="numeric"
                          autocomplete="cc-exp"
                          placeholder="AA/YY"
                          class="mt-2 h-[42px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
                          :class="paymentErrors.expiryDate ? 'border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
                          @input="onExpiryInput"
                        />
                        <p v-if="paymentErrors.expiryDate" class="mt-1 text-[11px] text-[#c8102e]">
                          {{ paymentErrors.expiryDate }}
                        </p>
                      </div>

                      <div>
                        <label class="block text-[12.5px] font-medium text-neutral-800">CVC/CVV</label>
                        <input
                          :value="cvv"
                          type="text"
                          inputmode="numeric"
                          autocomplete="cc-csc"
                          placeholder="123"
                          class="mt-2 h-[42px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-colors"
                          :class="paymentErrors.cvv ? 'border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
                          @input="onCvvInput"
                        />
                        <p v-if="paymentErrors.cvv" class="mt-1 text-[11px] text-[#c8102e]">
                          {{ paymentErrors.cvv }}
                        </p>
                      </div>
                    </div>

                    <div class="flex flex-col items-end">
                      <button
                        type="button"
                        class="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-neutral-500 hover:text-neutral-800"
                        @click="cvcInfoOpen = !cvcInfoOpen"
                      >
                        <span>CVC nedir?</span>
                        <svg class="h-[18px] w-[26px]" viewBox="0 0 28 18" fill="none" aria-hidden="true">
                          <rect x="0.75" y="0.75" width="26.5" height="16.5" rx="2.25" stroke="#525252" stroke-width="1.2" />
                          <rect x="1" y="4" width="26" height="3.2" fill="#525252" />
                          <rect x="16" y="10" width="8" height="3" rx="0.8" fill="#d4d4d4" />
                        </svg>
                      </button>
                      <p
                        v-if="cvcInfoOpen"
                        class="mt-2 rounded-lg border border-neutral-200 bg-[#fafafa] p-2.5 text-[11px] leading-snug text-neutral-600"
                      >
                        Kartının arka yüzündeki imza bandının sağında yer alan son 3 haneli güvenlik kodudur.
                      </p>
                    </div>
                  </div>
                </template>

                <template v-else>
                  <p class="text-[12.5px] leading-relaxed text-neutral-700">
                    Seçtiğin dijital ödeme yöntemi ile kart bilgilerini paylaşmadan cep telefonuna gelen onay bildirimiyle siparişini güvenle tamamlayabilirsin.
                  </p>
                  <div class="mt-5">
                    <label class="block text-[12.5px] font-medium text-neutral-800">Cep Telefonu (İsteğe Bağlı)</label>
                    <input
                      v-model="altPayPhone"
                      type="tel"
                      placeholder="0 (5__) ___-____"
                      class="mt-2 h-[42px] w-full rounded-full border border-neutral-300 px-4 text-[13.5px] outline-none focus:border-black"
                    />
                  </div>
                </template>
              </div>

              <!-- Sag Kolon: Taksit Secenekleri + Sozlesme + Siparisi Tamamla -->
              <div class="border-t border-neutral-200 p-6 pb-8 md:border-t-0">
                <p class="text-[13.5px] font-medium text-neutral-800">
                  Taksit seçenekleri:
                </p>

                <div v-if="showInstallmentOptions && activePaymentTab === 'credit-card'" class="mt-4 space-y-2">
                  <label
                    v-for="row in installmentRows"
                    :key="row.count"
                    class="flex cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2.5 text-[12px] transition-colors"
                    :class="selectedInstallment === row.count ? 'border-neutral-950 bg-neutral-50' : 'border-neutral-200'"
                  >
                    <span class="flex items-center gap-2">
                      <input
                        v-model="selectedInstallment"
                        type="radio"
                        :value="row.count"
                        class="accent-black"
                      />
                      <span class="font-semibold text-neutral-900">{{ row.label }}</span>
                    </span>
                    <span class="text-neutral-700">
                      {{ row.count === 1 ? formatTLFull(row.total) : row.count + ' x ' + formatTLFull(row.monthly) }}
                    </span>
                  </label>
                </div>

                <label class="mt-6 flex cursor-pointer items-start gap-2.5 text-[11px] leading-[1.6] text-neutral-700 select-none">
                  <input
                    v-model="contractsAccepted"
                    type="checkbox"
                    class="mt-0.5 size-[17px] shrink-0 cursor-pointer rounded border-neutral-300 accent-[#1a1a1a]"
                  />
                  <span>
                    <button
                      type="button"
                      class="cursor-pointer underline underline-offset-2 hover:text-black"
                      @click.prevent="activeLegalModal = 'pre-info'"
                    >
                      Ön Bilgilendirme Koşulları
                    </button>
                    ve
                    <button
                      type="button"
                      class="cursor-pointer underline underline-offset-2 hover:text-black"
                      @click.prevent="activeLegalModal = 'distance-sales'"
                    >
                      Mesafeli Satış Sözleşmesi
                    </button>'ni okudum ve kabul ediyorum.
                    <button
                      type="button"
                      class="cursor-pointer underline underline-offset-2 hover:text-black"
                      @click.prevent="activeLegalModal = 'withdrawal'"
                    >
                      Cayma Hakkında Bilgilendirme
                    </button>
                    okudum ve kabul ediyorum.
                  </span>
                </label>

                <p v-if="contractError" class="mt-2 text-[11.5px] text-[#c8102e]">
                  {{ contractError }}
                </p>

                <button
                  type="button"
                  :disabled="submitting"
                  class="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
                  @click="submitOrder"
                >
                  {{ submitting ? 'Sipariş tamamlanıyor...' : 'Siparişi Tamamla' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Alt 2'li On Bilgilendirme Formu & Mesafeli Satis Sozlesmesi Kartlari -->
          <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article class="rounded-lg border border-neutral-200 bg-white p-6">
              <h3 class="text-[13.5px] font-bold text-neutral-950">Ön Bilgilendirme Formu</h3>
              <p class="mt-3 text-[11.5px] leading-[1.6] text-neutral-700">
                İşbu Ön Bilgilendirme Formu'nun konusu, TÜKETİCİ'NİN, TÜKETİCİ ile SATICI arasındaki mesafeli sözleşmeye ilişkin Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca bilgilendirilmesidir. Ayrıca Mesafeli Sözleşmeler Yönetmeliği'nin 5. Maddesindeki hususlara ilişkin bilgiler de bu Ön Bilgilendirme Formu'nda yer almaktadır.
              </p>
              <button
                type="button"
                class="mt-3 cursor-pointer text-[12px] font-bold text-neutral-950 underline underline-offset-2 hover:opacity-75"
                @click="activeLegalModal = 'pre-info'"
              >
                devamını oku
              </button>
            </article>

            <article class="rounded-lg border border-neutral-200 bg-white p-6">
              <h3 class="text-[13.5px] font-bold text-neutral-950">Mesafeli Satış Sözleşmesi</h3>
              <p class="mt-3 text-[11.5px] leading-[1.6] text-neutral-700">
                İşbu Mesafeli Satış Sözleşmesi'nin konusunu; ("Sözleşme") 6502 sayılı Tüketicinin Korunması Hakkında Kanun ("Kanun") ve Mesafeli Sözleşmeler Yönetmeliği ("Yönetmelik") hükümlerine uygun olarak Eren Perakende ve Tekstil Anonim Şirketi'ne ait www.superstep.com.tr alan adlı internet sitesi (Bundan sonra "SİTE" olarak anılacaktır) üzerinden TÜKETİCİ'nin, SATICI'ya ait ürün veya hizmetin satın alınmasına yönelik elektronik olarak siparişini verdiği, Sözleşme'de belirtilen niteliklere sahip ürün veya hizmetin...
              </p>
              <button
                type="button"
                class="mt-3 cursor-pointer text-[12px] font-bold text-neutral-950 underline underline-offset-2 hover:opacity-75"
                @click="activeLegalModal = 'distance-sales'"
              >
                devamını oku
              </button>
            </article>
          </div>
        </template>
      </div>

      <!-- SAG SIPARIS OZETI -->
      <aside class="lg:sticky lg:top-6">
        <div class="flex items-baseline gap-2 border-b border-neutral-200 pb-3.5">
          <h2 class="text-[16px] font-bold tracking-tight text-neutral-950">
            Sipariş Özeti:
          </h2>
          <span class="text-[12.5px] text-neutral-500">{{ cartStore.itemCount }} Ürün</span>
        </div>

        <!-- Sepet Urun Listesi -->
        <div class="divide-y divide-neutral-100 border-b border-neutral-200 py-4">
          <div
            v-for="item in cartStore.items"
            :key="item.key"
            class="flex items-start gap-3.5 py-2 first:pt-0 last:pb-0"
          >
            <div class="flex size-[64px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-1">
              <img
                v-if="itemImageUrl(item)"
                :src="itemImageUrl(item)"
                :alt="item.name"
                class="max-h-full max-w-full object-contain"
              />
            </div>

            <div class="min-w-0 flex-1">
              <p class="text-[12px] leading-[1.4] text-neutral-900">
                {{ item.name }}
              </p>
              <p class="mt-2 text-[11.5px] text-neutral-700">
                Beden: <strong class="font-bold text-neutral-950">{{ item.size }},</strong>
                <span class="ml-1.5">Adet: <strong class="font-bold text-neutral-950">{{ item.quantity }}</strong></span>
              </p>
              <p class="mt-2 text-right text-[12.5px] font-bold text-neutral-950">
                {{ formatTLFull(item.price * item.quantity) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Tutar Dokumu -->
        <div class="space-y-2.5 border-b border-neutral-200 py-4 text-[12.5px]">
          <div class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Ürünlerin Toplamı ({{ cartStore.itemCount }} Ürün)</span>
            <span class="font-bold text-neutral-950">{{ formatTLFull(cartStore.subtotal) }}</span>
          </div>

          <div v-if="extraCartDiscount > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">SEPETTE EK %15 İNDİRİM</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(extraCartDiscount) }}</span>
          </div>

          <div v-if="shippingCost > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Kargo</span>
            <span class="font-bold text-neutral-950">{{ formatTLFull(shippingCost) }}</span>
          </div>

          <div v-if="cartStore.discount > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">Kupon İndirimi</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(cartStore.discount) }}</span>
          </div>

          <div v-if="totalDiscounts > 0" class="flex items-center justify-between gap-3">
            <span class="text-neutral-700">İndirimler Toplamı</span>
            <span class="font-bold text-neutral-950">-{{ formatTLFull(totalDiscounts) }}</span>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 border-b border-neutral-200 py-4">
          <span class="text-[13.5px] font-medium text-neutral-900">Toplam</span>
          <span class="text-[15px] font-bold text-[#c8102e]">{{ formatTLFull(total) }}</span>
        </div>

        <!-- Adim 1'de Kaydet ve Devam Et -->
        <button
          v-if="step === 1"
          type="button"
          class="mt-6 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
          @click="goToPaymentStep"
        >
          Kaydet ve Devam Et
        </button>

        <!-- Adim 2'de Teslimat Bilgileri Ozeti -->
        <div v-else-if="activeDeliveryAddress" class="mt-6 text-[12px] leading-[1.6] text-neutral-800">
          <h3 class="text-[13px] font-bold text-neutral-950">Teslimat Bilgileri</h3>
          <p class="mt-2">
            {{ pickupInStore ? 'Mağazadan Teslimat: ' + selectedStore : 'Standart Teslimat ile ' + activeDeliveryAddress.title + "'e" }}
          </p>
          <p>{{ activeDeliveryAddress.addressLine }}</p>
          <p>
            {{ activeDeliveryAddress.postalCode ? activeDeliveryAddress.postalCode + ' ' : '' }}{{ activeDeliveryAddress.neighborhood }} / {{ activeDeliveryAddress.district }} / {{ activeDeliveryAddress.city }}
          </p>
          <button
            type="button"
            class="mt-2.5 cursor-pointer text-[12px] font-medium text-neutral-900 underline underline-offset-2 hover:text-black"
            @click="step = 1"
          >
            değiştir
          </button>
        </div>
      </aside>
    </div>

    <!-- Sag Alt Yukari Cik Butonu -->
    <button
      type="button"
      aria-label="Yukarı çık"
      class="fixed bottom-6 right-6 z-30 grid size-9 cursor-pointer place-items-center rounded bg-[#1a1a1a] text-white shadow-md transition-colors hover:bg-black"
      @click="scrollToTop"
    >
      <ChevronUp :size="16" :stroke-width="2" />
    </button>
  </div>

  <!-- SAGDAN ACILAN YENI ADRES EKLE CEKMECESI + SOZLESME MODALI -->
  <Teleport to="body">
    <Transition name="addr-drawer">
      <div
        v-if="addressDrawerOpen"
        class="fixed inset-0 z-[85] flex justify-end bg-black/55"
        role="dialog"
        aria-modal="true"
        aria-label="Yeni Adres Ekle"
        @click.self="addressDrawerOpen = false"
      >
        <aside class="flex h-full w-full max-w-[600px] flex-col overflow-y-auto bg-white px-7 pb-10 pt-6 shadow-2xl sm:px-9">
          <!-- Ust Baslik -->
          <div class="flex items-center justify-between gap-4">
            <h2 class="text-[18px] font-bold tracking-tight text-neutral-950">
              {{ editingAddressId ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}
            </h2>
            <button
              type="button"
              aria-label="Paneli kapat"
              class="grid size-8 cursor-pointer place-items-center text-neutral-700 hover:text-black"
              @click="addressDrawerOpen = false"
            >
              <X :size="19" :stroke-width="1.6" />
            </button>
          </div>

          <!-- BIREYSEL / KURUMSAL Sekmeleri -->
          <div class="mt-6 grid grid-cols-2 gap-3.5">
            <button
              type="button"
              class="h-[46px] cursor-pointer rounded-full border text-[13px] tracking-wide transition-colors"
              :class="
                addressForm.personType === 'individual'
                  ? 'border-neutral-950 font-semibold text-neutral-950'
                  : 'border-neutral-300 font-medium text-neutral-400 hover:border-neutral-500'
              "
              @click="addressForm.personType = 'individual'"
            >
              BİREYSEL
            </button>
            <button
              type="button"
              class="h-[46px] cursor-pointer rounded-full border text-[13px] tracking-wide transition-colors"
              :class="
                addressForm.personType === 'corporate'
                  ? 'border-neutral-950 font-semibold text-neutral-950'
                  : 'border-neutral-300 font-medium text-neutral-400 hover:border-neutral-500'
              "
              @click="addressForm.personType = 'corporate'"
            >
              KURUMSAL
            </button>
          </div>

          <!-- Form -->
          <form class="mt-7 space-y-5" novalidate @submit.prevent="saveAddressFromDrawer">
            <!-- Adres Basligi (yarim genislik hap kutu) -->
            <div class="sm:w-[48%]">
              <label class="block text-[12px] font-semibold text-neutral-900">Adres Başlığı *</label>
              <input
                v-model="addressForm.title"
                type="text"
                class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none transition-colors"
                :class="addressErrors.title ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
              />
              <p v-if="addressErrors.title" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.title }}</p>
            </div>

            <!-- Ad / Soyad -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label class="block text-[12px] font-semibold text-neutral-900">Ad *</label>
                <input
                  v-model="addressForm.firstName"
                  type="text"
                  autocomplete="given-name"
                  class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none transition-colors"
                  :class="addressErrors.firstName ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                />
                <p v-if="addressErrors.firstName" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.firstName }}</p>
              </div>

              <div>
                <label class="block text-[12px] font-semibold text-neutral-900">Soyad *</label>
                <input
                  v-model="addressForm.lastName"
                  type="text"
                  autocomplete="family-name"
                  class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none transition-colors"
                  :class="addressErrors.lastName ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                />
                <p v-if="addressErrors.lastName" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.lastName }}</p>
              </div>
            </div>

            <!-- Kurumsal Ek Alanlar -->
            <div v-if="addressForm.personType === 'corporate'" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label class="block text-[12px] font-semibold text-neutral-900">Firma Adı *</label>
                <input
                  v-model="addressForm.companyName"
                  type="text"
                  class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none"
                  :class="addressErrors.companyName ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                />
                <p v-if="addressErrors.companyName" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.companyName }}</p>
              </div>
              <div>
                <label class="block text-[12px] font-semibold text-neutral-900">Vergi Dairesi *</label>
                <input
                  v-model="addressForm.taxOffice"
                  type="text"
                  class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none"
                  :class="addressErrors.taxOffice ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                />
                <p v-if="addressErrors.taxOffice" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.taxOffice }}</p>
              </div>
              <div>
                <label class="block text-[12px] font-semibold text-neutral-900">Vergi Numarası *</label>
                <input
                  v-model="addressForm.taxNumber"
                  type="text"
                  inputmode="numeric"
                  class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 outline-none"
                  :class="addressErrors.taxNumber ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                />
                <p v-if="addressErrors.taxNumber" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.taxNumber }}</p>
              </div>
            </div>

            <!-- Cep Telefonu -->
            <div>
              <label class="block text-[12px] font-semibold text-neutral-900">Cep Telefonu *</label>
              <input
                :value="addressForm.phone"
                type="tel"
                autocomplete="tel"
                placeholder="0 (5__) ___-____"
                class="mt-2 h-[46px] w-full rounded-full border px-4 text-[13.5px] text-neutral-950 placeholder:text-neutral-500 outline-none transition-colors"
                :class="addressErrors.phone ? 'border-[#c8102e]' : 'border-neutral-400 focus:border-black'"
                @input="onPhoneInput"
              />
              <p v-if="addressErrors.phone" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.phone }}</p>
            </div>

            <!-- Il / Ilce (Arama Panelli Acilir Seciciler) -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <!-- IL -->
              <div class="relative">
                <label class="block text-[12px] font-semibold text-neutral-900">İl *</label>
                <button
                  type="button"
                  class="mt-2 flex h-[46px] w-full cursor-pointer items-center justify-between rounded-full border bg-white px-4 text-left text-[13.5px] transition-colors"
                  :class="
                    openDropdown === 'city'
                      ? 'border-[1.6px] border-neutral-950 text-neutral-950'
                      : addressErrors.city
                        ? 'border-[#c8102e] text-neutral-700'
                        : 'border-neutral-400 text-neutral-900'
                  "
                  @click="toggleLocationDropdown('city')"
                >
                  <span class="truncate">{{ addressForm.city || 'Lütfen seçiniz' }}</span>
                  <ChevronUp v-if="openDropdown === 'city'" :size="17" :stroke-width="1.8" class="shrink-0 text-neutral-800" />
                  <ChevronDown v-else :size="17" :stroke-width="1.6" class="shrink-0 text-neutral-600" />
                </button>
                <p v-if="addressErrors.city" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.city }}</p>

                <!-- Il Arama Paneli -->
                <div
                  v-if="openDropdown === 'city'"
                  class="absolute left-0 right-0 top-[76px] z-30 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xl"
                >
                  <div class="flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5">
                    <Search :size="15" class="shrink-0 text-neutral-400" />
                    <input
                      v-model="citySearch"
                      type="text"
                      placeholder="Search..."
                      class="w-full text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none"
                    />
                  </div>
                  <div class="max-h-[210px] overflow-y-auto py-1">
                    <button
                      type="button"
                      class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] text-neutral-600 hover:bg-neutral-50"
                      @click="pickCity('')"
                    >
                      Lütfen seçiniz
                    </button>
                    <button
                      v-for="prov in filteredCities"
                      :key="prov.name"
                      type="button"
                      class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] transition-colors hover:bg-neutral-100"
                      :class="addressForm.city === prov.name ? 'bg-neutral-100 font-semibold text-black' : 'text-neutral-800'"
                      @click="pickCity(prov.name)"
                    >
                      {{ prov.name }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- ILCE -->
              <div class="relative">
                <label class="block text-[12px] font-semibold text-neutral-900">İlçe *</label>
                <button
                  type="button"
                  class="mt-2 flex h-[46px] w-full cursor-pointer items-center justify-between rounded-full border bg-white px-4 text-left text-[13.5px] transition-colors"
                  :class="
                    openDropdown === 'district'
                      ? 'border-[1.6px] border-neutral-950 text-neutral-950'
                      : addressErrors.district
                        ? 'border-[#c8102e] text-neutral-700'
                        : 'border-neutral-400 text-neutral-900'
                  "
                  @click="toggleLocationDropdown('district')"
                >
                  <span class="truncate" :class="!addressForm.district ? 'text-neutral-400' : 'text-neutral-950'">
                    {{ addressForm.district || (addressForm.city ? 'Lütfen seçiniz' : '') }}
                  </span>
                  <ChevronUp v-if="openDropdown === 'district'" :size="17" :stroke-width="1.8" class="shrink-0 text-neutral-800" />
                  <ChevronDown v-else :size="17" :stroke-width="1.6" class="shrink-0 text-neutral-600" />
                </button>
                <p v-if="addressErrors.district" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.district }}</p>

                <!-- Ilce Arama Paneli -->
                <div
                  v-if="openDropdown === 'district'"
                  class="absolute left-0 right-0 top-[76px] z-30 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xl"
                >
                  <div class="flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5">
                    <Search :size="15" class="shrink-0 text-neutral-400" />
                    <input
                      v-model="districtSearch"
                      type="text"
                      placeholder="Search..."
                      class="w-full text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none"
                    />
                  </div>
                  <div class="max-h-[210px] overflow-y-auto py-1">
                    <button
                      type="button"
                      class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] text-neutral-600 hover:bg-neutral-50"
                      @click="pickDistrict('')"
                    >
                      Lütfen seçiniz
                    </button>
                    <button
                      v-for="dist in filteredDistricts"
                      :key="dist.name"
                      type="button"
                      class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] transition-colors hover:bg-neutral-100"
                      :class="addressForm.district === dist.name ? 'bg-neutral-100 font-semibold text-black' : 'text-neutral-800'"
                      @click="pickDistrict(dist.name)"
                    >
                      {{ dist.name }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- MAHALLE (Arama Panelli Acilir Secici) -->
            <div class="relative">
              <label class="block text-[12px] font-semibold text-neutral-900">Mahalle *</label>
              <button
                type="button"
                class="mt-2 flex h-[46px] w-full cursor-pointer items-center justify-between rounded-full border bg-white px-4 text-left text-[13.5px] transition-colors"
                :class="
                  openDropdown === 'neighborhood'
                    ? 'border-[1.6px] border-neutral-950 text-neutral-950'
                    : addressErrors.neighborhood
                      ? 'border-[#c8102e] text-neutral-700'
                      : 'border-neutral-400 text-neutral-900'
                "
                @click="toggleLocationDropdown('neighborhood')"
              >
                <span class="truncate" :class="!addressForm.neighborhood ? 'text-neutral-500' : 'text-neutral-950'">
                  {{ addressForm.neighborhood || (addressForm.district ? 'Lütfen seçiniz' : '') }}
                </span>
                <ChevronUp v-if="openDropdown === 'neighborhood'" :size="17" :stroke-width="1.8" class="shrink-0 text-neutral-800" />
                <ChevronDown v-else :size="17" :stroke-width="1.6" class="shrink-0 text-neutral-600" />
              </button>
              <p v-if="addressErrors.neighborhood" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.neighborhood }}</p>

              <!-- Mahalle Arama Paneli -->
              <div
                v-if="openDropdown === 'neighborhood'"
                class="absolute left-0 right-0 top-[76px] z-30 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xl"
              >
                <div class="flex items-center gap-2 border-b border-neutral-200 px-3 py-2.5">
                  <Search :size="15" class="shrink-0 text-neutral-400" />
                  <input
                    v-model="neighborhoodSearch"
                    type="text"
                    placeholder="Search..."
                    class="w-full text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none"
                  />
                </div>
                <div class="max-h-[210px] overflow-y-auto py-1">
                  <button
                    type="button"
                    class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] text-neutral-600 hover:bg-neutral-50"
                    @click="pickNeighborhood('')"
                  >
                    Lütfen seçiniz
                  </button>
                  <button
                    v-for="nb in filteredNeighborhoods"
                    :key="nb"
                    type="button"
                    class="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] transition-colors hover:bg-neutral-100"
                    :class="addressForm.neighborhood === nb ? 'bg-neutral-100 font-semibold text-black' : 'text-neutral-800'"
                    @click="pickNeighborhood(nb)"
                  >
                    {{ nb }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Adres -->
            <div>
              <label class="block text-[12px] font-semibold text-neutral-900">Adres *</label>
              <textarea
                v-model="addressForm.addressLine"
                rows="4"
                autocomplete="street-address"
                class="mt-2 w-full rounded-lg border p-3.5 text-[13.5px] text-neutral-950 outline-none transition-colors"
                :class="addressErrors.addressLine ? 'border-[#c8102e]' : 'border-neutral-300 focus:border-black'"
              />
              <p v-if="addressErrors.addressLine" class="mt-1 text-[11px] text-[#c8102e]">{{ addressErrors.addressLine }}</p>
            </div>

            <!-- Posta Kodu -->
            <div>
              <label class="block text-[12px] font-semibold text-neutral-900">Posta Kodu</label>
              <input
                v-model="addressForm.postalCode"
                type="text"
                inputmode="numeric"
                maxlength="5"
                class="mt-2 h-[46px] w-full rounded-full border border-neutral-300 px-4 text-[13.5px] text-neutral-950 outline-none focus:border-black"
              />
            </div>

            <!-- Kaydet Butonu -->
            <div class="pt-2">
              <button
                type="submit"
                class="flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] text-[14px] font-semibold text-white transition-colors hover:bg-black"
              >
                Kaydet
              </button>
            </div>
          </form>
        </aside>
      </div>
    </Transition>

    <!-- Sozlesme / Aydinlatma Metni Modali -->
    <div
      v-if="activeLegalModal"
      class="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4"
      @click.self="activeLegalModal = null"
    >
      <div class="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 class="text-[16px] font-bold text-neutral-950">
            {{
              activeLegalModal === 'kvkk'
                ? 'KVKK Aydınlatma Metni'
                : activeLegalModal === 'pre-info'
                  ? 'Ön Bilgilendirme Formu'
                  : activeLegalModal === 'distance-sales'
                    ? 'Mesafeli Satış Sözleşmesi'
                    : 'Cayma Hakkında Bilgilendirme'
            }}
          </h3>
          <button
            type="button"
            aria-label="Kapat"
            class="grid size-8 cursor-pointer place-items-center text-neutral-600 hover:text-black"
            @click="activeLegalModal = null"
          >
            <X :size="18" />
          </button>
        </div>

        <div class="mt-4 max-h-[60vh] space-y-3 overflow-y-auto pr-1 text-[13px] leading-relaxed text-neutral-700">
          <p v-if="activeLegalModal === 'kvkk'">
            Doğrulama ve sipariş süreçleri kapsamında paylaşılan kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca yalnızca kimlik doğrulama, teslimat ve sipariş bilgilendirme amaçlarıyla işlenir.
          </p>
          <p v-else-if="activeLegalModal === 'pre-info'">
            İşbu Ön Bilgilendirme Formu'nun konusu, TÜKETİCİ'NİN, TÜKETİCİ ile SATICI arasındaki mesafeli sözleşmeye ilişkin 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca bilgilendirilmesidir. Ürünlerin temel nitelikleri, vergiler dahil toplam satış fiyatı, kargo bedeli ve teslimat koşulları sipariş özetinde açıkça yer almaktadır.
          </p>
          <p v-else-if="activeLegalModal === 'distance-sales'">
            İşbu Mesafeli Satış Sözleşmesi, Eren Perakende ve Tekstil Anonim Şirketi'ne ait www.superstep.com.tr internet sitesi üzerinden elektronik ortamda siparişi verilen ürünlerin satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerini düzenler. Sipariş edilen ürünler 2-5 iş günü içerisinde kargoya teslim edilir.
          </p>
          <p v-else>
            Tüketici, ürünün kendisine veya gösterdiği adresteki kişi/kuruluşa teslim tarihinden itibaren 30 gün içerisinde, ürünün kullanılmamış ve orijinal ambalajının bozulmamış olması kaydıyla ücretsiz olarak cayma hakkını kullanabilir.
          </p>
        </div>

        <div class="mt-6 flex justify-end">
          <button
            type="button"
            class="h-10 cursor-pointer rounded-full bg-[#1a1a1a] px-6 text-[13px] font-semibold text-white hover:bg-black"
            @click="activeLegalModal = null"
          >
            Anladım
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.addr-drawer-enter-active,
.addr-drawer-leave-active {
  transition: opacity 180ms ease;
}
.addr-drawer-enter-active aside,
.addr-drawer-leave-active aside {
  transition: transform 220ms ease;
}
.addr-drawer-enter-from,
.addr-drawer-leave-to {
  opacity: 0;
}
.addr-drawer-enter-from aside,
.addr-drawer-leave-to aside {
  transform: translateX(100%);
}
</style>
`

fs.writeFileSync(path.resolve('app/pages/odeme.vue'), odemeVue, 'utf8')

// Hizli regex saglik kontrolu
const written = fs.readFileSync(path.resolve('app/pages/odeme.vue'), 'utf8')
if (!written.includes('/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/') || !written.includes('.replace(/\\D/g')) {
  throw new Error('Regex kacis kontrolu basarisiz oldu.')
}
console.log('TAMAM: app/pages/odeme.vue gercek siteyle birebir guncellendi.')
