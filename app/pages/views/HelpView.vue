<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import FilterAccordion from '../../components/molecules/FilterAccordion.vue'
import BaseButton from '../../components/atoms/BaseButton.vue'
import { BadgePercent, Headphones, MapPin, RotateCcw, ShieldCheck } from 'lucide-vue-next'

type HelpPath = '/yardim' | '/iade-iptal' | '/kampanyalar' | '/hakkimizda' | '/supermember'
type HelpSectionName = 'faq' | 'returns' | 'campaigns' | 'about' | 'member'

interface HelpSection {
  title: string
  section: HelpSectionName
}

interface HelpFaq {
  title: string
  answer: string
}

const route = useRoute()
const sections: Record<HelpPath, HelpSection> = {
  '/yardim': { title: 'Yardım & Destek', section: 'faq' },
  '/iade-iptal': { title: 'İade & İptal', section: 'returns' },
  '/kampanyalar': { title: 'Kampanyalar', section: 'campaigns' },
  '/hakkimizda': { title: 'Hakkımızda', section: 'about' },
  '/supermember': { title: 'SuperMember', section: 'member' },
}
const current = computed<HelpSection>((): HelpSection => sections[route.path as HelpPath] || sections['/yardim'])
const faqs: HelpFaq[] = [
  { title: 'Siparişim ne zaman kargoya verilir?', answer: 'Siparişin 2-5 iş günü içerisinde kargoya verilir. Sipariş numaranla Sipariş Takip sayfasından durumunu kontrol edebilirsin.' },
  { title: 'Ürünümü nasıl iade edebilirim?', answer: 'Teslimat tarihinden itibaren 30 gün içinde kullanılmamış ve yeniden satılabilir durumdaki ürünün için hesabından veya müşteri hizmetlerinden iade talebi oluşturabilirsin.' },
  { title: 'Siparişimi nasıl iptal edebilirim?', answer: 'Sipariş henüz kargoya verilmediyse sipariş numaranla müşteri hizmetlerine ulaşarak iptal talebini ilet. Kargoya verilen siparişlerde teslimat sonrası iade adımlarını izleyebilirsin.' },
  { title: 'Mağazadan değişim yapabilir miyim?', answer: 'Online siparişini ürün ve fatura bilgileriyle, uygunluk kontrolü sonrasında mağazalarımızda değişim için değerlendirebilirsin. En yakın mağazayı Mağazalar sayfasında bulabilirsin.' },
  { title: 'Taksit ve ödeme seçenekleri nelerdir?', answer: 'Ödeme adımında kredi/banka kartı ve GarantiPay seçenekleri sunulur. Bonus kartlara özel vade farksız 4 taksit kampanyası dönemsel koşullara tabidir.' },
]
</script>

