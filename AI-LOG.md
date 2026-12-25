# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosya, proje geliştirme sürecinde yapay zeka araçlarıyla yapılan mimari planlamaları, önemli istemleri, çıktı değerlendirmelerini ve manuel doğrulamaları kaydeder.

---

## Kayıt 1 — Mevcut Proje Envanteri ve Gereksinim Fark Analizi
- **Tarih:** 2026-12-18
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** Mevcut Nuxt projesinin klasör yapısını, `package.json` ve `nuxt.config.ts` dosyalarını dersin yeni gereksinim belgesiyle karşılaştırıp eksikleri ve öncelikli dönüşüm yol haritasını çıkarmak.
- **Üretilen Çıktının Değerlendirilmesi:** Katalog verisinin Firestore'dan yerel Express + JSON API'ye taşınması, `[...slug].vue` yerine dosya tabanlı 15+ sayfa açılması, CSR `routeRules` eksikliği, TypeScript `strict` geçişi ve 50+ commit planı net biçimde ayrıştırıldı.
- **Elle Yapılan Doğrulama / Düzeltme:** PowerShell üzerinden proje dosya listesi ve Git durumu kontrol edildi; Firestore'a manuel ürün ekleme adımı gereksinimlerle çeliştiği için iptal edildi.

## Kayıt 2 — Firebase Anahtarlarının `.env` + `runtimeConfig` Yapısına Taşınması
- **Tarih:** 2026-12-18
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** `app/utils/firebase.ts` içinde açık yazılı Firebase yapılandırma anahtarlarını gizlilik kurallarına uygun olarak `.env` ve `nuxt.config.ts` (`runtimeConfig`) üzerinden okunacak şekilde yeniden düzenlemek, `.env.example` oluşturmak ve `typescript.strict: true` ayarını açmak.
- **Üretilen Çıktının Değerlendirilmesi:** `firebase.client.ts` üzerinden `useRuntimeConfig().public` okuyup `firebaseApp`, `firestore` ve `firebaseAuth` örneklerini başlatan temiz bir yapı önerildi; gerçek anahtarlar yapay zeka bağlamıyla paylaşılmadı.
- **Elle Yapılan Doğrulama / Düzeltme:** `.env` dosyası yerel ortamda gerçek anahtarlarla elle oluşturuldu, `.gitignore` kontrol edildi, `npm run dev` ile uygulama ayağa kaldırılarak tarayıcı konsolunda kırmızı hata ve hidrasyon uyuşmazlığı olmadığı doğrulandı.
## Kayıt 3 — Merkezi Strict TypeScript Tip Sisteminin Kurulması
- **Tarih:** 2026-12-18
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** Mevcut veri şemalarına uyumlu, `strict: true` altında açık `any` içermeyen merkezi TypeScript arayüzlerini (`app/types/`) oluşturmak.
- **Üretilen Çıktının Değerlendirilmesi:** `api.ts`, `catalog.ts`, `commerce.ts`, `user.ts` ve `index.ts` olmak üzere 5 dosyada toplam 33 arayüz ve tip tanımı üretildi.
- **Elle Yapılan Doğrulama / Düzeltme:** `nuxt.config.ts` içindeki `pages:extend` hook'unda strict modun yakaladığı olası `undefined` hatası optional chaining (`?.`) ile giderildi; VS Code Problems panelinin sıfır hata verdiği doğrulandı.

