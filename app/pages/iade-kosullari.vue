<script setup lang="ts">
import { applyPageSeo } from '../composables/useSeo'

applyPageSeo({
  title: 'İade ve Değişim Koşulları | SuperStep',
  description: 'SuperStep siparişlerinde iade ve değişim koşulları ile adım adım başvuru süreci.',
  ogTitle: 'İade ve Değişim Koşulları | SuperStep',
  ogDescription: 'İade ve değişim adımlarını ve koşullarını incele.',
})

const steps = [
  { title: 'Talep oluştur', text: 'Hesabındaki siparişlerim bölümünden ilgili siparişi seçerek iade talebini başlat. Üye değilsen sipariş numaranla müşteri hizmetlerine ulaş.' },
  { title: 'Ürünü hazırla', text: 'Ürünü kullanılmamış, temiz, etiketi ve varsa orijinal kutusu korunmuş şekilde tüm aksesuarlarıyla paketle.' },
  { title: 'Gönder veya mağazaya teslim et', text: 'Talep sırasında belirtilen gönderim yönergelerini izle. Mağazadan işlem yapılacaksa ürün ve sipariş belgeni yanında bulundur.' },
  { title: 'İnceleme ve sonuç', text: 'Ürün koşulları kontrol edilir. Uygun bulunan iadelerin bedel iadesi, ödeme sağlayıcısının işlem sürelerine göre tamamlanır.' },
]
</script>

<template>
  <div class="mx-auto max-w-[1000px] px-5 py-10 sm:px-8 sm:py-14">
    <header class="border-b border-neutral-200 pb-6"><p class="text-xs font-bold uppercase text-neutral-500">Müşteri Desteği</p><h1 class="mt-2 text-3xl font-black uppercase">İade ve Değişim Koşulları</h1><p class="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">İşlemini kolayca tamamlamak için aşağıdaki adımları izle.</p></header>
    <ol class="mt-7">
      <li v-for="(step, index) in steps" :key="step.title" class="grid gap-3 border-b border-neutral-200 py-6 sm:grid-cols-[64px_1fr] sm:gap-6"><span class="text-3xl font-black text-neutral-300">0{{ index + 1 }}</span><div><h2 class="text-lg font-black uppercase">{{ step.title }}</h2><p class="mt-2 max-w-3xl text-sm leading-7 text-neutral-600">{{ step.text }}</p></div></li>
    </ol>
    <section class="mt-8 border-l-2 border-black pl-5"><h2 class="text-sm font-black uppercase">Temel koşullar</h2><ul class="mt-3 list-disc space-y-2 pl-4 text-sm leading-6 text-neutral-600"><li>Ürün kullanılmamış ve yeniden satılabilir durumda olmalıdır.</li><li>Kişiye özel veya mevzuat gereği iade kapsamı dışında kalan ürünlerde özel koşullar uygulanabilir.</li><li>Kesin süre ve gönderim bilgileri siparişe ait iade talebinde gösterilir.</li></ul></section>
    <NuxtLink to="/hesabim/siparislerim" class="mt-7 inline-block text-xs font-bold uppercase underline underline-offset-4">Siparişlerime Git</NuxtLink>
  </div>
</template>