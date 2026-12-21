import { computed, reactive, ref, watch, type Ref } from 'vue'
import type { Product, SortOption } from '~/types'
import type { FilterKey, PriceRange } from '../stores/filterStore'

export interface ProductListingFilters {
  genders: string[]
  categories: string[]
  brands: string[]
  sizes: Array<string | number>
  colors: string[]
  priceRange: PriceRange
}

function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
}

export function useProductListing(source: Readonly<Ref<Product[]>>, initialQuery = '') {
  const filters = reactive<ProductListingFilters>({
    genders: [],
    categories: [],
    brands: [],
    sizes: [],
    colors: [],
    priceRange: { min: 0, max: 100000 },
  })
  const searchText = ref<string>(initialQuery)
  const sortBy = ref<SortOption>('featured')
  const currentPage = ref<number>(1)
  const pageSize = 12

  const filteredProducts = computed<Product[]>((): Product[] => {
    const query = normalizeText(searchText.value.trim())
    const matching = source.value.filter((product: Product): boolean => {
      const extraKeywords = [
        product.isNew ? 'yeni' : '',
        product.isFeatured || product.isBestseller ? 'trend' : '',
        ['giyim', 'mont', 'sweatshirt', 'esofman-alti'].includes(product.categorySlug) ? 'giyim' : '',
      ].join(' ')
      const searchable = normalizeText(`${product.brand} ${product.name} ${product.category} ${product.tags.join(' ')} ${extraKeywords}`)
      return (
        (!query || searchable.includes(query)) &&
        (!filters.genders.length || filters.genders.includes(product.gender) || (product.gender === 'Unisex' && (filters.genders.includes('Kadın') || filters.genders.includes('Erkek')))) &&
        (!filters.categories.length || filters.categories.includes(product.category)) &&
        (!filters.brands.length || filters.brands.includes(product.brand)) &&
        (!filters.sizes.length || product.sizes.some((size) => filters.sizes.some((selected) => String(selected) === String(size.size)))) &&
        (!filters.colors.length || product.colors.some((color) => filters.colors.includes(color.name) || filters.colors.includes(color.hex))) &&
        product.price >= filters.priceRange.min &&
        product.price <= filters.priceRange.max
      )
    })

    switch (sortBy.value) {
      case 'price-asc':
        return matching.sort((left: Product, right: Product): number => left.price - right.price)
      case 'price-desc':
        return matching.sort((left: Product, right: Product): number => right.price - left.price)
      case 'newest':
        return matching.sort((left: Product, right: Product): number => Number(right.isNew) - Number(left.isNew))
      case 'discount-desc':
        return matching.sort((left: Product, right: Product): number => right.discountRate - left.discountRate)
      case 'rating-desc':
        return matching.sort((left: Product, right: Product): number => right.rating - left.rating)
      default:
        return matching.sort((left: Product, right: Product): number => Number(right.isFeatured) - Number(left.isFeatured))
    }
  })

  const totalPages = computed<number>((): number => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize)))
  const visibleProducts = computed<Product[]>((): Product[] => {
    const start = (currentPage.value - 1) * pageSize
    return filteredProducts.value.slice(start, start + pageSize)
  })

  function changeFilter(key: FilterKey, values: Array<string | number>): void {
    switch (key) {
      case 'genders':
        filters.genders = values.map(String)
        break
      case 'categories':
        filters.categories = values.map(String)
        break
      case 'brands':
        filters.brands = values.map(String)
        break
      case 'sizes':
        filters.sizes = values
        break
      case 'colors':
        filters.colors = values.map(String)
        break
    }
    currentPage.value = 1
  }

  function clearFilters(): void {
    filters.genders = []
    filters.categories = []
    filters.brands = []
    filters.sizes = []
    filters.colors = []
    filters.priceRange = { min: 0, max: 100000 }
    sortBy.value = 'featured'
    currentPage.value = 1
  }

  function setPage(page: number): void {
    currentPage.value = Math.max(1, Math.min(totalPages.value, page))
  }

  watch(
    (): number[] => [filters.priceRange.min, filters.priceRange.max],
    (): void => {
      currentPage.value = 1
    }
  )

  return {
    filters,
    searchText,
    sortBy,
    currentPage,
    filteredProducts,
    visibleProducts,
    totalPages,
    changeFilter,
    clearFilters,
    setPage,
  }
}
