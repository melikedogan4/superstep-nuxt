# AGENTS.md — SuperStep E-Ticaret Klonu Ajan ve Geliştirme Kuralları

## 1. Teknoloji Yığını
- **Framework:** Nuxt (Vue 3 + `<script setup lang="ts">`, Options API yasaktır)
- **Dil:** TypeScript (`strict: true`, açık `any` kullanımı yasaktır)
- **Stil:** Tailwind CSS (mobil, tablet, masaüstü responsive kırılımlar)
- **Durum Yönetimi:** Pinia (`app/stores/*.ts`)
- **Katalog API:** Kendi yazdığımız yerel Express + JSON REST API (`server-api/`, port 3001; `json-server` kullanılmaz)
- **Kullanıcı Verisi:** Firebase Authentication + Cloud Firestore (`users`, `carts`, `favorites`, `orders`, `addresses`, `reviews`)

## 2. Atomic Design ve Bağımlılık Kuralları
Bileşenler katı katman hiyerarşisine uyar; bağımlılık yönü yalnızca yukarı doğrudur:
- **Atoms (`app/components/atoms/`):** Tek sorumlu en küçük UI parçaları. Store veya API çağrısı içermez; başka bileşen içe aktarmaz.
- **Molecules (`app/components/molecules/`):** Yalnızca atomlardan oluşur. Sadece `props` ve `emit` ile çalışır; store'a doğrudan erişmez.
- **Organisms (`app/components/organisms/`):** Bağımsız arayüz bölümleri; gerektiğinde composable veya Pinia store kullanabilir.
- **Templates (`app/layouts/`):** Sayfa iskeletleri (`default`, `auth`, `checkout`, `account`). Veri çekmez, yalnızca yerleşim ve slot sağlar.
- **Pages (`app/pages/`):** Dosya tabanlı rotalar; veriyi çeker, `useSeoMeta` tanımlar ve organism'leri birleştirir.

## 3. İsimlendirme ve Kod Standartları
- Bileşenler: `PascalCase.vue` (`BaseButton.vue`, `ProductCard.vue`, `CartDrawer.vue`)
- Composable'lar: `useCamelCase.ts` (`useAuth.ts`, `useProducts.ts`)
- Pinia store'ları: `camelCase.ts` (`catalog.ts`, `cart.ts`, `ui.ts`)
- Tipler: Merkezi `app/types/` klasöründe `PascalCase` arayüz/tipler (`Product`, `CartItem`, `Order`, `ApiResponse<T>`)
- Veri çeken tüm sayfalarda yükleme (skeleton/spinner), hata ve boş durum arayüzleri zorunludur.
- Herkese açık tüm sayfalarda `useSeoMeta` / `useHead` tanımlanır.

## 4. Render Stratejisi (`routeRules`)
- **SSR:** Ana sayfa, kategori listeleme, ürün detay, arama, marka/mağaza, kampanya
- **SSG (`prerender: true`):** Hakkımızda, SSS/Yardım, iletişim, gizlilik politikası, iade koşulları, kullanım koşulları
- **CSR (`ssr: false`):** Sepet, ödeme adımları, hesabım alt sayfaları, favoriler

## 5. Yapılmaması Gerekenler
- Repoya veya yapay zeka sohbet bağlamına API anahtarı, Firebase gizli bilgisi veya kişisel veri koyma.
- Options API, açık `any` tipi veya `json-server` kullanma.
- Atom içine store/API, molecule içine store erişimi veya aşağı yönlü bileşen import'u koyma.
- Hedef sitenin canlı API'lerine otomatik istek (scraping) atma.
- Kodu çalıştırıp doğrulamadan veya devasa tek parça hâlinde commit atma.