<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AccountView from './views/AccountView.vue'
import AuthView from './views/AuthView.vue'
import BrandWorldView from './views/BrandWorldView.vue'
import CartView from './views/CartView.vue'
import CatalogView from './views/CatalogView.vue'
import CheckoutView from './views/CheckoutView.vue'
import FavoritesView from './views/FavoritesView.vue'
import HelpView from './views/HelpView.vue'
import NotFoundView from './views/NotFoundView.vue'
import OrderTrackingView from './views/OrderTrackingView.vue'
import ProductDetailView from './views/ProductDetailView.vue'
import StoresView from './views/StoresView.vue'
import SuperKidsView from './views/SuperKidsView.vue'

const route = useRoute()
const catalogPaths = new Set([
  '/superkids/kiz-cocuk', '/superkids/erkek-cocuk', '/superkids/aksesuar',
  '/superkids/bot-mont', '/superkids/sneaker', '/superkids/markalar', '/superkids/indirim',
  '/kadin', '/erkek', '/cocuk', '/giyim', '/indirim', '/trend-modeller', '/arama',
  '/markalar'
])
const helpPaths = new Set(['/yardim', '/iade-iptal', '/kampanyalar', '/hakkimizda', '/supermember'])
const page = computed(() => {
  const path = route.path
  if (path === '/superkids') return { component: SuperKidsView }
  if (path === '/house-of-superstep') return { component: BrandWorldView, props: { world: 'house' } }
  if (path === '/heartbeat') return { component: BrandWorldView, props: { world: 'heartbeat' } }
  if (catalogPaths.has(path) || path.startsWith('/kategori/')) return { component: CatalogView, props: catalogProps(path) }
  if (path.startsWith('/urun/')) return { component: ProductDetailView }
  if (path === '/sepet') return { component: CartView }
  if (path === '/odeme') return { component: CheckoutView }
  if (path === '/giris' || path === '/uye-ol') return { component: AuthView }
  if (path === '/hesabim') return { component: AccountView }
  if (path === '/favoriler' || path === '/favorilerim') return { component: FavoritesView }
  if (path === '/magazalar') return { component: StoresView }
  if (path === '/siparis-takip') return { component: OrderTrackingView }
  if (helpPaths.has(path)) return { component: HelpView }
  return { component: NotFoundView }
})

function catalogProps(path) {
  if (path === '/superkids/kiz-cocuk') return { childSubGender: 'Kız Çocuk' }
  if (path === '/superkids/erkek-cocuk') return { childSubGender: 'Erkek Çocuk' }
  if (path === '/superkids/aksesuar') return { childSubGender: 'Çocuk Aksesuar' }
  if (path === '/superkids/bot-mont') return { childOnly: true, childCategory: ['Bot', 'Mont'] }
  if (path === '/superkids/sneaker') return { childOnly: true, childCategory: 'Sneaker' }
  if (path === '/superkids/markalar') return { childOnly: true }
  if (path === '/superkids/indirim') return { childOnly: true, childSale: true }
  return {}
}
</script>

<template>
  <component :is="page.component" v-bind="page.props || {}" />
</template>