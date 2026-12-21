# SuperStep Nuxt 4 E-Ticaret Uygulaması

Nuxt 4, Vue 3, Strict TypeScript, Tailwind CSS, Pinia, yerel Express + JSON REST API ve Firebase (Auth + Firestore) kullanılarak **Atomic Design** mimarisiyle geliştirilmiş kapsamlı bir e-ticaret web uygulamasıdır.

## Öne Çıkan Özellikler

- **Hibrit Render Mimarisi (`routeRules`):** Katalog ve ürün sayfalarında SSR, kurumsal bilgilendirme sayfalarında SSG (prerender), sepet/ödeme/hesap akışlarında CSR.
- **Atomic Design Bileşen Mimarisi:** 16 Atom, 13 Molecule ve 14 Organism olmak üzere toplam 43 yeniden kullanılabilir, strict TypeScript bileşeni.
- **Dosya Tabanlı Yönlendirme:** 28 sayfa, dinamik ürün/kategori/marka/sipariş rotaları, iç içe `hesabim/` alt sayfaları ve özel `error.vue` sayfası.
- **4 Ayrı Layout & 3 Route Middleware:** `default`, `auth`, `checkout`, `account` layout'ları ile `auth`, `guest` ve `cart-not-empty` koruma katmanları.
- **Özel Express + JSON REST API (`server-api/`):** `json-server` kullanmadan 112 ürün, 11 kategori, 11 marka, 4 banner, 6 kampanya ve 10 mağaza sunan, filtreleme, sıralama, arama, sayfalama ve kupon doğrulama destekli 15 API ucu.
- **Firebase Auth & Firestore Entegrasyonu:** Kullanıcı oturumu, adresler, favoriler, sepet, siparişler ve ürün yorumları için kullanıcı kapsamlı `firestore.rules` güvenliği ve çevrimdışı yerel fallback desteği.
- **Katı Tip Güvenliği:** `typescript.strict: true` altında sıfır `any` kullanımı ve 6 merkezi tip dosyası (`app/types/`).

## Teknoloji Yığını

| Katman | Teknoloji |
| --- | --- |
| Çerçeve | Nuxt 4, Vue 3 (`<script setup lang="ts">`) |
| Dil & Stil | TypeScript (`strict: true`), Tailwind CSS |
| Durum Yönetimi | Pinia (`@pinia/nuxt`) — 8 modüler store |
| Katalog Backend | Node.js + Express (`server-api/index.mjs`, JSON veri katmanı) |
| Kullanıcı & Sipariş Backend | Firebase Authentication & Cloud Firestore |

## Hibrit Render Stratejisi (`routeRules`)

| Strateji | Rotalar |
| --- | --- |
| **SSR (`ssr: true`)** | `/`, `/urun/**`, `/kategori/**`, `/marka/**`, `/arama`, `/kampanyalar`, `/superkids`, `/magazalar` |
| **SSG (`prerender: true`)** | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari` |
| **CSR (`ssr: false`)** | `/sepet`, `/odeme`, `/siparis-onayi`, `/siparis-takip`, `/giris`, `/kayit`, `/sifre-sifirla`, `/hesabim`, `/hesabim/**` |

## Proje Klasör Yapısı

```text
superstep-nuxt/
├── app/
│   ├── assets/css/          # Global stiller (Tailwind)
│   ├── components/
│   │   ├── atoms/           # 16 temel UI bileşeni
│   │   ├── molecules/       # 13 birleşik UI bileşeni
│   │   └── organisms/       # 14 sayfa bölümü ve global modallar
│   ├── composables/         # 8 composable (API, SEO, doğrulama, yorumlar, vb.)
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

> **Güvenlik Notu:** `.env` dosyası `.gitignore` ile sürüm kontrolünden hariç tutulmuştur; repoda açık API anahtarı bulunmaz.

### 3. Geliştirme Ortamını Başlatın

Express katalog API'si (`http://localhost:3001/api`) ve Nuxt uygulamasını (`http://localhost:3000`) birlikte başlatmak için:

```bash
npm run dev:all
```

Yalnızca API sunucusunu veya yalnızca Nuxt uygulamasını ayrı başlatmak için:

```bash
npm run api   # Express API (port 3001)
npm run dev   # Nuxt 4 (port 3000)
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

Yerel Express sunucusu `http://localhost:3001/api` altında aşağıdaki uçları sağlar:

- `GET /api/health` — Sunucu sağlık kontrolü
- `GET /api/products`, `GET /api/products/featured`, `GET /api/products/search`, `GET /api/products/:idOrSlug`, `GET /api/products/:idOrSlug/related`
- `GET /api/categories`, `GET /api/categories/:slug`
- `GET /api/brands`, `GET /api/brands/:slug`
- `GET /api/banners`
- `GET /api/campaigns`, `GET /api/campaigns/:slug`
- `GET /api/stores`
- `POST /api/coupons/validate`

## Yapay Zeka Destekli Geliştirme

Bu proje, `AGENTS.md` içinde tanımlanan mimari ve kod kalitesi kuralları doğrultusunda GitHub Copilot Agent ve Gemini desteğiyle geliştirilmiştir. Tüm mimari kararlar, istem özetleri ve manuel doğrulama adımları `AI-LOG.md` dosyasında kayıtlıdır.