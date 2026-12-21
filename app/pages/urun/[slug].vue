<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Heart } from 'lucide-vue-next'
import type { Product, ProductSize, ProductReview } from '~/types'
import { useAuthStore } from '../../stores/authStore'
import { useCatalogApi } from '../../composables/useCatalogApi'
import { useToast } from '../../composables/useToast'
import { useProductReviews, type NewProductReview } from '../../composables/useProductReviews'
import { useFormValidation } from '../../composables/useFormValidation'
import { applyPageSeo } from '../../composables/useSeo'
import { useCartStore } from '../../stores/cartStore'
import { useFavoritesStore } from '../../stores/favoritesStore'
import { useUiStore } from '../../stores/uiStore'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import PriceTag from '../../components/atoms/PriceTag.vue'
import RatingStars from '../../components/atoms/RatingStars.vue'
import BaseSpinner from '../../components/atoms/BaseSpinner.vue'
import BaseInput from '../../components/atoms/BaseInput.vue'
import FormField from '../../components/molecules/FormField.vue'
import ProductGallery from '../../components/organisms/ProductGallery.vue'
import ProductGrid from '../../components/organisms/ProductGrid.vue'
import BreadcrumbNav from '../../components/molecules/BreadcrumbNav.vue'
import ProductSkeletonCard from '../../components/molecules/ProductSkeletonCard.vue'
import ReviewCard from '../../components/molecules/ReviewCard.vue'
import SizeSelector from '../../components/molecules/SizeSelector.vue'

interface ProductDetailData {
  product: Product
  relatedProducts: Product[]
}

const route = useRoute()
const api = useCatalogApi()
const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const toast = useToast()
const productReviews = useProductReviews()
const validation = useFormValidation()
function extractSlug(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0] ?? ''
  return typeof param === 'string' ? param : ''
}

const slug = ref<string>(extractSlug(route.params.slug))
watch(
  () => [route.path, route.params.slug] as const,
  ([path, nextSlug]): void => {
    if (!path.startsWith('/urun/')) return
    const value = extractSlug(nextSlug)
    if (value && value !== slug.value) slug.value = value
  }
)

const { data, pending, error } = await useAsyncData<ProductDetailData>(
  `product-detail-${slug.value}`,
  async (): Promise<ProductDetailData> => {
    const [product, relatedProducts] = await Promise.all([
      api.getProductBySlug(slug.value),
      api.getRelatedProducts(slug.value, 4),
    ])
    return { product, relatedProducts }
  },
  { watch: [slug] }
)

const product = computed<Product | null>((): Product | null => data.value?.product ?? null)
const relatedProducts = computed<Product[]>((): Product[] => data.value?.relatedProducts ?? [])
const reviews = ref<ProductReview[]>([])
const reviewsLoading = ref<boolean>(true)
const reviewSubmitting = ref<boolean>(false)
const reviewRating = ref<number>(5)
const reviewTitle = ref<string>('')
const reviewComment = ref<string>('')
const reviewTitleError = ref<string>('')
const reviewCommentError = ref<string>('')
const selectedSize = ref<ProductSize['size'] | null>(null)
const breadcrumbs = computed(() => product.value ? [
  { label: 'Anasayfa', to: '/' },
  { label: product.value.category, to: `/kategori/${product.value.categorySlug}` },
  { label: product.value.name },
] : [])

watch(product, (nextProduct: Product | null): void => {
  selectedSize.value = nextProduct?.sizes.find((size: ProductSize): boolean => size.stock > 0)?.size ?? null
}, { immediate: true })

async function loadReviews(currentProduct: Product): Promise<void> {
  reviewsLoading.value = true
  try {
    reviews.value = await productReviews.loadProductReviews(currentProduct.id)
  } finally {
    reviewsLoading.value = false
  }
}

watch(product, (nextProduct: Product | null): void => {
  if (nextProduct && import.meta.client) void loadReviews(nextProduct)
})

onMounted((): void => {
  if (product.value) void loadReviews(product.value)
})

if (product.value) {
  applyPageSeo({
    title: `${product.value.name} | ${product.value.brand} | SuperStep`,
    description: product.value.description,
    ogTitle: `${product.value.name} | ${product.value.brand}`,
    ogDescription: product.value.description,
    ogType: 'product',
    ogImage: product.value.images[0]?.url,
  })
} else {
  applyPageSeo({ title: 'Ürün Detayı | SuperStep', description: 'SuperStep ürün detayları ve alışveriş.' })
}

function toggleFavorite(): void {
  if (product.value) favoritesStore.toggleFavorite(product.value)
}

function addToCart(): void {
  const selectedProduct = product.value
  if (!selectedProduct) return
  if (selectedSize.value === null) {
    toast.error('Lütfen bir beden seçin.')
    return
  }
  cartStore.addItem(selectedProduct, selectedSize.value)
  toast.success('Ürün sepete eklendi.')
}

function openQuickView(relatedProduct: Product): void {
  uiStore.openQuickView(relatedProduct)
}

