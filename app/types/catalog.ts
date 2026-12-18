export type Gender = 'Kadın' | 'Erkek' | 'Unisex' | 'Çocuk'

export type SubGender = 'Kız Çocuk' | 'Erkek Çocuk' | 'Çocuk Aksesuar'

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductSize {
  size: string | number
  stock: number
}

export interface ProductImage {
  url: string
  fallback: string
  alt?: string
}

export interface Product {
  id: string
  slug: string
  sku: string
  brand: string
  brandSlug: string
  name: string
  gender: Gender
  subGender?: SubGender
  category: string
  categorySlug: string
  price: number
  originalPrice: number
  discountRate: number
  isNew: boolean
  isFeatured?: boolean
  isBestseller?: boolean
  lowestPrice10Days?: boolean
  rating: number
  reviewCount: number
  colors: ProductColor[]
  sizes: ProductSize[]
  images: ProductImage[]
  description: string
  material?: string
  tags: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  description: string
  productCount?: number
}

export interface Brand {
  id: string
  name: string
  slug: string
  logo: string
  bannerImage: string
  description: string
  origin: string
  featured: boolean
  productCount?: number
}

export interface Banner {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  image: string
  mobileImage?: string
  alt: string
  href: string
  ctaLabel?: string
}

export interface Campaign {
  id: string
  slug: string
  eyebrow: string
  title: string
  subtitle: string
  badge: string
  discountText: string
  image: string
  href: string
  startDate: string
  endDate: string
  isActive: boolean
  targetBrand?: string
  targetCategory?: string
  minDiscountRate?: number
}

export interface StoreLocation {
  id: string
  name: string
  concept: 'SuperStep' | 'House of SuperStep' | 'SuperKids'
  city: string
  district: string
  address: string
  phone: string
  hours: string
  services: string[]
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'discount-desc'
  | 'rating-desc'

export interface ProductFilterState {
  gender: string
  subGender: string
  category: string
  brand: string
  color: string
  size: string
  minPrice: number | null
  maxPrice: number | null
  onlyDiscounted: boolean
  onlyNew: boolean
  inStockOnly: boolean
  search: string
  sortBy: SortOption
}

export interface ProductQueryParams {
  q?: string
  gender?: string
  subGender?: string
  category?: string
  brand?: string
  color?: string
  size?: string
  minPrice?: number
  maxPrice?: number
  discount?: boolean
  isNew?: boolean
  featured?: boolean
  sort?: SortOption
  page?: number
  limit?: number
}