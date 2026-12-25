import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useCartStore } from './cartStore'
import { useFavoritesStore } from './favoritesStore'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as firebaseUpdateProfile,
  type Unsubscribe,
  type User as FirebaseUser,
} from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import { firebaseAuth, firestore } from '../utils/firebase'

export interface StoreUser {
  id: string
  uid: string
  firstName: string
  lastName: string
  name: string
  displayName: string
  email: string
  phone: string
  memberTier: 'Standart' | 'SuperMember'
  isDemo?: boolean
}

export interface StoreAddress {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  address: string
  addressLine: string
  postalCode: string
  invoiceType?: string
  isDefault?: boolean
}

export interface AddressInput {
  title?: string
  fullName: string
  phone: string
  city: string
  district: string
  address?: string
  addressLine?: string
  postalCode?: string
  invoiceType?: string
  isDefault?: boolean
}

export interface StoreOrderItem {
  productId?: string
  slug?: string
  brand?: string
  name: string
  image?: string | { url: string; fallback?: string }
  color?: string
  size?: string | number
  price?: number
  unitPrice?: number
  quantity: number
}

export interface StoreOrder {
  id: string
  orderNumber?: string
  date: string
  status: string
  stage: number
  subtotal?: number
  discount?: number
  shipping?: number
  total: number
  email?: string
  userId?: string
  paymentMethod?: string
  couponCode?: string
  trackingCode?: string
  address?: Partial<StoreAddress>
  items: StoreOrderItem[]
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name?: string
  firstName?: string
  lastName?: string
  email: string
  password: string
}

export interface AuthActionResult {
  success: boolean
  user?: StoreUser | null
  message?: string
}

interface PersistedAuthState {
  user: StoreUser | null
  addresses: StoreAddress[]
  orders: StoreOrder[]
}

const storageKey = 'superstep-auth'

const sampleOrders: StoreOrder[] = [
  {
    id: 'SS-2026-1048',
    orderNumber: 'SS-2026-1048',
    date: '12.11.2026',
    status: 'Teslim Edildi',
    stage: 3,
    total: 4799,
    email: 'demo@superstep.com.tr',
    userId: 'mock-demo@superstep.com.tr',
    trackingCode: 'TRK-2026-1048',
    items: [{ name: 'Nike Dunk Low Retro', quantity: 1, price: 4799 }],
  },
  {
    id: 'SS-2026-0873',
    orderNumber: 'SS-2026-0873',
    date: '03.09.2026',
    status: 'Teslim Edildi',
    stage: 3,
    total: 3199,
    email: 'demo@superstep.com.tr',
    userId: 'mock-demo@superstep.com.tr',
    trackingCode: 'TRK-2026-0873',
    items: [{ name: 'Vans Old Skool', quantity: 1, price: 3199 }],
  },
]

function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  const firstName = parts[0] ?? ''
  const lastName = parts.slice(1).join(' ')
  return { firstName, lastName }
}

function mapFirebaseError(cause: unknown): string {
  const code =
    typeof cause === 'object' && cause !== null && 'code' in cause
      ? String((cause as { code?: unknown }).code ?? '')
      : ''

  switch (code) {
    case 'auth/invalid-email':
      return 'Geçerli bir e-posta adresi girin.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-posta veya şifre hatalı.'
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresi ile zaten bir hesap bulunuyor.'
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalıdır.'
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin.'
    case 'auth/operation-not-allowed':
      return 'Firebase Console üzerinde E-posta/Şifre girişi etkinleştirilmemiş.'
    default:
      return cause instanceof Error ? cause.message : 'Kimlik doğrulama işlemi tamamlanamadı.'
  }
}

function normalizeAddress(raw: Partial<StoreAddress>, fallbackId: string): StoreAddress {
  const line = String(raw.address ?? raw.addressLine ?? '')
  return {
    id: String(raw.id ?? fallbackId),
    title: String(raw.title ?? 'Adres'),
    fullName: String(raw.fullName ?? ''),
    phone: String(raw.phone ?? ''),
    city: String(raw.city ?? ''),
    district: String(raw.district ?? ''),
    address: line,
    addressLine: line,
    postalCode: String(raw.postalCode ?? ''),
    invoiceType: raw.invoiceType ? String(raw.invoiceType) : 'Bireysel',
    isDefault: Boolean(raw.isDefault),
  }
}

