export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: PaginationMeta
  filters?: {
    brands: string[]
    categories: string[]
    genders: string[]
    colors: string[]
    sizes: Array<string | number>
    minPrice: number
    maxPrice: number
  }
}

export interface ApiErrorResponse {
  success: false
  error: string
  statusCode: number
  details?: string[]
}

export interface HealthCheckResponse {
  status: 'ok'
  service: string
  timestamp: string
  counts: {
    products: number
    categories: number
    brands: number
    banners: number
    campaigns: number
    stores: number
  }
}