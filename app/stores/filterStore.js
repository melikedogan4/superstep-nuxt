import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { products } from '../data/products.js'

export const useFilterStore = defineStore('filters', () => {
  const searchText = ref('')
  const sourceProducts = ref(products)
  const brands = ref([])
  const genders = ref([])
  const categories = ref([])
  const sizes = ref([])
  const colors = ref([])
  const priceRange = ref({ min: 0, max: 100000 })
  const sortBy = ref('recommended')

  const filteredProducts = computed(() => {
    const query = searchText.value.trim().toLocaleLowerCase('tr-TR')
    const filtered = sourceProducts.value.filter((product) => {
      const searchable = `${product.brand} ${product.name} ${product.category}`.toLocaleLowerCase('tr-TR')
      return (!query || searchable.includes(query))
        && (!brands.value.length || brands.value.includes(product.brand))
        && (!genders.value.length || genders.value.includes(product.gender) || (product.gender === 'Unisex' && genders.value.some((gender) => ['Kadın', 'Erkek'].includes(gender))))
        && (!categories.value.length || categories.value.includes(product.category))
        && (!sizes.value.length || product.sizes.some((entry) => sizes.value.includes(entry.size)))
        && (!colors.value.length || product.colors.some((entry) => colors.value.includes(entry.name) || colors.value.includes(entry.hex)))
        && product.price >= Number(priceRange.value.min || 0)
        && product.price <= Number(priceRange.value.max || Infinity)
    })

    if (sortBy.value === 'price-asc') return filtered.sort((a, b) => a.price - b.price)
    if (sortBy.value === 'price-desc') return filtered.sort((a, b) => b.price - a.price)
    if (sortBy.value === 'newest') return filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew))
    return filtered
  })

  function setFilter(key, value) {
    if (!(key in { brands, genders, categories, sizes, colors })) return
    const values = { brands, genders, categories, sizes, colors }[key]
    values.value = Array.isArray(value) ? value : [value]
  }

  function clearFilters() {
    searchText.value = ''
    brands.value = []
    genders.value = []
    categories.value = []
    sizes.value = []
    colors.value = []
    priceRange.value = { min: 0, max: 100000 }
    sortBy.value = 'recommended'
  }

  function setProducts(value) {
    sourceProducts.value = value
  }

  return { searchText, brands, genders, categories, sizes, colors, priceRange, sortBy, filteredProducts, setFilter, setProducts, clearFilters }
})
