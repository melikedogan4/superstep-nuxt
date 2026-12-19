import { collection, getDocs, query, Timestamp, where } from 'firebase/firestore'
import type { ProductReview } from '~/types'
import { firestore } from '../utils/firebase'

export function useProductReviews() {
  async function loadProductReviews(productId: string): Promise<ProductReview[]> {
    const database = firestore
    if (!database || !productId) return []

    try {
      const snapshot = await getDocs(query(collection(database, 'reviews'), where('productId', '==', productId)))
      return snapshot.docs.map((entry): ProductReview => {
        const data = entry.data() as Partial<ProductReview> & { createdAt?: string | Timestamp }
        const createdAt = data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : data.createdAt ?? ''

        return {
          id: entry.id,
          productId: data.productId ?? productId,
          userId: data.userId ?? '',
          userName: data.userName ?? 'SuperStep Üyesi',
          rating: Number(data.rating ?? 0),
          title: data.title ?? '',
          comment: data.comment ?? '',
          verifiedPurchase: Boolean(data.verifiedPurchase),
          createdAt,
        }
      })
    } catch (cause) {
      console.warn('[useProductReviews] Ürün yorumları yüklenemedi:', cause)
      return []
    }
  }

  return { loadProductReviews }
}