## Kayıt 4 — 112 Ürünlük JSON Kataloğu ve Yerel Express REST API Sunucusu
- **Tarih:** 2026-12-18
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** `json-server` kullanmadan port 3001 üzerinde çalışan, filtreleme, sıralama, arama, sayfalama ve kupon doğrulama destekli kendi Express + JSON REST API sunucumuzu (`server-api/`) kurmak ve kataloğu 100+ ürüne genişletmek.
- **Üretilen Çıktının Değerlendirilmesi:** Mevcut 44 ürün korunarak 112 benzersiz ürün, 11 kategori, 11 marka, 4 banner, 6 kampanya ve 10 mağaza verisi üretildi; 15 uçlu `server-api/index.mjs` yazıldı ve `package.json` içine `api` ile `dev:all` betikleri eklendi.
- **Elle Yapılan Doğrulama / Düzeltme:** `npm run api` çalıştırılarak `http://localhost:3001/api/health` ve `http://localhost:3001/api/products?brand=nike&sort=price-asc&limit=3` uçları tarayıcıda canlı test edildi; Türkçe karakterler, sıralama ve sayfalama metaverisi doğrulandı.
## Kayıt 5 — Strict TypeScript Pinia Store Dönüşümü, Express API ve Firebase Entegrasyonu
- **Tarih:** 2026-12-18
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** Tüm Pinia store'larını katı TypeScript'e (`.ts`) geçirmek, katalog/mağaza/kupon akışlarını Express REST API'ye (`useCatalogApi`), üyelik ve sipariş işlemlerini Firebase Auth + Firestore yapısına bağlamak.
- **Üretilen Çıktının Değerlendirilmesi:** `useCatalogApi.ts` composable'ı ile 15 API ucu tiplendi; 7 Pinia store'un tamamı `.ts` olarak yenilendi; layout ve bileşenlerden statik `app/data/` bağımlılıkları kaldırıldı.
- **Elle Yapılan Doğrulama / Düzeltme:** `npm run dev:all` canlı testinde yakalanan üç hata (eski `/api/products` ve `/api/stores` çağrılarının Express API verisini ezmesi, `[...slug].vue` catch-all rotasında `route.params.slug` dizisi yüzünden ürün detayının açılmaması ve arama menüsünün dış tıklamada kapanmaması) giderilip tarayıcıda yeniden doğrulandı.
## Kayıt 6 — Çekirdek Altyapı Katmanı (uiStore, Composable'lar, Middleware'ler) ve Eksik Atom/Molecule Bileşenleri
- **Tarih:** 2026-12-19
- **Kullanılan Araç:** GitHub Copilot Agent + Gemini
- **İstem / Amaç:** Gereksinim listesindeki sayısal sınırları ve mimari katmanları tamamlamak için `uiStore.ts`, 5 composable (`useToast`, `useDebounce`, `useFormatters`, `useFormValidation`, `useSeo`), 3 route middleware (`auth`, `guest`, `cart-not-empty`), 8 yeni Atom ve 5 yeni Molecule bileşeni oluşturmak.
- **Üretilen Çıktının Değerlendirilmesi:** Tüm yeni dosyalar strict TypeScript ve sıfır `any` kuralına uygun üretildi; Atomic Design bağımlılık yönü korundu. Toplam 16 Atom ve 13 Molecule sayısına ulaşıldı.
- **Elle Yapılan Doğrulama / Düzeltme:** `vue-tsc --noEmit` ve VS Code Problems paneli kontrol edilip yeni `app/types/ui.ts` ve güncellenen tip export'ları ayrı commit'ler halinde doğrulandı.

## Kayıt 7 — Atomic Design Katman Ayrımı ve Tüm Mevcut Bileşenlerin Strict TypeScript Dönüşümü
- **Tarih:** 2026-12-19
- **Kullanılan Araç:** GitHub Copilot Agent + Gemini
- **İstem / Amaç:** `SearchBar.vue` molecule bileşenindeki doğrudan Pinia store bağımlılığını kaldırıp prop/emit yapısına geçirmek ve projede JavaScript olarak kalan 26 `.vue` dosyasının tamamını `<script setup lang="ts">` yapısına taşımak.
- **Üretilen Çıktının Değerlendirilmesi:** `SearchBar.vue` saf molecule haline getirildi (`products` prop'u `AppHeader` organism'inden aktarılıyor); 8 Atom, 7 Molecule, 7 Organism ve 4 sayfa dosyası tiplendi.
- **Elle Yapılan Doğrulama / Düzeltme:** `vue-tsc --noEmit`, `any` taraması ve `git diff --check` çalıştırılarak tip güvenliği doğrulandı; değişiklikler katman bazlı küçük commit'lere bölündü.
## Kayıt 8 — 4 Layout Mimarisi, Global Modallar ve Gerçek Dosya Tabanlı Alışveriş/Kimlik Rotaları
- **Tarih:** 2026-12-19
- **Kullanılan Araç:** GitHub Copilot Agent + Gemini
- **İstem / Amaç:** `default.vue` layout'undan veri çekme katmanını kaldırıp `auth`, `checkout`, `account` layout'larını eklemek; global UI organism'lerini (`ToastContainer`, `LoginModal`, `QuickViewModal`, `AddressModal`) ve 14 gerçek Nuxt sayfasını (`urun/[slug]`, `kategori/[slug]`, `marka/[slug]`, sepet, ödeme, kimlik) oluşturmak.
- **Üretilen Çıktının Değerlendirilmesi:** Layout'lar saf iskelet katmanına ayrıldı, tüm sayfalarda `useSeo` ve yükleme/hata durumları uygulandı; ayrıca `useProductListing` ve `useProductReviews` composable'ları eklendi.
- **Elle Yapılan Doğrulama / Düzeltme:** Tarayıcı önizlemesinde `/odeme` sayfasında hem layout hem sayfa içinde çift adım çubuğu oluştuğu tespit edildi ve sonraki adımda düzeltmek üzere not alındı; `vue-tsc --noEmit` sıfır hatayla geçti.

