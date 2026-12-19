<script setup lang="ts">
import { applyPageSeo } from '../composables/useSeo'

applyPageSeo({
  title: 'Kullanım Koşulları | SuperStep',
  description: 'SuperStep internet sitesi kullanımına, siparişlere ve mesafeli satış süreçlerine ilişkin koşullar.',
  ogTitle: 'Kullanım Koşulları | SuperStep',
  ogDescription: 'Dijital kanallarımızı kullanmadan önce koşulları incele.',
})

const clauses = [
  { title: 'Site Kullanımı', text: 'Siteyi kullanan ziyaretçiler, yürürlükteki mevzuata ve bu kullanım koşullarına uygun davranmayı kabul eder. Hizmetlerin güvenliğini veya sürekliliğini bozacak işlemlere izin verilmez.' },
  { title: 'Ürün ve Fiyat Bilgileri', text: 'Ürün görselleri ve açıklamaları bilgilendirme amacı taşır. Stok, fiyat ve kampanya koşulları siparişin onaylandığı aşamada geçerli bilgiler üzerinden değerlendirilir.' },
  { title: 'Sipariş ve Ödeme', text: 'Sipariş, ödeme ve teslimat adımları ilgili ekranlarda sunulan bilgiler doğrultusunda tamamlanır. Sipariş onayı, ürünün sevk ve satış koşullarının ayrıca teyit edildiği anlamına gelebilir.' },
  { title: 'Mesafeli Satış ve Tüketici Hakları', text: 'Mesafeli satış işlemlerinde tüketicinin emredici mevzuattan doğan hakları saklıdır. Ön bilgilendirme, teslimat, cayma ve bedel iadesi süreçleri sipariş öncesi ve sonrası ilgili ekranlarda açıklanır.' },
  { title: 'Fikri Haklar ve Güncellemeler', text: 'Site içeriği ve marka unsurları ilgili hak sahiplerine aittir. Koşullar mevzuat veya hizmetlerdeki değişiklikler doğrultusunda güncellenebilir; güncel metin bu sayfada yayımlanır.' },
]
</script>

<template>
  <article class="mx-auto max-w-[980px] px-5 py-10 sm:px-8 sm:py-14">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">Yasal Bilgilendirme</p><h1 class="mt-2 text-3xl font-black uppercase">Kullanım Koşulları</h1><p class="mt-3 text-xs text-neutral-500">Son güncelleme: 19 Aralık 2026</p></header>
    <p class="py-6 text-sm leading-7 text-neutral-600">SuperStep dijital kanallarını kullanarak aşağıdaki genel koşulları incelemiş olursun. Tüketici mevzuatından doğan hakların saklıdır.</p>
    <section v-for="(clause, index) in clauses" :key="clause.title" class="border-t border-neutral-200 py-6"><p class="text-xs font-bold text-neutral-400">0{{ index + 1 }}</p><h2 class="mt-2 text-lg font-black uppercase">{{ clause.title }}</h2><p class="mt-3 text-sm leading-7 text-neutral-600">{{ clause.text }}</p></section>
    <p class="border-t border-neutral-200 pt-6 text-xs leading-5 text-neutral-500">Soruların için <NuxtLink to="/iletisim" class="font-bold underline">müşteri hizmetleriyle iletişime geçebilirsin</NuxtLink>.</p>
  </article>
</template>