function readAuth(): PersistedAuthState {
  if (!import.meta.client) return { user: null, addresses: [], orders: [] }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null') as Partial<PersistedAuthState> | null
    if (!saved) return { user: null, addresses: [], orders: [] }
    const savedAddresses = Array.isArray(saved.addresses)
      ? saved.addresses.map((entry, idx) => normalizeAddress(entry, `address-${idx + 1}`))
      : []
    return {
      user: saved.user ?? null,
      addresses: savedAddresses,
      orders: Array.isArray(saved.orders) ? saved.orders : [],
    }
  } catch {
    return { user: null, addresses: [], orders: [] }
  }
}

function buildStoreUserFromFirebase(fbUser: FirebaseUser, extra?: Partial<StoreUser>): StoreUser {
  const fallbackName = fbUser.displayName || fbUser.email?.split('@')[0] || 'Üye'
  const name = extra?.name || extra?.displayName || fallbackName
  const split = splitFullName(name)
  return {
    id: fbUser.uid,
    uid: fbUser.uid,
    firstName: extra?.firstName || split.firstName,
    lastName: extra?.lastName ?? split.lastName,
    name,
    displayName: name,
    email: fbUser.email || extra?.email || '',
    phone: extra?.phone || '',
    memberTier: extra?.memberTier || 'SuperMember',
    isDemo: false,
  }
}