## Kayıt 9 — İç İçe Hesabım Rotaları, Statik SSG Sayfaları, `error.vue` ve `[...slug].vue` Temizliği
- **Tarih:** 2026-12-19
- **Kullanılan Araç:** GitHub Copilot Agent + Gemini
- **İstem / Amaç:** `hesabim/` alt sayfalarını (profil, sipariş listesi ve `[id]` detayı, adresler, favoriler, yorumlar), 6 API'siz statik SSG bilgilendirme sayfasını ve `app/error.vue` dosyasını oluşturup eski `[...slug].vue` catch-all yönlendirmesini ve `pages/views/` klasörünü kaldırmak.
- **Üretilen Çıktının Değerlendirilmesi:** Gerçek dosya tabanlı 25+ sayfa, 4 dinamik/iç içe rota ve `nuxt.config.ts` üzerinde SSR (8) / SSG (6) / CSR (9) `routeRules` dağılımı tamamlandı; `/odeme` çift adım çubuğu `uiStore.checkoutStep` ile tekilleştirildi.
- **Elle Yapılan Doğrulama / Düzeltme:** Tüm bileşen linkleri yeni rotalara göre denetlendi, `vue-tsc --noEmit` ve `any` taraması sıfır hata ile doğrulandı.

## Kayıt 10 — Firestore Ürün Yorumları, Güvenlik Kuralları, Ölü Kod Temizliği ve Build/Generate Doğrulaması
- **Tarih:** 2026-12-21
- **Kullanılan Araç:** GitHub Copilot Agent + Gemini
- **İstem / Amaç:** `useProductReviews.ts` composable'ını Firestore `reviews` koleksiyonuna bağlamak, kullanıcı kapsamlı `firestore.rules` dosyasını oluşturmak, kullanılmayan eski klasörleri (`app/views`, `app/pages/views`, `app/data`, `server/api`) temizlemek ve `npm run build` / `npm run generate` üretim derlemelerini doğrulamak.
- **Üretilen Çıktının Değerlendirilmesi:** Yorum okuma/ekleme/listeleme akışı yerel fallback destekli olarak Firestore'a bağlandı; `users`, `addresses`, `orders`, `favorites`, `carts` ve `reviews` koleksiyonları için `request.auth.uid` tabanlı `firestore.rules` ve `firebase.json` yapılandırması eklendi.
- **Elle Yapılan Doğrulama / Düzeltme:** PowerShell ile import/referans taraması yapılarak 11 ölü dosya silindi ve `vue-tsc --noEmit` doğrulandı. `npm run build` 12 statik rota (6 sayfa + payload) ile hatasız geçti. `npm run generate` sırasında Windows dosya sisteminde paralel önbellek yazımından kaynaklanan `EPERM` hatası tespit edildi; `nuxt.config.ts` içine `nitro.prerender.concurrency: 1` eklenerek 302 rotanın tamamının hatasız prerender edilmesi sağlandı. Ayrıca `.env` ve `AIza` güvenlik taraması ile `any` taramasının temiz olduğu doğrulandı.

