import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const storageKey = 'superstep-auth'
const sampleOrders = [
  { id: 'SS-2026-1048', date: '12.11.2026', status: 'Teslim Edildi', stage: 3, total: 4799, email: 'demo@superstep.com.tr', userId: 'mock-demo@superstep.com.tr', items: [{ name: 'Nike Dunk Low Retro', quantity: 1 }] },
  { id: 'SS-2026-0873', date: '03.09.2026', status: 'Teslim Edildi', stage: 3, total: 3199, email: 'demo@superstep.com.tr', userId: 'mock-demo@superstep.com.tr', items: [{ name: 'Vans Old Skool', quantity: 1 }] },
]

function readAuth() {
  if (!import.meta.client) return { user: null, addresses: [], orders: [] }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    return saved ? { user: saved.user || null, addresses: saved.addresses || [], orders: Array.isArray(saved.orders) ? saved.orders : [] } : { user: null, addresses: [], orders: [] }
  } catch {
    return { user: null, addresses: [], orders: [] }
  }
}

export const useAuthStore = defineStore('auth', () => {
  const initial = readAuth()
  const user = ref(initial.user)
  const addresses = ref(initial.addresses)
  const orders = ref(initial.orders)
  const isAuthenticated = computed(() => Boolean(user.value))

  function login({ email, password }) {
    if (!email || !password) return { success: false, message: 'E-posta ve şifre zorunludur.' }
    const normalizedEmail = email.trim().toLocaleLowerCase('tr-TR')
    const existing = user.value?.email?.toLocaleLowerCase('tr-TR') === normalizedEmail ? user.value : null
    user.value = existing || { id: `mock-${normalizedEmail}`, firstName: email.split('@')[0], lastName: '', name: email.split('@')[0], email: normalizedEmail, phone: '' }
    if (!addresses.value.length) addresses.value = [{ id: 'address-001', title: 'Ev', fullName: user.value.name, phone: user.value.phone || '0555 000 00 00', city: 'İstanbul', district: 'Kadıköy', address: 'Örnek Mahallesi, Örnek Sokak No: 1', postalCode: '34710', invoiceType: 'Bireysel' }]
    return { success: true, user: user.value }
  }

  function register({ name, firstName, lastName, email, password }) {
    if (!(name || firstName) || !email || !password) return { success: false, message: 'Tüm alanları doldurun.' }
    const fullName = name || `${firstName} ${lastName || ''}`.trim()
    user.value = { id: `mock-${Date.now()}`, firstName: firstName || fullName.split(' ')[0], lastName: lastName || fullName.split(' ').slice(1).join(' '), name: fullName, email, phone: '' }
    addresses.value = []
    return { success: true, user: user.value }
  }

  function loginDemo() {
    const result = login({ email: 'demo@superstep.com.tr', password: 'SuperStep2026' })
    if (result.success && !orders.value.length) orders.value = sampleOrders
    return result
  }

  function logout() {
    user.value = null
    addresses.value = []
  }

  function updateProfile(profile) {
    if (!user.value) return false
    user.value = { ...user.value, ...profile }
    return true
  }

  function addAddress(address) {
    const entry = { ...address, id: `address-${Date.now()}` }
    addresses.value.push(entry)
    return entry
  }

  function removeAddress(addressId) {
    addresses.value = addresses.value.filter((address) => address.id !== addressId)
  }

  function addOrder(order) {
    orders.value.unshift({ ...order, userId: user.value?.id, email: order.email || user.value?.email, date: order.date || new Date().toLocaleDateString('tr-TR') })
  }

  watch([user, addresses, orders], () => {
    if (import.meta.client) localStorage.setItem(storageKey, JSON.stringify({ user: user.value, addresses: addresses.value, orders: orders.value }))
  }, { deep: true })

  return { user, addresses, orders, isAuthenticated, login, loginDemo, register, logout, updateProfile, addAddress, removeAddress, addOrder }
})
