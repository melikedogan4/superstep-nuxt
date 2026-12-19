<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { ProductReview } from '~/types'
import { useAuthStore } from '../../stores/authStore'
import { useProductReviews } from '../../composables/useProductReviews'
import BaseAlert from '../../components/atoms/BaseAlert.vue'
import BaseSpinner from '../../components/atoms/BaseSpinner.vue'
import EmptyState from '../../components/atoms/EmptyState.vue'
import ReviewCard from '../../components/molecules/ReviewCard.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'

const authStore = useAuthStore()
const productReviews = useProductReviews()
const reviews = ref<ProductReview[]>([])
const loading = ref<boolean>(true)
const loadError = ref<string>('')

onMounted(async (): Promise<void> => {
  const userId = authStore.user?.id
  if (!userId) {
    loading.value = false
    return
  }

  try {
    reviews.value = await productReviews.loadUserReviews(userId)
  } catch {
    loadError.value = 'Değerlendirmelerin şu anda yüklenemiyor.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section>
    <header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">Hesabım</p><h2 class="mt-2 text-2xl font-black uppercase">Yorumlarım</h2></header>
    <div v-if="loading" class="grid min-h-48 place-items-center"><BaseSpinner label="Değerlendirmeler yükleniyor" /></div>
    <BaseAlert v-else-if="loadError" class="mt-5" type="error" title="Yorumlar yüklenemedi">{{ loadError }}</BaseAlert>
    <EmptyState v-else-if="!reviews.length" class="mt-5" title="Henüz değerlendirme yapmadın" description="Satın aldığın ürünlere yorum ekleyerek diğer müşterilere yardımcı olabilirsin."><template #action><NuxtLink to="/hesabim/siparislerim"><BaseButton size="sm">Siparişlerime Git</BaseButton></NuxtLink></template></EmptyState>
    <div v-else class="mt-3 divide-y divide-neutral-200"><ReviewCard v-for="review in reviews" :key="review.id" :username="review.userName" :date="review.createdAt" :verified="review.verifiedPurchase" :text="review.comment" :rating="review.rating" /></div>
  </section>
</template>