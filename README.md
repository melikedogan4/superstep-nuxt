# SuperStep — Nuxt E-Ticaret Ön Yüz Klonu

Nuxt (Vue 3, `<script setup lang="ts">`), Strict TypeScript, Tailwind CSS, Pinia, yerel Express + JSON REST API ve Firebase (Auth + Firestore) kullanılarak **Atomic Design** mimarisiyle geliştirilmiş kapsamlı bir e-ticaret web uygulamasıdır.

## Hedef Site ve Seçim Gerekçesi

- **Hedef Site:** [SuperStep](https://www.superstep.com.tr/) (spor ayakkabı, giyim ve aksesuar e-ticaret platformu)
- **Seçim Gerekçesi:** SuperStep; çoklu kategori/marka hiyerarşisi, beden/renk varyant seçimi, gelişmiş filtreleme/sıralama, kampanya ve mağaza sayfaları, mini sepet çekmecesi, çok adımlı ödeme akışı ve üye hesap paneli gibi modern bir e-ticaret uygulamasının tüm temel pencerelerini bir arada barındırdığı için seçilmiştir. Bu yapı; SSR, SSG ve CSR render modlarının anlamlı biçimde ayrıştırılmasına, Atomic Design bileşen yeniden kullanımına ve yerel REST API + Firebase hibrit veri mimarisinin gerçekçi bir senaryoda uygulanmasına elverişlidir.

## Öne Çıkan Özellikler

- **Hibrit Render Mimarisi (`routeRules`):** Katalog ve ürün sayfalarında SSR, kurumsal bilgilendirme sayfalarında SSG (prerender), sepet/ödeme/kimlik/hesap akışlarında CSR.
- **Atomic Design Bileşen Mimarisi:** 16 Atom, 13 Molecule (saf prop/emit) ve 14 Organism olmak üzere toplam 43 yeniden kullanılabilir strict TypeScript bileşeni.
- **Dosya Tabanlı Yönlendirme:** 28 sayfa, 4 dinamik/iç içe rota (`urun/[slug]`, `kategori/[slug]`, `marka/[slug]`, `hesabim/siparislerim/[id]` ve `hesabim/` alt sayfaları) ve özel `error.vue` (404 + genel hata).
- **4 Ayrı Layout & 3 Route Middleware:** `default`, `auth`, `checkout`, `account` layout'ları ile `auth`, `guest` ve `cart-not-empty` koruma katmanları.
- **Özel Express + JSON REST API (`server-api/`):** `json-server` kullanmadan 112 ürün, 11 kategori, 11 marka, 4 banner, 6 kampanya ve 10 mağaza sunan 15 API ucu (`/api/products` ve `/api/stores` uçlarında filtreleme, sıralama ve sayfalama destekli).
- **Firebase Auth & Firestore Entegrasyonu:** `users`, `carts`, `favorites`, `orders`, `addresses` ve `reviews` koleksiyonları için kullanıcı kapsamlı `firestore.rules` güvenliği ve çevrimdışı yerel fallback desteği.
- **Katı Tip Güvenliği:** `typescript.strict: true` altında sıfır `any` kullanımı ve 6 merkezi tip dosyası (`app/types/`).

## Teknoloji Yığını

| Katman | Teknoloji |
| --- | --- |
| Çerçeve | Nuxt 4 (Nuxt 3 sonrası güncel Vue 3 tabanlı kararlı sürüm), `<script setup lang="ts">` |
| Dil & Stil | TypeScript (`strict: true`), Tailwind CSS (mobil, tablet, masaüstü kırılımları) |
| Durum Yönetimi | Pinia (`@pinia/nuxt`) — 8 modüler store |
| Katalog Backend | Node.js + Express (`server-api/index.mjs`, yerel `.json` veri katmanı) |
| Kullanıcı & Sipariş Backend | Firebase Authentication & Cloud Firestore (`firebase.client.ts`) |

## Hibrit Render Stratejisi (`routeRules`) ve Gerekçeleri

| Strateji | Rotalar | Seçim Gerekçesi |
| --- | --- | --- |
| **SSR (`ssr: true`)** | `/`, `/urun/**`, `/kategori/**`, `/marka/**`, `/arama`, `/kampanyalar`, `/superkids`, `/magazalar` | Arama motoru indekslenmesi (SEO), Open Graph önizlemeleri ve hızlı ilk içerik gösterimi (FCP) gerekir; ürün, stok ve kampanya verisi dinamik olarak değişebilir. |
| **SSG (`prerender: true`)** | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` | Kurumsal ve bilgilendirme içerikleri nadiren değişir; derleme aşamasında statik HTML olarak üretilerek sunucu yükü sıfırlanır ve en yüksek açılış hızı sağlanır. |
| **CSR (`ssr: false`)** | `/sepet`, `/odeme`, `/siparis-onayi`, `/siparis-takip`, `/giris`, `/kayit`, `/sifre-sifirla`, `/hesabim`, `/hesabim/**` | Kullanıcı oturumuna ve istemci durumuna bağlı kişisel ekranlardır; SEO gerektirmez, Firebase istemci oturumu ve yerel durumla doğrudan tarayıcıda çalışması daha tutarlıdır. |

## Kullanılan Tüm Sayfaların Listesi (37 Sayfa)

| # | Rota | Dosya Yolu | Render Modu | Açıklama |
| --- | --- | --- | --- | --- |
| 1 | `/` | `app/pages/index.vue` | SSR | Ana sayfa (hero banner, öne çıkanlar, markalar, koleksiyonlar) |
| 2 | `/urun/:slug` | `app/pages/urun/[slug].vue` | SSR | Ürün detay (galeri, beden/renk varyantı, yorumlar, benzer ürünler) |
| 3 | `/kategori/:slug` | `app/pages/kategori/[slug].vue` | SSR | Kategori listeleme (filtreleme, sıralama, sayfalama) |
| 4 | `/marka/:slug` | `app/pages/marka/[slug].vue` | SSR | Marka ürün listeleme sayfası |
| 5 | `/arama` | `app/pages/arama.vue` | SSR | Arama sonuçları ve filtreleme |
| 6 | `/kampanyalar` | `app/pages/kampanyalar.vue` | SSR | Aktif kampanya ve indirimler |
| 7 | `/superkids` | `app/pages/superkids.vue` | SSR | Çocuk koleksiyonu vitrin sayfası |
| 8 | `/magazalar` | `app/pages/magazalar.vue` | SSR | Mağaza listesi ve şehir/konsept filtreleme |
| 9 | `/hakkimizda` | `app/pages/hakkimizda.vue` | SSG | Kurumsal hakkında sayfası |
| 10 | `/sss` | `app/pages/sss.vue` | SSG | Sıkça sorulan sorular |
| 11 | `/iletisim` | `app/pages/iletisim.vue` | SSG | İletişim bilgileri ve destek kanalları |
| 12 | `/gizlilik-politikasi` | `app/pages/gizlilik-politikasi.vue` | SSG | Gizlilik ve KVKK bilgilendirmesi |
| 13 | `/iade-kosullari` | `app/pages/iade-kosullari.vue` | SSG | İade ve değişim koşulları |
| 14 | `/kullanim-kosullari` | `app/pages/kullanim-kosullari.vue` | SSG | Site kullanım koşulları |
| 15 | `/sepet` | `app/pages/sepet.vue` | CSR | Sepet yönetimi, adet güncelleme ve kupon uygulama |
| 16 | `/odeme` | `app/pages/odeme.vue` | CSR | Çok adımlı ödeme (adres → kargo → ödeme) |
| 17 | `/siparis-onayi` | `app/pages/siparis-onayi.vue` | CSR | Sipariş oluşturma onay ekranı |
| 18 | `/siparis-takip` | `app/pages/siparis-takip.vue` | CSR | Sipariş numarasıyla takip ekranı |
| 19 | `/giris` | `app/pages/giris.vue` | CSR | Kullanıcı giriş sayfası (`guest` middleware) |
| 20 | `/kayit` | `app/pages/kayit.vue` | CSR | Yeni üyelik oluşturma sayfası (`guest` middleware) |
| 21 | `/sifre-sifirla` | `app/pages/sifre-sifirla.vue` | CSR | Şifre sıfırlama talebi sayfası |
| 22 | `/hesabim` (kapsayıcı) | `app/pages/hesabim.vue` | CSR | İç içe hesap rotaları üst bileşeni (`auth` middleware) |
| 23 | `/hesabim` | `app/pages/hesabim/index.vue` | CSR | Kullanıcı profil özeti ve bilgileri |
| 24 | `/hesabim/siparislerim` | `app/pages/hesabim/siparislerim/index.vue` | CSR | Geçmiş sipariş listesi |
| 25 | `/hesabim/siparislerim/:id` | `app/pages/hesabim/siparislerim/[id].vue` | CSR | Tekil sipariş detay ekranı |
| 26 | `/hesabim/adreslerim` | `app/pages/hesabim/adreslerim.vue` | CSR | Kayıtlı adres listesi ve ekleme/düzenleme |
| 27 | `/hesabim/favorilerim` | `app/pages/hesabim/favorilerim.vue` | CSR | Favori ürünler listesi |
| 28 | `/hesabim/yorumlarim` | `app/pages/hesabim/yorumlarim.vue` | CSR | Kullanıcının yaptığı ürün değerlendirmeleri |

> **Sistem Hata Sayfası:** `app/error.vue` (404 Bulunamadı ve genel hata durumları için özelleştirilmiş ekran).

## Proje Klasör Yapısı

```text
superstep-nuxt/
├── app/
│   ├── assets/css/          # Global stiller (Tailwind)
│   ├── components/
│   │   ├── atoms/           # 16 temel UI bileşeni
│   │   ├── molecules/       # 13 birleşik UI bileşeni (yalnızca prop/emit)
│   │   └── organisms/       # 14 sayfa bölümü, çekmece ve global modallar
│   ├── composables/         # 8 composable (API, SEO, form doğrulama, yorumlar, vb.)
│   ├── layouts/             # 4 layout (default, auth, checkout, account)
│   ├── middleware/          # 3 route middleware (auth, guest, cart-not-empty)
│   ├── pages/               # 28 dosya tabanlı sayfa (dinamik ve iç içe rotalar dahil)
│   ├── plugins/             # firebase.client.ts
│   ├── stores/              # 8 strict TypeScript Pinia store
│   ├── types/               # 6 merkezi TypeScript tip dosyası
│   ├── app.vue
│   └── error.vue
├── server-api/              # Port 3001 üzerinde çalışan yerel Express REST API + JSON kataloğu
├── firestore.rules          # Kullanıcı kapsamlı Firestore güvenlik kuralları
├── firebase.json            # Firebase Hosting & Firestore yapılandırması
├── .env.example             # Ortam değişkeni şablonu (gerçek anahtar içermez)
├── AGENTS.md                # AI Agent geliştirme kuralları
└── AI-LOG.md                # Yapay zeka destekli geliştirme günlüğü
```

## Kurulum ve Çalıştırma

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Ortam Değişkenlerini Ayarlayın

`.env.example` dosyasını kopyalayarak proje kökünde `.env` oluşturun ve kendi Firebase proje bilgilerinizi girin:

```bash
cp .env.example .env
```

> **Güvenlik Notu:** `.env` dosyası `.gitignore` ile sürüm kontrolünden hariç tutulmuştur; repoda açık API anahtarı bulunmaz. Firebase anahtarları girilmeden çalıştırıldığında katalog özellikleri yerel Express API ile tam çalışır, kullanıcı verileri ise yerel fallback mekanizmasıyla çalışmaya devam eder.

### 3. Geliştirme Ortamını Başlatın

Express katalog API'si (`http://localhost:3001/api`) ve Nuxt uygulamasını (`http://localhost:3000`) birlikte başlatmak için:

```bash
npm run dev:all
```

Yalnızca API sunucusunu veya yalnızca Nuxt uygulamasını ayrı başlatmak için:

```bash
npm run api   # Express API (port 3001)
npm run dev   # Nuxt (port 3000)
```

### 4. Üretim Derlemesi ve Statik Üretim

```bash
# TypeScript tip kontrolü
npx vue-tsc --noEmit

# SSR + SSG hibrit üretim derlemesi
npm run build

# Üretim derlemesini yerelde önizleme
npm run preview

# Tam statik site üretimi (önce server-api çalışır durumda olmalıdır)
npm run generate
```

## REST API Uçları (`server-api`)

Yerel Express sunucusu `http://localhost:3001/api` altında aşağıdaki 15 ucu sağlar:

- `GET /api/health` — Sunucu sağlık kontrolü
- `GET /api/products` — **Filtreleme, sıralama ve sayfalama destekli** ana ürün listesi
- `GET /api/products/featured`, `GET /api/products/search`, `GET /api/products/:idOrSlug`, `GET /api/products/:idOrSlug/related`
- `GET /api/categories`, `GET /api/categories/:slug`
- `GET /api/brands`, `GET /api/brands/:slug`
- `GET /api/banners`
- `GET /api/campaigns`, `GET /api/campaigns/:slug`
- `GET /api/stores` — **Filtreleme (`city`, `concept`, `q`), sıralama (`sort`) ve sayfalama (`page`, `limit`) destekli** mağaza listesi
- `POST /api/coupons/validate` — Kupon doğrulama ve indirim hesaplama

## Birim Testleri ve Performans (Bonus)

- **Vitest Birim Testleri (`npm test`):** `vitest.config.ts` ve `tests/` altında `useFormatters.test.ts` (6 test), `useFormValidation.test.ts` (7 test) ve `useDebounce.test.ts` (3 test) olmak üzere toplam **16 birim testi** tanımlanmıştır; tamamı sıfır hata ile geçmektedir.
- **Lighthouse Performans Optimizasyonu (`npx nuxt preview`):** Ana sayfa hero görseline gerçek piksel `width`/`height` ve `fetchpriority="high"`, ekran altı banner görsellerine ise `loading="lazy" decoding="async"` eklenerek görsel tasarım değişmeden **CLS `0.787` → `0`**, **Performance `55` → `80`** seviyesine çıkarılmıştır.
  - **Ölçüm Özeti (Desktop):** Performance **80**, Accessibility **87**, Best Practices **100**, SEO **100** (FCP `0.6 s`, TBT `0 ms`, Speed Index `0.6 s`, CLS `0`).
## Bilinen Eksikler ve Sınırlamalar

- **Ödeme, kargo ve stok düşümü simülasyonu:** Proje kapsamı gereği gerçek sanal POS, kargo firması API'si veya canlı stok senkronizasyonu bağlanmamıştır; bu adımlar istemci ve Firestore üzerinde simüle edilir.
- **Yerel katalog sunucusu bağımlılığı:** Katalog verileri port `3001` üzerinde çalışan yerel Express API'den (`server-api/data/*.json`) servis edilir; üretim ortamına alınması durumunda `NUXT_PUBLIC_API_BASE` değişkeninin canlı bir API adresine yönlendirilmesi gerekir.
- **Ek isteğe bağlı özellikler:** Çoklu dil (`i18n`), karanlık tema (dark mode) ve canlı sunucu yayını (deploy) isteğe bağlı bonus kapsamında olup mevcut sürüme dahil edilmemiştir; birim testleri (Vitest) ve Lighthouse performans optimizasyonu projeye eklenmiştir.
- **Statik üretimde Windows eşzamanlılık ayarı:** Windows dosya sisteminde paralel prerender önbellek yazımı `EPERM` hatası üretebildiği için `nuxt.config.ts` içinde `nitro.prerender.concurrency: 1` olarak yapılandırılmıştır.

## Yapay Zeka Destekli Geliştirme

Bu proje, `AGENTS.md` içinde tanımlanan mimari ve kod kalitesi kuralları doğrultusunda GitHub Copilot Agent ve Gemini desteğiyle geliştirilmiştir. Tüm mimari kararlar, istem özetleri ve manuel doğrulama adımları `AI-LOG.md` dosyasında kayıtlıdır.