## Kayıt 11 — Gereksinim Belgesi Son Denetimi, `/api/stores` Sıralama/Sayfalama ve `README.md` Tamamlaması
- **Tarih:** 2026-12-21
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** Projenin tüm dosyalarını 6 sayfalık dönem projesi gereksinim belgesiyle madde madde karşılaştırmak; Atomic Design katman ihlalleri, `useSeo.ts` Open Graph etiketleri, `error.vue` durum ayrımı ve Express API parametrelerini doğrulamak.
- **Üretilen Çıktının Değerlendirilmesi:** Atomic Design katman taraması (`atoms`/`molecules`), `useSeo.ts`, `error.vue`, `AGENTS.md` ve 6 JSON dosyasının Git takibi temiz doğrulandı. İki küçük eksik tespit edildi: (1) Express API'de en az 2 uçta filtre/sıralama/sayfalama şartını güçlendirmek için `/api/stores` ucuna geriye dönük uyumlu `sort`, `page`, `limit` ve `meta` eklendi; (2) `README.md`'ye hedef site seçim gerekçesi, render modu gerekçe sütunu, 28 sayfanın tam listesi ve bilinen eksikler bölümü eklendi.
- **Elle Yapılan Doğrulama / Düzeltme:** `server-api/index.mjs`, `README.md` ve `AI-LOG.md` güncellenip commit'lendi ve GitHub'a (`origin/main`) gönderildi.
## Kayıt 12 — Hesabım/Favorilerim Arayüzü, Mobil/Tablet Responsive Düzeltmeleri ve Firestore Sepet/Favori Senkronu
- **Araç:** Gemini / Yapay Zeka Kodlama Ajanı
- **İstem ve Kapsam:** Hesabım sayfasının SuperMember Silver kartı ve Favorilerim sayfasının beden seçici + benzer ürünler vitriniyle hedef siteye eşitlenmesi; mobil ve tablet kırılımlarında üst menü, 3'lü kampanya kartları, yatay vitrinler, footer akordeonları ve sol açılır menü (`+` alt başlık akordeonları) düzenlemeleri; `cartStore` ve `favoritesStore` için Firestore `carts` ve `favorites` koleksiyon senkronizasyonu.
- **Doğrulama:** `npx vue-tsc --noEmit`, `npm run build` ve tarayıcıda mobil/tablet/masaüstü kırılım testleri ile doğrulandı.

## Kayıt 13 — Firestore Yorum Senkronizasyonu, Vitest Birim Testleri ve Lighthouse Performans Optimizasyonu
- **Tarih:** 2026-12-25
- **Kullanılan Araç:** Gemini
- **İstem / Amaç:** Ürün detay sayfasındaki `submitQuickReview` fonksiyonunu Firestore `reviews` koleksiyonuna bağlamak; mevcut sayfa ve bileşen tasarımını değiştirmeden bonus kriterleri kapsamında Vitest birim testlerini kurmak ve Lighthouse Performans skorunu ≥ 80 seviyesine ulaştırmak.
- **Üretilen Çıktının Değerlendirilmesi:** `app/pages/urun/[slug].vue` içinde `productReviews.addProductReview` çağrısı ile yorumların Firestore `reviews` koleksiyonuna yazılması sağlandı. `vitest.config.ts` ve `tests/` altında 3 composable için toplam 16 birim testi eklendi. `HeroSlider.vue` ana görseline piksel boyutları ile `fetchpriority="high"`, `app/pages/index.vue` ekran altı banner'larına `loading="lazy" decoding="async"` eklenerek sayfa kayması (CLS) `0.787` değerinden `0` değerine düşürüldü.
- **Elle Yapılan Doğrulama / Düzeltme:** `npm test` (3 dosya / 16 test başarılı), `npm run build`, `npm run generate` (557 rota) ve Firebase Console üzerinde `carts`, `favorites`, `reviews` koleksiyonları doğrulandı. `npx nuxt preview --port 3002` üzerinde Chrome Lighthouse (Desktop) testinde Performance `80`, Accessibility `87`, Best Practices `100` ve SEO `100` skorları elde edildi.
