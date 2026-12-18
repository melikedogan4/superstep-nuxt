import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useCatalogApi } from '../composables/useCatalogApi'
import type {
  Banner,
  Brand,
  Campaign,
  Category,
  Product,
} from '~/types'

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const banners = ref<Banner[]>([])
  const campaigns = ref<Campaign[]>([])
  const featuredProducts = ref<Product[]>([])

  const loading = ref(false)
  const loaded = ref(false)
  const catalogLoaded = ref(false)
  const error = ref('')

  const totalCount = computed(() => products.value.length)

  async function loadProducts(force = false): Promise<Product[]> {
    if (loaded.value && !force && products.value.length > 0) {
      return products.value
    }

    loading.value = true
    error.value = ''
    try {
      const api = useCatalogApi()
      const allItems: Product[] = []
      let page = 1
      let hasNext = true

      while (hasNext) {
        const response = await api.getProducts({ page, limit: 100 })
        allItems.push(...response.data)
        hasNext = response.meta.hasNextPage
        page += 1
        if (page > 20) break
      }

      products.value = allItems
      loaded.value = true
    } catch (cause) {
      error.value =
        cause instanceof Error
          ? cause.message
          : 'Ürün kataloğu API sunucusundan yüklenemedi.'
      console.error('[productsStore] loadProducts error:', cause)
    } finally {
      loading.value = false
    }
    return products.value
  }

  async function loadCatalog(force = false): Promise<void> {
    if (catalogLoaded.value && !force) return

    loading.value = true
    error.value = ''
    try {
      const api = useCatalogApi()
      const [, cats, brnds, bnrs, cmps, featured] = await Promise.all([
        loadProducts(force),
        api.getCategories(),
        api.getBrands(),
        api.getBanners(),
        api.getCampaigns(true),
        api.getFeaturedProducts('featured', 12),
      ])

      categories.value = cats
      brands.value = brnds
      banners.value = bnrs
      campaigns.value = cmps
      featuredProducts.value = featured
      catalogLoaded.value = true
    } catch (cause) {
      error.value =
        cause instanceof Error
          ? cause.message
          : 'Katalog verileri yüklenemedi.'
      console.error('[productsStore] loadCatalog error:', cause)
    } finally {
      loading.value = false
    }
  }

  async function fetchProductBySlug(idOrSlug: string): Promise<Product | null> {
    const cached = products.value.find(
      (item) => item.slug === idOrSlug || item.id === idOrSlug
    )
    if (cached) return cached

    try {
      const api = useCatalogApi()
      return await api.getProductBySlug(idOrSlug)
    } catch (cause) {
      console.error('[productsStore] fetchProductBySlug error:', cause)
      return null
    }
  }

  async function fetchRelatedProducts(
    idOrSlug: string,
    limit = 4
  ): Promise<Product[]> {
    try {
      const api = useCatalogApi()
      return await api.getRelatedProducts(idOrSlug, limit)
    } catch (cause) {
      console.error('[productsStore] fetchRelatedProducts error:', cause)
      return []
    }
  }

  function getProductById(id: string): Product | undefined {
    return products.value.find((item) => item.id === id)
  }

  function getProductBySlug(slug: string): Product | undefined {
    return products.value.find((item) => item.slug === slug)
  }

  return {
    products,
    categories,
    brands,
    banners,
    campaigns,
    featuredProducts,
    loading,
    loaded,
    catalogLoaded,
    error,
    totalCount,
    loadProducts,
    loadCatalog,
    fetchProductBySlug,
    fetchRelatedProducts,
    getProductById,
    getProductBySlug,
  }
})