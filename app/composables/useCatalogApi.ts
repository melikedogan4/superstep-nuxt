import type {
  ApiResponse,
  Banner,
  Brand,
  Campaign,
  Category,
  Coupon,
  HealthCheckResponse,
  PaginatedResponse,
  Product,
  ProductQueryParams,
  StoreLocation,
} from '~/types'

export interface ProductSearchResult {
  query: string
  total: number
  items: Product[]
  suggestions: string[]
}

export interface CategoryDetailData {
  category: Category
  products: Product[]
}

export interface BrandDetailData {
  brand: Brand
  products: Product[]
}

export interface CampaignDetailData {
  campaign: Campaign
  products: Product[]
}

export interface CouponValidationData {
  coupon: Coupon
  discountAmount: number
}

type QueryRecord = Record<string, string | number | boolean>

function buildQuery(params?: Record<string, string | number | boolean | undefined | null>): QueryRecord {
  const clean: QueryRecord = {}
  if (!params) return clean

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      clean[key] = value
    }
  }
  return clean
}

export function useCatalogApi() {
  const config = useRuntimeConfig()
  const apiBase = String(config.public.apiBase || 'http://localhost:3001/api').replace(/\/+$/, '')

  async function getHealth(): Promise<HealthCheckResponse> {
    return await $fetch<HealthCheckResponse>(`${apiBase}/health`)
  }

  async function getProducts(params?: ProductQueryParams): Promise<PaginatedResponse<Product>> {
    const query = buildQuery(params as Record<string, string | number | boolean | undefined> | undefined)
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, { query })
  }

  async function getFeaturedProducts(
    type: 'featured' | 'bestseller' | 'new' | 'discount' = 'featured',
    limit = 12
  ): Promise<Product[]> {
    const response = await $fetch<ApiResponse<Product[]>>(`${apiBase}/products/featured`, {
      query: { type, limit },
    })
    return response.data
  }

  async function searchProducts(queryText: string, limit = 8): Promise<ProductSearchResult> {
    const response = await $fetch<ApiResponse<ProductSearchResult>>(`${apiBase}/products/search`, {
      query: { q: queryText, limit },
    })
    return response.data
  }

  async function getProductBySlug(idOrSlug: string): Promise<Product> {
    const response = await $fetch<ApiResponse<Product>>(
      `${apiBase}/products/${encodeURIComponent(idOrSlug)}`
    )
    return response.data
  }

  async function getRelatedProducts(idOrSlug: string, limit = 4): Promise<Product[]> {
    const response = await $fetch<ApiResponse<Product[]>>(
      `${apiBase}/products/${encodeURIComponent(idOrSlug)}/related`,
      { query: { limit } }
    )
    return response.data
  }

  async function getCategories(): Promise<Category[]> {
    const response = await $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`)
    return response.data
  }

  async function getCategoryBySlug(slug: string): Promise<CategoryDetailData> {
    const response = await $fetch<ApiResponse<CategoryDetailData>>(
      `${apiBase}/categories/${encodeURIComponent(slug)}`
    )
    return response.data
  }

  async function getBrands(featured?: boolean): Promise<Brand[]> {
    const query = buildQuery({ featured })
    const response = await $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`, { query })
    return response.data
  }

  async function getBrandBySlug(slug: string): Promise<BrandDetailData> {
    const response = await $fetch<ApiResponse<BrandDetailData>>(
      `${apiBase}/brands/${encodeURIComponent(slug)}`
    )
    return response.data
  }

  async function getBanners(): Promise<Banner[]> {
    const response = await $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`)
    return response.data
  }

  async function getCampaigns(activeOnly = false): Promise<Campaign[]> {
    const query = buildQuery({ active: activeOnly ? true : undefined })
    const response = await $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`, { query })
    return response.data
  }

  async function getCampaignBySlug(slug: string): Promise<CampaignDetailData> {
    const response = await $fetch<ApiResponse<CampaignDetailData>>(
      `${apiBase}/campaigns/${encodeURIComponent(slug)}`
    )
    return response.data
  }

  async function getStores(params?: {
    city?: string
    concept?: string
    q?: string
  }): Promise<StoreLocation[]> {
    const query = buildQuery(params)
    const response = await $fetch<ApiResponse<StoreLocation[]>>(`${apiBase}/stores`, { query })
    return response.data
  }

  async function validateCoupon(code: string, subtotal: number): Promise<CouponValidationData> {
    const response = await $fetch<ApiResponse<CouponValidationData>>(
      `${apiBase}/coupons/validate`,
      {
        method: 'POST',
        body: { code, subtotal },
      }
    )
    return response.data
  }

  return {
    apiBase,
    getHealth,
    getProducts,
    getFeaturedProducts,
    searchProducts,
    getProductBySlug,
    getRelatedProducts,
    getCategories,
    getCategoryBySlug,
    getBrands,
    getBrandBySlug,
    getBanners,
    getCampaigns,
    getCampaignBySlug,
    getStores,
    validateCoupon,
  }
}