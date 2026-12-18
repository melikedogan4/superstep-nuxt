export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  birthDate?: string
  memberTier: 'Standart' | 'SuperMember'
  createdAt: string
  updatedAt?: string
}

export interface UserAddress {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  postalCode?: string
  isDefault: boolean
  createdAt: string
}

export interface FavoriteItem {
  productId: string
  addedAt: string
}

export interface ProductReview {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  verifiedPurchase: boolean
  createdAt: string
}

export interface CreateReviewPayload {
  productId: string
  rating: number
  title: string
  comment: string
}