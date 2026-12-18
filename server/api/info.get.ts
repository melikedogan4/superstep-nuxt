import { categories } from '~/data/categories.js'
import { banners } from '~/data/banners.js'

export default defineEventHandler(() => ({ categories, banners }))