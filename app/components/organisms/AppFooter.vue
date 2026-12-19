<script setup lang="ts">
import { Smartphone } from 'lucide-vue-next'

interface FooterLink {
  label: string
  to: string
}

interface FooterGroup {
  title: string
  links: FooterLink[]
}

const groups: FooterGroup[] = [
  { title: 'Müşteri İlişkileri', links: [{ label: 'İletişim', to: '/iletisim' }, { label: 'Sipariş Takip', to: '/siparis-takip' }, { label: 'İade & Değişim', to: '/iade-kosullari' }, { label: 'Sıkça Sorulan Sorular', to: '/sss' }] },
  { title: 'Kurumsal', links: [{ label: 'Hakkımızda', to: '/hakkimizda' }, { label: 'Mağazalarımız', to: '/magazalar' }, { label: 'Kariyer', to: '/hakkimizda' }, { label: 'Gizlilik ve Güvenlik', to: '/gizlilik-politikasi' }] },
  { title: 'Grup Markaları', links: [{ label: 'SuperStep', to: '/' }, { label: 'SuperKids', to: '/superkids' }, { label: 'House of SuperStep', to: '/arama?q=giyim' }, { label: 'Heartbeat', to: '/arama?q=koşu' }] },
  { title: 'Kategoriler', links: [{ label: 'Kadın', to: '/kategori/kadin' }, { label: 'Erkek', to: '/kategori/erkek' }, { label: 'Çocuk', to: '/superkids' }, { label: 'Giyim', to: '/arama?q=giyim' }, { label: 'İndirim', to: '/kampanyalar' }] },
  { title: 'Koleksiyonlar', links: [{ label: 'adidas Originals', to: '/marka/adidas' }, { label: 'Puma Speedcat', to: '/marka/puma' }, { label: 'Nike P6000', to: '/marka/nike' }, { label: 'New Balance 9060', to: '/marka/new-balance' }, { label: 'Lacoste L003', to: '/marka/lacoste' }, { label: 'Chuck 70', to: '/arama?q=Chuck%2070' }] },
]
</script>

<template>
  <footer class="bg-black text-white">
    <div class="mx-auto grid max-w-[1440px] gap-x-7 gap-y-10 px-5 py-12 sm:px-8 sm:grid-cols-2 lg:grid-cols-5">
      <div v-for="group in groups" :key="group.title"><h2 class="mb-4 text-xs font-bold uppercase tracking-wider">{{ group.title }}</h2><ul class="space-y-3"><li v-for="link in group.links" :key="link.label"><RouterLink v-if="link.to.startsWith('/')" :to="link.to" class="text-sm text-neutral-400 transition-colors hover:text-white">{{ link.label }}</RouterLink><a v-else :href="link.to" class="text-sm text-neutral-400 transition-colors hover:text-white">{{ link.label }}</a></li></ul></div>
    </div>
    <div class="border-t border-white/15"><div class="mx-auto grid max-w-[1440px] gap-5 px-5 py-6 sm:grid-cols-3 sm:items-center sm:px-8">
      <a href="tel:4443736" class="text-sm font-bold">444 37 36</a>
      <div class="flex flex-wrap gap-2"><a href="https://www.apple.com/app-store/" class="inline-flex items-center gap-2 border border-white/30 px-3 py-2 text-xs"><Smartphone :size="15" /> App Store</a><a href="https://play.google.com/store" class="inline-flex items-center gap-2 border border-white/30 px-3 py-2 text-xs"><Smartphone :size="15" /> Google Play</a></div>
      <label class="flex items-center gap-3 text-xs text-neutral-400 sm:justify-end">Ülke Seçimi<select class="bg-black text-white" aria-label="Ülke Seçimi"><option>Türkiye</option></select></label>
    </div><div class="border-t border-white/10 px-5 py-4 text-center text-[10px] text-neutral-500 sm:px-8">© 2026 SuperStep. Tüm hakları saklıdır.</div></div>
  </footer>
</template>