export const useAuthStore = defineStore('auth', () => {
  const initial = readAuth()
  const user = ref<StoreUser | null>(initial.user)
  const addresses = ref<StoreAddress[]>(initial.addresses)
  const orders = ref<StoreOrder[]>(initial.orders)
  const loading = ref(false)
  const authReady = ref(false)
  const error = ref('')

  let authUnsubscribe: Unsubscribe | null = null

  const isAuthenticated = computed<boolean>(() => Boolean(user.value))

  async function syncUserDataFromFirestore(fbUser: FirebaseUser): Promise<void> {
    if (!firestore) {
      user.value = buildStoreUserFromFirebase(fbUser)
      return
    }

    try {
      const userDocRef = doc(firestore, 'users', fbUser.uid)
      const userSnap = await getDoc(userDocRef)
      const profileData = userSnap.exists() ? (userSnap.data() as Partial<StoreUser>) : undefined
      user.value = buildStoreUserFromFirebase(fbUser, profileData)

      const addrSnap = await getDocs(collection(firestore, 'users', fbUser.uid, 'addresses'))
      if (!addrSnap.empty) {
        addresses.value = addrSnap.docs.map((entry) =>
          normalizeAddress(entry.data() as Partial<StoreAddress>, entry.id)
        )
      }

      const ordersQuery = query(collection(firestore, 'orders'), where('userId', '==', fbUser.uid))
      const ordersSnap = await getDocs(ordersQuery)
      if (!ordersSnap.empty) {
        orders.value = ordersSnap.docs.map((entry) => {
          const data = entry.data() as Partial<StoreOrder>
          return {
            id: entry.id,
            orderNumber: data.orderNumber || entry.id,
            date: data.date || new Date().toLocaleDateString('tr-TR'),
            status: data.status || 'Hazırlanıyor',
            stage: typeof data.stage === 'number' ? data.stage : 1,
            subtotal: data.subtotal,
            discount: data.discount,
            shipping: data.shipping,
            total: Number(data.total ?? 0),
            email: data.email || fbUser.email || '',
            userId: fbUser.uid,
            paymentMethod: data.paymentMethod,
            couponCode: data.couponCode,
            trackingCode: data.trackingCode,
            address: data.address,
            items: Array.isArray(data.items) ? data.items : [],
          }
        })
      }
    } catch (cause) {
      console.warn('[authStore] Firestore kullanıcı verisi senkronize edilemedi:', cause)
      user.value = buildStoreUserFromFirebase(fbUser)
    }
  }

  function initAuth(): void {
    if (!import.meta.client || authUnsubscribe) return
    if (!firebaseAuth) {
      authReady.value = true
      return
    }

    authUnsubscribe = onAuthStateChanged(firebaseAuth, async (fbUser) => {
      if (fbUser) {
        await Promise.all([
          syncUserDataFromFirestore(fbUser),
          useCartStore().loadFromFirestore(fbUser.uid),
          useFavoritesStore().loadFromFirestore(fbUser.uid),
        ])
      } else if (user.value && !user.value.isDemo) {
        user.value = null
        addresses.value = []
      }
      authReady.value = true
    })
  }

  async function login({ email, password }: LoginCredentials): Promise<AuthActionResult> {
    error.value = ''
    if (!email || !password) {
      const message = 'E-posta ve şifre zorunludur.'
      error.value = message
      return { success: false, message }
    }

    const normalizedEmail = email.trim().toLocaleLowerCase('tr-TR')
    loading.value = true

    try {
      if (firebaseAuth) {
        const credential = await signInWithEmailAndPassword(firebaseAuth, normalizedEmail, password)
        await syncUserDataFromFirestore(credential.user)
        return { success: true, user: user.value }
      }

      const fallbackName = normalizedEmail.split('@')[0] ?? 'Üye'
      user.value = {
        id: `mock-${normalizedEmail}`,
        uid: `mock-${normalizedEmail}`,
        firstName: fallbackName,
        lastName: '',
        name: fallbackName,
        displayName: fallbackName,
        email: normalizedEmail,
        phone: '',
        memberTier: 'SuperMember',
        isDemo: true,
      }
      return { success: true, user: user.value }
    } catch (cause) {
      const message = mapFirebaseError(cause)
      error.value = message
      return { success: false, message }
    } finally {
      loading.value = false
    }
  }

  async function register({
    name,
    firstName,
    lastName,
    email,
    password,
  }: RegisterPayload): Promise<AuthActionResult> {
    error.value = ''
    if (!(name || firstName) || !email || !password) {
      const message = 'Tüm alanları doldurun.'
      error.value = message
      return { success: false, message }
    }

    const normalizedEmail = email.trim().toLocaleLowerCase('tr-TR')
    const fullName = (name || `${firstName ?? ''} ${lastName ?? ''}`).trim()
    const split = splitFullName(fullName)
    loading.value = true

    try {
      if (firebaseAuth) {
        const credential = await createUserWithEmailAndPassword(
          firebaseAuth,
          normalizedEmail,
          password
        )
        await firebaseUpdateProfile(credential.user, { displayName: fullName })

        const profile: StoreUser = {
          id: credential.user.uid,
          uid: credential.user.uid,
          firstName: firstName || split.firstName,
          lastName: lastName || split.lastName,
          name: fullName,
          displayName: fullName,
          email: normalizedEmail,
          phone: '',
          memberTier: 'SuperMember',
          isDemo: false,
        }

        if (firestore) {
          await setDoc(
            doc(firestore, 'users', credential.user.uid),
            { ...profile, createdAt: serverTimestamp(), updatedAt: serverTimestamp() },
            { merge: true }
          )
        }

        user.value = profile
        addresses.value = []
        return { success: true, user: user.value }
      }

      user.value = {
        id: `mock-${Date.now()}`,
        uid: `mock-${Date.now()}`,
        firstName: firstName || split.firstName,
        lastName: lastName || split.lastName,
        name: fullName,
        displayName: fullName,
        email: normalizedEmail,
        phone: '',
        memberTier: 'SuperMember',
        isDemo: true,
      }
      addresses.value = []
      return { success: true, user: user.value }
    } catch (cause) {
      const message = mapFirebaseError(cause)
      error.value = message
      return { success: false, message }
    } finally {
      loading.value = false
    }
  }

  function loginDemo(): AuthActionResult {
    error.value = ''
    const demoUser: StoreUser = {
      id: 'mock-demo@superstep.com.tr',
      uid: 'mock-demo@superstep.com.tr',
      firstName: 'Demo',
      lastName: 'Üye',
      name: 'Demo Üye',
      displayName: 'Demo Üye',
      email: 'demo@superstep.com.tr',
      phone: '0555 000 00 00',
      memberTier: 'SuperMember',
      isDemo: true,
    }
    user.value = demoUser
    if (!addresses.value.length) {
      addresses.value = [
        normalizeAddress(
          {
            id: 'address-001',
            title: 'Ev',
            fullName: demoUser.name,
            phone: demoUser.phone,
            city: 'İstanbul',
            district: 'Kadıköy',
            address: 'Örnek Mahallesi, Örnek Sokak No: 1',
            postalCode: '34710',
            invoiceType: 'Bireysel',
            isDefault: true,
          },
          'address-001'
        ),
      ]
    }
    if (!orders.value.length) {
      orders.value = [...sampleOrders]
    }
    return { success: true, user: demoUser }
  }

  async function logout(): Promise<void> {
    if (firebaseAuth && user.value && !user.value.isDemo) {
      try {
        await signOut(firebaseAuth)
      } catch (cause) {
        console.warn('[authStore] Firebase signOut hatası:', cause)
      }
    }
    user.value = null
    addresses.value = []
    error.value = ''
  }

  async function updateProfile(profile: Partial<StoreUser>): Promise<boolean> {
    if (!user.value) return false
    const nextName =
      profile.name ||
      profile.displayName ||
      `${profile.firstName ?? user.value.firstName} ${profile.lastName ?? user.value.lastName}`.trim()

    user.value = {
      ...user.value,
      ...profile,
      name: nextName,
      displayName: nextName,
    }

    if (firebaseAuth?.currentUser && !user.value.isDemo) {
      try {
        await firebaseUpdateProfile(firebaseAuth.currentUser, { displayName: nextName })
        if (firestore) {
          await setDoc(
            doc(firestore, 'users', user.value.uid),
            { ...user.value, updatedAt: serverTimestamp() },
            { merge: true }
          )
        }
      } catch (cause) {
        console.warn('[authStore] Profil Firestore üzerinde güncellenemedi:', cause)
      }
    }
    return true
  }

  async function addAddress(input: AddressInput): Promise<StoreAddress> {
    const id = `address-${Date.now()}`
    const entry = normalizeAddress(input, id)
    addresses.value.push(entry)

    if (firestore && user.value && !user.value.isDemo) {
      try {
        await setDoc(doc(firestore, 'users', user.value.uid, 'addresses', entry.id), {
          ...entry,
          createdAt: serverTimestamp(),
        })
      } catch (cause) {
        console.warn('[authStore] Adres Firestore üzerinde kaydedilemedi:', cause)
      }
    }
    return entry
  }

  async function updateAddress(addressId: string, input: AddressInput): Promise<StoreAddress> {
    const existing = addresses.value.find((address) => address.id === addressId)
    if (!existing) return addAddress(input)

    const entry = normalizeAddress({ ...existing, ...input, id: addressId }, addressId)
    addresses.value = addresses.value.map((address) => address.id === addressId ? entry : address)

    if (firestore && user.value && !user.value.isDemo) {
      try {
        await setDoc(doc(firestore, 'users', user.value.uid, 'addresses', addressId), {
          ...entry,
          updatedAt: serverTimestamp(),
        }, { merge: true })
      } catch (cause) {
        console.warn('[authStore] Adres Firestore üzerinde güncellenemedi:', cause)
      }
    }
    return entry
  }

  async function removeAddress(addressId: string): Promise<void> {
    addresses.value = addresses.value.filter((address) => address.id !== addressId)

    if (firestore && user.value && !user.value.isDemo) {
      try {
        await deleteDoc(doc(firestore, 'users', user.value.uid, 'addresses', addressId))
      } catch (cause) {
        console.warn('[authStore] Adres Firestore üzerinden silinemedi:', cause)
      }
    }
  }

  function addOrder(order: Partial<StoreOrder> & { total: number; items: StoreOrderItem[] }): StoreOrder {
    const entry: StoreOrder = {
      id: order.id || `SS-${Date.now()}`,
      orderNumber: order.orderNumber || order.id || `SS-${Date.now()}`,
      date: order.date || new Date().toLocaleDateString('tr-TR'),
      status: order.status || 'Hazırlanıyor',
      stage: typeof order.stage === 'number' ? order.stage : 1,
      subtotal: order.subtotal,
      discount: order.discount,
      shipping: order.shipping,
      total: order.total,
      userId: order.userId || user.value?.uid,
      email: order.email || user.value?.email,
      paymentMethod: order.paymentMethod,
      couponCode: order.couponCode,
      trackingCode: order.trackingCode,
      address: order.address,
      items: order.items,
    }
    orders.value.unshift(entry)
    return entry
  }

  watch(
    [user, addresses, orders],
    () => {
      if (import.meta.client) {
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            user: user.value,
            addresses: addresses.value,
            orders: orders.value,
          })
        )
      }
    },
    { deep: true }
  )

  return {
    user,
    addresses,
    orders,
    loading,
    authReady,
    error,
    isAuthenticated,
    initAuth,
    login,
    loginDemo,
    register,
    logout,
    updateProfile,
    addAddress,
    updateAddress,
    removeAddress,
    addOrder,
  }
})