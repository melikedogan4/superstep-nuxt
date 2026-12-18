import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { applicationDefault, cert, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const credentialPath = process.env.FIREBASE_SERVICE_ACCOUNT
const projectId = process.env.FIREBASE_PROJECT_ID || 'superstep-clone'
if (!credentialPath && !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  throw new Error('Set FIREBASE_SERVICE_ACCOUNT or GOOGLE_APPLICATION_CREDENTIALS to a Firebase Admin service-account JSON file.')
}

const app = initializeApp({
  credential: credentialPath ? cert(JSON.parse(await readFile(resolve(credentialPath), 'utf8'))) : applicationDefault(),
  projectId
})
const db = getFirestore(app)
const sourceRoot = resolve(process.cwd(), 'app', 'data')
const [{ products }, { stores }] = await Promise.all([
  import(pathToFileURL(resolve(sourceRoot, 'products.js')).href),
  import(pathToFileURL(resolve(sourceRoot, 'stores.js')).href)
])

async function seed(collectionName, records) {
  const batch = db.batch()
  for (const record of records) {
    batch.set(db.collection(collectionName).doc(String(record.id)), record)
  }
  await batch.commit()
  console.log(`Seeded ${records.length} ${collectionName}.`)
}

await seed('products', products)
await seed('stores', stores)
await app.delete()