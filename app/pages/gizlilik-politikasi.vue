<script setup lang="ts">
import { applyPageSeo } from '../composables/useSeo'

applyPageSeo({
  title: 'Gizlilik Politikası ve KVKK | SuperStep',
  description: 'SuperStep kişisel verilerin korunması, işlenmesi ve gizlilik uygulamaları hakkında bilgilendirme.',
  ogTitle: 'Gizlilik Politikası ve KVKK | SuperStep',
  ogDescription: 'Kişisel verilerinin korunmasına ilişkin bilgilendirme metni.',
})

const sections = [
  { title: 'Veri Sorumlusu', text: 'Kişisel verilerin, ilgili mevzuat kapsamında veri sorumlusu sıfatıyla faaliyet gösteren şirket tarafından işlenir. Veri sorumlusuna ilişkin güncel iletişim bilgileri resmi şirket kanallarında yayımlanır.' },
  { title: 'İşlenen Veriler ve Amaçlar', text: 'Kimlik, iletişim, müşteri işlem ve işlem güvenliği verileri; sipariş süreçlerinin yürütülmesi, müşteri desteğinin sağlanması, üyelik işlemleri ve mevzuattan doğan yükümlülüklerin yerine getirilmesi amaçlarıyla işlenebilir.' },
  { title: 'Hukuki Sebep ve Aktarım', text: 'Veriler, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nda belirtilen hukuki sebeplere dayanılarak ve amaçla sınırlı biçimde işlenir. Gerekli durumlarda hizmet sağlayıcılarla ve yetkili kamu kurumlarıyla mevzuata uygun şekilde paylaşılabilir.' },
  { title: 'Saklama ve Güvenlik', text: 'Kişisel veriler, işleme amacı için gerekli süre boyunca ve ilgili mevzuatta öngörülen saklama süreleriyle sınırlı olarak tutulur. Yetkisiz erişim ve hukuka aykırı işleme risklerine karşı uygun teknik ve idari tedbirler uygulanır.' },
  { title: 'Haklarınız', text: 'KVKK’nın 11. maddesi kapsamındaki haklarına ilişkin taleplerini, kimliğini doğrulayacak bilgilerle birlikte resmi iletişim kanalları üzerinden iletebilirsin. Başvurular mevzuattaki usul ve süreler doğrultusunda yanıtlanır.' },
]
</script>

<template>
  <article class="mx-auto max-w-[980px] px-5 py-10 sm:px-8 sm:py-14">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">Yasal Bilgilendirme</p><h1 class="mt-2 text-3xl font-black uppercase">Gizlilik Politikası ve KVKK</h1><p class="mt-3 text-xs text-neutral-500">Son güncelleme: 19 Aralık 2026</p></header>
    <p class="py-6 text-sm leading-7 text-neutral-600">Bu metin, SuperStep dijital kanallarını kullanırken kişisel verilerinin hangi çerçevede işlendiği hakkında genel bilgilendirme sağlar.</p>
    <section v-for="(section, index) in sections" :key="section.title" class="border-t border-neutral-200 py-6"><p class="text-xs font-bold text-neutral-400">0{{ index + 1 }}</p><h2 class="mt-2 text-lg font-black uppercase">{{ section.title }}</h2><p class="mt-3 text-sm leading-7 text-neutral-600">{{ section.text }}</p></section>
    <p class="border-t border-neutral-200 pt-6 text-xs leading-5 text-neutral-500">Bu sayfa genel bilgilendirme amacı taşır. Kişisel veri başvuruları için <NuxtLink to="/iletisim" class="font-bold underline">iletişim sayfasını</NuxtLink> kullanabilirsin.</p>
  </article>
</template>