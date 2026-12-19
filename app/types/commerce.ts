import type { ProductImage } from './catalog'

export interface CartItem {
  key: string
  productId: string
  slug: string
  brand: string
  name: string
  image: string
  color: string
  size: string | number
  price: number
  originalPrice: number
  quantity: number
  maxStock: number
}

export interface CartItemRowData {
  key: string
  productId: string
  slug: string
  brand: string
  name: string
  price: number
  originalPrice: number
  image?: ProductImage | string
  color?: string
  app15Eligible: boolean
  size: string | number
  quantity: number
  maxStock: number
}

export interface Coupon {
  code: string
  description: string
  discountType: 'percent' | 'fixed'
  value: number
  minOrderAmount: number
}

export interface CartSummary {
  itemCount: number
  subtotal: number
  originalSubtotal: number
  productDiscount: number
  couponDiscount: number
  shippingFee: number
  freeShippingThreshold: number
  total: number
}

export interface ShippingAddress {
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  postalCode?: string
}

export type OrderStatus =
  | 'hazirlaniyor'
  | 'kargoda'
  | 'teslim-edildi'
  | 'iptal-edildi'

export type PaymentMethod = 'credit-card' | 'cash-on-delivery' | 'bank-transfer'

export interface OrderItem {
  productId: string
  slug: string
  brand: string
  name: string
  image: string
  color: string
  size: string | number
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  customerEmail: string
  items: OrderItem[]
  shippingAddress: ShippingAddress
  paymentMethod: PaymentMethod
  couponCode?: string
  subtotal: number
  discountTotal: number
  shippingFee: number
  total: number
  status: OrderStatus
  trackingCode: string
  createdAt: string
}

export interface CreateOrderPayload {
  items: OrderItem[]
  shippingAddress: ShippingAddress
  paymentMethod: PaymentMethod
  couponCode?: string
  subtotal: number
  discountTotal: number
  shippingFee: number
  total: number
}