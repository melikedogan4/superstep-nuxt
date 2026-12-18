import { collection, getDocs } from 'firebase/firestore'
import { firestore } from '../../app/utils/firebase'
import { products as fallbackProducts } from '~/data/products.js'

export default defineEventHandler(async () => {
  try {
    const snapshot = await getDocs(collection(firestore, 'products'))
    if (!snapshot.empty) return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }))
  } catch (error) {
    console.warn('Firestore products unavailable; serving bundled data.', error)
  }
  return fallbackProducts
})