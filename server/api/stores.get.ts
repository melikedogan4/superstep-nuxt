import { collection, getDocs } from 'firebase/firestore'
import { firestore } from '../../app/utils/firebase'
import { stores as fallbackStores } from '~/data/stores.js'

export default defineEventHandler(async () => {
  try {
    const snapshot = await getDocs(collection(firestore, 'stores'))
    if (!snapshot.empty) return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }))
  } catch (error) {
    console.warn('Firestore stores unavailable; serving bundled data.', error)
  }
  return fallbackStores
})