async function submitReview(): Promise<void> {
  const currentProduct = product.value
  const currentUser = authStore.user
  if (!currentProduct || !currentUser) return

  const titleResult = validation.required(reviewTitle.value, 'Başlık')
  const commentResult = validation.required(reviewComment.value, 'Yorum')
  reviewTitleError.value = titleResult.valid ? '' : titleResult.message
  reviewCommentError.value = commentResult.valid ? '' : commentResult.message
  if (!titleResult.valid || !commentResult.valid) return

  reviewSubmitting.value = true
  const input: NewProductReview = {
    productId: currentProduct.id,
    userId: currentUser.id,
    userName: currentUser.name,
    rating: reviewRating.value,
    title: reviewTitle.value.trim(),
    comment: reviewComment.value.trim(),
  }

  try {
    const createdReview = await productReviews.addProductReview(input)
    reviews.value = [createdReview, ...reviews.value.filter((review) => review.id !== createdReview.id)]
    reviewTitle.value = ''
    reviewComment.value = ''
    reviewRating.value = 5
    toast.success('Yorumun kaydedildi.')
  } catch {
    toast.error('Yorum kaydedilemedi. Lütfen tekrar dene.')
  } finally {
    reviewSubmitting.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-10">
    <ProductSkeletonCard v-if="pending" class="max-w-xs" />
    <BaseAlert v-else-if="error" type="error" title="Ürün yüklenemedi">{{ error.message || 'Ürün bilgileri alınamadı.' }}</BaseAlert>
    <EmptyState v-else-if="!product" title="Ürün bulunamadı" description="Aradığın ürün artık mevcut olmayabilir." />
    <template v-else>
      <BreadcrumbNav :items="breadcrumbs" />
      <div class="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery :images="product.images" :product-name="product.name" />
        <section class="lg:py-4">
          <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">{{ product.brand }}</p>
          <h1 class="mt-2 text-2xl font-black uppercase sm:text-3xl">{{ product.name }}</h1>
          <div class="mt-3"><RatingStars :rating="product.rating" :count="product.reviewCount" /></div>
          <div class="mt-5"><PriceTag :price="product.price" :original-price="product.originalPrice" :discount-rate="product.discountRate" /></div>
          <p class="mt-5 max-w-xl text-sm leading-6 text-neutral-600">{{ product.description }}</p>
          <div class="mt-7">
            <div class="mb-3 flex items-center justify-between"><span class="text-xs font-bold uppercase">Beden / Numara</span><span class="text-xs text-neutral-500">{{ selectedSize ?? 'Beden seçin' }}</span></div>
            <SizeSelector v-model="selectedSize" :sizes="product.sizes" />
          </div>
          <div class="mt-7 flex gap-3">
            <BaseButton class="flex-1" @click="addToCart">Sepete Ekle</BaseButton>
            <button type="button" class="grid size-11 shrink-0 place-items-center border border-neutral-300" :aria-label="favoritesStore.isFavorite(product.id) ? 'Favorilerimden çıkar' : 'Favorilerime ekle'" :aria-pressed="favoritesStore.isFavorite(product.id)" @click="toggleFavorite"><Heart :size="19" :fill="favoritesStore.isFavorite(product.id) ? 'currentColor' : 'none'" /></button>
          </div>
          <p class="mt-4 text-xs leading-5 text-neutral-500">{{ cartStore.shippingEstimate }}</p>
        </section>
      </div>
      <section class="mt-14 border-t border-neutral-200 pt-8">
        <h2 class="text-xl font-black uppercase">Ürün Yorumları <span class="text-sm font-medium text-neutral-500">({{ product.reviewCount }})</span></h2>
        <form v-if="authStore.isAuthenticated" class="mt-5 grid gap-4 border border-neutral-200 p-4 sm:grid-cols-2" @submit.prevent="submitReview">
          <FormField label="Puan" html-for="review-rating" required>
            <select id="review-rating" v-model.number="reviewRating" class="h-11 border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-black"><option :value="5">5 yıldız</option><option :value="4">4 yıldız</option><option :value="3">3 yıldız</option><option :value="2">2 yıldız</option><option :value="1">1 yıldız</option></select>
          </FormField>
          <FormField label="Başlık" html-for="review-title" required :error="reviewTitleError">
            <BaseInput id="review-title" v-model="reviewTitle" label="" maxlength="100" />
          </FormField>
          <FormField label="Yorumun" html-for="review-comment" required :error="reviewCommentError" class="sm:col-span-2">
            <textarea id="review-comment" v-model="reviewComment" rows="4" maxlength="2000" class="w-full border border-neutral-300 p-3 text-sm outline-none focus:border-black"></textarea>
          </FormField>
          <div class="sm:col-span-2"><BaseButton type="submit" :disabled="reviewSubmitting">{{ reviewSubmitting ? 'Gönderiliyor...' : 'Yorumu Gönder' }}</BaseButton></div>
        </form>
        <p v-else class="mt-4 text-sm text-neutral-600"><NuxtLink :to="{ path: '/giris', query: { redirect: route.fullPath } }" class="font-bold underline underline-offset-4">Giriş yap</NuxtLink> ve ürün hakkındaki değerlendirmeyi paylaş.</p>
        <div v-if="reviewsLoading" class="grid min-h-24 place-items-center"><BaseSpinner label="Ürün yorumları yükleniyor" /></div>
        <div v-else-if="reviews.length" class="mt-3 divide-y divide-neutral-200">
          <article v-for="review in reviews" :key="review.id" class="border-b border-neutral-200 py-3">
            <p v-if="review.title" class="mb-1 text-sm font-bold">{{ review.title }}</p>
            <ReviewCard :username="review.userName" :date="review.createdAt" :verified="review.verifiedPurchase" :text="review.comment" :rating="review.rating" />
          </article>
        </div>
        <EmptyState v-else title="Henüz yorum yok" description="Bu ürün için ilk değerlendirmeyi sen paylaşabilirsin." />
      </section>
      <section v-if="relatedProducts.length" class="mt-14 border-t border-neutral-200 pt-8">
        <h2 class="mb-6 text-xl font-black uppercase">Benzer Ürünler</h2>
        <ProductGrid :products="relatedProducts" :favorite-ids="favoritesStore.favoriteIds" @toggle-favorite="favoritesStore.toggleFavorite" @add-to-cart="openQuickView" />
      </section>
    </template>
  </div>
</template>