import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useCatalogApi } from '../composables/useCatalogApi'
import type { PaginationMeta, Product, ProductQueryParams, SortOption } from '~/types'

export type FilterKey = 'brands' | 'genders' | 'categories' | 'sizes' | 'colors'
export type FilterSortValue = SortOption | 'recommended'

export interface PriceRange {
  min: number
  max: number
}

export const useFilterStore = defineStore('filters', () => {
  const searchText = ref('')
  const sourceProducts = ref<Product[]>([])
  const brands = ref<string[]>([])
  const genders = ref<string[]>([])
  const categories = ref<string[]>([])
  const sizes = ref<Array<string | number>>([])
  const colors = ref<string[]>([])
  const priceRange = ref<PriceRange>({ min: 0, max: 100000 })
  const onlyDiscounted = ref(false)
  const onlyNew = ref(false)
  const sortBy = ref<FilterSortValue>('recommended')

  const page = ref(1)
  const limit = ref(12)
  const apiResults = ref<Product[]>([])
  const apiMeta = ref<PaginationMeta>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })
  const apiLoading = ref(false)
  const apiError = ref('')

  const filteredProducts = computed<Product[]>(() => {
    const query = searchText.value.trim().toLocaleLowerCase('tr-TR')
    const filtered = sourceProducts.value.filter((product) => {
      const searchable = `${product.brand} ${product.name} ${product.category} ${product.tags?.join(' ') ?? ''}`.toLocaleLowerCase('tr-TR')
      return (
        (!query || searchable.includes(query)) &&
        (!brands.value.length || brands.value.includes(product.brand)) &&
        (!genders.value.length ||
          genders.value.includes(product.gender) ||
          (product.gender === 'Unisex' &&
            genders.value.some((gender) => ['Kadın', 'Erkek'].includes(gender)))) &&
        (!categories.value.length || categories.value.includes(product.category)) &&
        (!sizes.value.length ||
          product.sizes.some((entry) =>
            sizes.value.some((selected) => String(selected) === String(entry.size))
          )) &&
        (!colors.value.length ||
          product.colors.some(
            (entry) =>
              colors.value.includes(entry.name) || colors.value.includes(entry.hex)
          )) &&
        (!onlyDiscounted.value || product.discountRate > 0) &&
        (!onlyNew.value || product.isNew) &&
        product.price >= Number(priceRange.value.min || 0) &&
        product.price <= Number(priceRange.value.max || Infinity)
      )
    })

    if (sortBy.value === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy.value === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sortBy.value === 'newest') {
      return [...filtered].sort((a, b) => Number(b.isNew) - Number(a.isNew))
    }
    if (sortBy.value === 'discount-desc') {
      return [...filtered].sort((a, b) => b.discountRate - a.discountRate)
    }
    if (sortBy.value === 'rating-desc') {
      return [...filtered].sort((a, b) => b.rating - a.rating)
    }
    return filtered
  })

  function setFilter(key: FilterKey, value: string | number | Array<string | number>): void {
    const normalized = Array.isArray(value) ? value : [value]
    if (key === 'brands') brands.value = normalized.map(String)
    else if (key === 'genders') genders.value = normalized.map(String)
    else if (key === 'categories') categories.value = normalized.map(String)
    else if (key === 'colors') colors.value = normalized.map(String)
    else if (key === 'sizes') sizes.value = normalized
    page.value = 1
  }

  function clearFilters(): void {
    searchText.value = ''
    brands.value = []
    genders.value = []
    categories.value = []
    sizes.value = []
    colors.value = []
    priceRange.value = { min: 0, max: 100000 }
    onlyDiscounted.value = false
    onlyNew.value = false
    sortBy.value = 'recommended'
    page.value = 1
  }

  function setProducts(value: Product[]): void {
    sourceProducts.value = value
  }

  async function fetchFromApi(overrides?: Partial<ProductQueryParams>): Promise<Product[]> {
    apiLoading.value = true
    apiError.value = ''
    try {
      const api = useCatalogApi()
      const apiSort: SortOption =
        sortBy.value === 'recommended' ? 'featured' : sortBy.value

      const params: ProductQueryParams = {
        q: searchText.value.trim() || undefined,
        brand: brands.value.length ? brands.value.join(',') : undefined,
        gender: genders.value.length ? genders.value.join(',') : undefined,
        category: categories.value.length ? categories.value.join(',') : undefined,
        size: sizes.value.length ? sizes.value.join(',') : undefined,
        color: colors.value.length ? colors.value.join(',') : undefined,
        minPrice: priceRange.value.min > 0 ? priceRange.value.min : undefined,
        maxPrice: priceRange.value.max < 100000 ? priceRange.value.max : undefined,
        discount: onlyDiscounted.value || undefined,
        isNew: onlyNew.value || undefined,
        sort: apiSort,
        page: page.value,
        limit: limit.value,
        ...overrides,
      }

      const response = await api.getProducts(params)
      apiResults.value = response.data
      apiMeta.value = response.meta
      return response.data
    } catch (cause) {
      apiError.value =
        cause instanceof Error ? cause.message : 'Ürünler filtrelenemedi.'
      console.error('[filterStore] fetchFromApi error:', cause)
      return []
    } finally {
      apiLoading.value = false
    }
  }

  return {
    searchText,
    sourceProducts,
    brands,
    genders,
    categories,
    sizes,
    colors,
    priceRange,
    onlyDiscounted,
    onlyNew,
    sortBy,
    page,
    limit,
    apiResults,
    apiMeta,
    apiLoading,
    apiError,
    filteredProducts,
    setFilter,
    setProducts,
    clearFilters,
    fetchFromApi,
  }
})