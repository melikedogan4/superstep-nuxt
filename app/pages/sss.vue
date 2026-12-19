<script setup lang="ts">
import { applyPageSeo } from '../composables/useSeo'
import FilterAccordion from '../components/molecules/FilterAccordion.vue'

interface FaqEntry {
  question: string
  answer: string
}

interface FaqGroup {
  title: string
  entries: FaqEntry[]
}

const faqGroups: FaqGroup[] = [
  {
    title: 'Sipariş ve Teslimat',
    entries: [
      { question: 'Siparişim ne zaman kargoya verilir?', answer: 'Siparişler genellikle 2-5 iş günü içinde hazırlanıp kargoya teslim edilir. Güncel durumu Sipariş Takip sayfasından görüntüleyebilirsin.' },
      { question: 'Siparişimi nasıl takip edebilirim?', answer: 'Sipariş numaranı Sipariş Takip sayfasına girerek gönderi durumunu kontrol edebilirsin. Üye girişi yaptıysan sipariş geçmişin Hesabım bölümünde de yer alır.' },
      { question: 'Teslimat adresimi değiştirebilir miyim?', answer: 'Sipariş hazırlık aşamasına geçmeden önce müşteri hizmetleriyle iletişim kurarak adres değişikliği talebini iletebilirsin.' },
    ],
  },
  {
    title: 'İade ve Değişim',
    entries: [
      { question: 'Ürünümü kaç gün içinde iade edebilirim?', answer: 'Kullanılmamış, etiketi ve ambalajı korunmuş ürünler için teslimattan itibaren 30 gün içinde iade talebi oluşturabilirsin.' },
      { question: 'Mağazada değişim yapabilir miyim?', answer: 'Ürün ve sipariş belgelerinle mağazalarımıza başvurabilirsin. Değişim, ürün uygunluğu ve mağaza koşulları kontrol edildikten sonra gerçekleştirilir.' },
    ],
  },
  {
    title: 'Ödeme ve Üyelik',
    entries: [
      { question: 'Hangi ödeme yöntemlerini kullanabilirim?', answer: 'Ödeme adımında sunulan kredi/banka kartı ve diğer aktif ödeme seçeneklerini kullanabilirsin. Kampanyalı taksit koşulları dönemsel olarak değişebilir.' },
      { question: 'Hesap bilgilerimi nereden güncellerim?', answer: 'Giriş yaptıktan sonra Hesabım bölümünden profil bilgilerini, adreslerini ve siparişlerini yönetebilirsin.' },
    ],
  },
]

applyPageSeo({
  title: 'Sıkça Sorulan Sorular | SuperStep',
  description: 'SuperStep sipariş, teslimat, iade, ödeme ve üyelik konularındaki sıkça sorulan soruların yanıtları.',
  ogTitle: 'Sıkça Sorulan Sorular | SuperStep',
  ogDescription: 'Alışverişinle ilgili yanıtları yardım merkezinde bul.',
})
</script>

<template>
  <div class="mx-auto max-w-[1000px] px-5 py-10 sm:px-8 sm:py-14">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep Yardım Merkezi</p><h1 class="mt-2 text-3xl font-black uppercase">Sıkça Sorulan Sorular</h1><p class="mt-3 text-sm text-neutral-600">Siparişin ve alışverişinle ilgili yanıtları bul.</p></header>
    <section v-for="group in faqGroups" :key="group.title" class="border-b border-neutral-200 py-7">
      <h2 class="mb-3 text-lg font-black uppercase">{{ group.title }}</h2>
      <FilterAccordion v-for="entry in group.entries" :key="entry.question" :title="entry.question"><p class="max-w-3xl text-sm leading-6 text-neutral-600">{{ entry.answer }}</p></FilterAccordion>
    </section>
    <p class="mt-7 text-sm text-neutral-600">Yanıtını bulamadın mı? <NuxtLink to="/iletisim" class="font-bold text-black underline underline-offset-4">Bize ulaş</NuxtLink>.</p>
  </div>
</template>