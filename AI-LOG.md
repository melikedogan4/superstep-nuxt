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