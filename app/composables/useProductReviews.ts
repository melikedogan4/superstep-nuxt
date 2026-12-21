import { addDoc, collection, getDocs, query, Timestamp, where } from 'firebase/firestore'
import type { CreateReviewPayload, ProductReview } from '~/types'
import { firestore } from '../utils/firebase'

export interface ProductReviewAuthor {
  userId: string
  userName: string
}

export interface NewProductReview extends CreateReviewPayload, ProductReviewAuthor {
  verifiedPurchase?: boolean
}

const localReviewStorageKey = 'superstep-product-reviews'

function readLocalReviews(): ProductReview[] {
  if (!import.meta.client) return []
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(localReviewStorageKey) || '[]')
    if (!Array.isArray(stored)) return []
    return stored.filter((entry): entry is ProductReview =>
      typeof entry === 'object' && entry !== null &&
      'id' in entry && typeof entry.id === 'string' &&
      'productId' in entry && typeof entry.productId === 'string' &&
      'userId' in entry && typeof entry.userId === 'string' &&
      'userName' in entry && typeof entry.userName === 'string' &&
      'rating' in entry && typeof entry.rating === 'number' &&
      'title' in entry && typeof entry.title === 'string' &&
      'comment' in entry && typeof entry.comment === 'string' &&
      'verifiedPurchase' in entry && typeof entry.verifiedPurchase === 'boolean' &&
      'createdAt' in entry && typeof entry.createdAt === 'string'
    )
  } catch {
    return []
  }
}

function writeLocalReview(review: ProductReview): void {
  if (!import.meta.client) return
  const reviews = readLocalReviews().filter((entry) => entry.id !== review.id)
  reviews.unshift(review)
  localStorage.setItem(localReviewStorageKey, JSON.stringify(reviews))
}

export function useProductReviews() {
  function mapReview(
    id: string,
    data: Partial<ProductReview> & { createdAt?: string | Timestamp },
    fallbackProductId = ''
  ): ProductReview {
    const createdAt = data.createdAt instanceof Timestamp
      ? data.createdAt.toDate().toISOString()
      : data.createdAt ?? ''

    return {
      id,
      productId: data.productId ?? fallbackProductId,
      userId: data.userId ?? '',
      userName: data.userName ?? 'SuperStep Üyesi',
      rating: Number(data.rating ?? 0),
      title: data.title ?? '',
      comment: data.comment ?? '',
      verifiedPurchase: Boolean(data.verifiedPurchase),
      createdAt,
    }
  }

  async function loadProductReviews(productId: string): Promise<ProductReview[]> {
    if (!productId) return []
    const localReviews = readLocalReviews().filter((review) => review.productId === productId)
    const database = firestore
    if (!database) return localReviews

    try {
      const snapshot = await getDocs(query(collection(database, 'reviews'), where('productId', '==', productId)))
      const remoteReviews = snapshot.docs.map((entry): ProductReview => {
        const data = entry.data() as Partial<ProductReview> & { createdAt?: string | Timestamp }
        return mapReview(entry.id, data, productId)
      })
      const remoteIds = new Set(remoteReviews.map((review) => review.id))
      return [...remoteReviews, ...localReviews.filter((review) => !remoteIds.has(review.id))]
    } catch (cause) {
      console.warn('[useProductReviews] Ürün yorumları yüklenemedi:', cause)
      return localReviews
    }
  }

  async function loadUserReviews(userId: string): Promise<ProductReview[]> {
    if (!userId) return []
    const localReviews = readLocalReviews().filter((review) => review.userId === userId)
    const database = firestore
    if (!database) return localReviews

    try {
      const snapshot = await getDocs(query(collection(database, 'reviews'), where('userId', '==', userId)))
      const remoteReviews = snapshot.docs.map((entry): ProductReview => {
        const data = entry.data() as Partial<ProductReview> & { createdAt?: string | Timestamp }
        return mapReview(entry.id, data)
      })
      const remoteIds = new Set(remoteReviews.map((review) => review.id))
      return [...remoteReviews, ...localReviews.filter((review) => !remoteIds.has(review.id))]
    } catch (cause) {
      console.warn('[useProductReviews] Kullanıcı yorumları yüklenemedi:', cause)
      return localReviews
    }
  }

  async function addProductReview(input: NewProductReview): Promise<ProductReview> {
    const review: ProductReview = {
      id: `local-${Date.now()}-${input.productId}`,
      productId: input.productId,
      userId: input.userId,
      userName: input.userName,
      rating: input.rating,
      title: input.title,
      comment: input.comment,
      verifiedPurchase: input.verifiedPurchase ?? false,
      createdAt: new Date().toISOString(),
    }

    const database = firestore
    if (database) {
      try {
        const created = await addDoc(collection(database, 'reviews'), {
          productId: review.productId,
          userId: review.userId,
          userName: review.userName,
          rating: review.rating,
          title: review.title,
          comment: review.comment,
          verifiedPurchase: review.verifiedPurchase,
          createdAt: new Date(),
        })
        return { ...review, id: created.id }
      } catch (cause) {
        console.warn('[useProductReviews] Yorum Firestore kaydedilemedi, yerel depolamaya yazılıyor:', cause)
      }
    }

    writeLocalReview(review)
    return review
  }

  return { loadProductReviews, loadUserReviews, addProductReview }
}