<template>
  <div class="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 sm:py-12"><header class="border-b border-neutral-200 pb-5"><p class="text-xs font-bold uppercase text-neutral-500">SuperStep / Bilgi Merkezi</p><h1 class="mt-2 text-3xl font-black uppercase">{{ current.title }}</h1><nav class="mt-5 flex flex-wrap gap-2" aria-label="Bilgi merkezi bölümleri"><RouterLink v-for="(section, path) in sections" :key="path" :to="path" class="border px-3 py-2 text-[10px] font-bold uppercase sm:text-xs" :class="route.path === path ? 'border-black bg-black text-white' : 'border-neutral-300'">{{ section.title }}</RouterLink></nav></header>
    <div class="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
      <main>
        <section v-if="['faq', 'returns'].includes(current.section)"><div class="mb-5"><p class="text-xs font-bold uppercase text-rose-600">{{ current.section === 'returns' ? 'İade ve İptal' : 'Sana yardımcı olalım' }}</p><h2 class="mt-2 text-xl font-black uppercase">Sıkça Sorulan Sorular</h2></div><div class="border-t border-neutral-200"><FilterAccordion v-for="faq in faqs" :key="faq.title" :title="faq.title" :initially-open="current.section === 'returns' && faq.title.includes('iade')"><p class="text-sm leading-6 text-neutral-600">{{ faq.answer }}</p></FilterAccordion></div><div class="mt-7 flex flex-wrap gap-3"><RouterLink to="/siparis-takip"><BaseButton>Sipariş Takip</BaseButton></RouterLink><RouterLink to="/magazalar"><BaseButton variant="secondary"><MapPin :size="16" class="mr-2" />Mağazalar</BaseButton></RouterLink></div></section>
        <section v-else-if="current.section === 'campaigns'"><p class="text-xs font-bold uppercase text-rose-600">Güncel fırsatlar</p><h2 class="mt-2 text-xl font-black uppercase">Kampanyalar</h2><div class="mt-5 grid gap-4 md:grid-cols-3"><article class="border border-neutral-200 p-5"><BadgePercent :size="22" /><p class="mt-4 text-xs font-bold uppercase text-neutral-500">Uygulamaya özel</p><h3 class="mt-1 text-lg font-black uppercase">APP15</h3><p class="mt-2 text-sm text-neutral-600">Seçili ürünlerde %15 indirim.</p><RouterLink to="/indirim" class="mt-5 inline-block text-xs font-bold underline">Ürünleri incele</RouterLink></article><article class="border border-neutral-200 p-5"><ShieldCheck :size="22" /><p class="mt-4 text-xs font-bold uppercase text-neutral-500">Bonus kartlara özel</p><h3 class="mt-1 text-lg font-black uppercase">4 Taksit</h3><p class="mt-2 text-sm text-neutral-600">Vade farksız 4 taksit seçeneği.</p></article><article class="border border-neutral-200 p-5"><BadgePercent :size="22" /><p class="mt-4 text-xs font-bold uppercase text-neutral-500">GarantiPay</p><h3 class="mt-1 text-lg font-black uppercase">1.000 TL Bonus</h3><p class="mt-2 text-sm text-neutral-600">8.000 TL ve üzeri alışverişe kampanya bonusu.</p></article></div></section>
        <section v-else-if="current.section === 'about'"><p class="text-xs font-bold uppercase text-rose-600">Şehir kültürü ve hareket</p><h2 class="mt-2 text-xl font-black uppercase">SuperStep Hakkında</h2><p class="mt-5 max-w-2xl text-sm leading-7 text-neutral-600">SuperStep; sneaker, spor giyim ve sokak kültürünü bir araya getiren çok markalı bir yaşam ve stil platformudur. Dünyanın önde gelen spor ve lifestyle markalarını, farklı şehir topluluklarının enerjisiyle buluşturur.</p><p class="mt-3 max-w-2xl text-sm leading-7 text-neutral-600">SuperStep, SuperKids, House of SuperStep ve Heartbeat dünyalarıyla her yaştan ve her ritimden stile alan açar.</p><RouterLink to="/magazalar" class="mt-6 inline-flex"><BaseButton variant="secondary"><MapPin :size="16" class="mr-2" />Mağazalarımız</BaseButton></RouterLink></section>
        <section v-else><p class="text-xs font-bold uppercase text-rose-600">SuperMember</p><h2 class="mt-2 text-xl font-black uppercase">Stiline özel üyelik</h2><ul class="mt-5 space-y-4 text-sm text-neutral-700"><li>Üyelere özel kampanyalar ve indirimler.</li><li>Yeni koleksiyonlara erken erişim.</li><li>Siparişlerini ve teslimatlarını hesabından takip et.</li></ul><RouterLink to="/uye-ol" class="mt-7 inline-flex"><BaseButton>SuperMember Ol</BaseButton></RouterLink></section>
      </main>
      <aside class="h-fit border border-neutral-200 p-5"><Headphones :size="23" /><p class="mt-3 text-xs font-bold uppercase text-neutral-500">Müşteri Hizmetleri</p><a href="tel:4443736" class="mt-1 block text-2xl font-black">444 37 36</a><p class="mt-2 text-xs leading-5 text-neutral-600">Hafta içi 09:00-18:00<br />Cumartesi 09:00-15:00</p><RouterLink to="/magazalar" class="mt-5 block border-t border-neutral-200 pt-4 text-xs font-bold underline">Mağazalarımız</RouterLink><RouterLink to="/siparis-takip" class="mt-3 block text-xs font-bold underline">Sipariş Takip</RouterLink><div class="mt-5 flex items-center gap-2 border-t border-neutral-200 pt-4 text-[10px] text-neutral-500"><RotateCcw :size="14" />30 gün kolay iade</div></aside>
    </div>
  </div>
</template>