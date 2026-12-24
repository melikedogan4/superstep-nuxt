<script setup lang="ts">
import { ref } from 'vue'

interface FooterLink {
  label: string
  to: string
}

interface FooterGroup {
  title: string
  links: FooterLink[]
}

const selectedCountry = ref<string>('TR')
const openGroups = ref<Record<string, boolean>>({})

function toggleGroup(title: string): void {
  openGroups.value[title] = !openGroups.value[title]
}

const groups: FooterGroup[] = [
  {
    title: 'Müşteri İlişkileri',
    links: [
      { label: 'Yardım ve Destek', to: '/sss' },
      { label: 'İade&İptal', to: '/iade-kosullari' },
      { label: 'Kampanyalar', to: '/kampanyalar' },
      { label: 'SuperMember', to: '/hesabim' },
    ],
  },
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'Mağazalar', to: '/magazalar' },
      { label: 'Bilgi Toplumu Hizmetleri', to: '/hakkimizda' },
      { label: 'Çerez Ayarları', to: '/gizlilik-politikasi' },
      { label: 'Çerez Politikası', to: '/gizlilik-politikasi' },
      { label: 'Genel Aydınlatma Metni', to: '/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
      { label: 'Site Haritası', to: '/arama' },
      { label: 'İşlem Rehberi', to: '/sss' },
    ],
  },
  {
    title: 'Grup Markaları',
    links: [
      { label: 'HeartBeat', to: '/kategori/sneaker' },
      { label: 'SuperKids', to: '/superkids' },
      { label: 'House of SuperStep', to: '/kategori/giyim' },
      { label: 'Intersport', to: '/arama?q=koşu' },
      { label: 'Converse', to: '/marka/converse' },
      { label: 'FashFed', to: '/kampanyalar' },
      { label: 'Lacoste', to: '/marka/lacoste' },
      { label: 'Gant', to: '/kategori/giyim' },
      { label: 'Nautica', to: '/kategori/giyim' },
      { label: 'Occassion', to: '/kampanyalar' },
      { label: 'UNITED4', to: '/kategori/giyim' },
    ],
  },
  {
    title: 'Kategoriler',
    links: [
      { label: 'Kadın', to: '/kategori/kadin' },
      { label: 'Erkek', to: '/kategori/erkek' },
      { label: 'Markalar', to: '/marka/nike' },
      { label: 'Giyim', to: '/kategori/giyim' },
      { label: 'Kadın Ayakkabı', to: '/kategori/sneaker?gender=Kadın' },
      { label: 'Kadın Giyim', to: '/kategori/giyim?gender=Kadın' },
      { label: 'Erkek Ayakkabı', to: '/kategori/sneaker?gender=Erkek' },
      { label: 'Erkek Giyim', to: '/kategori/giyim?gender=Erkek' },
    ],
  },
  {
    title: 'Koleksiyonlar',
    links: [
      { label: 'adidas Originals', to: '/marka/adidas' },
      { label: 'Puma Speedcat', to: '/marka/puma' },
      { label: 'Nike P6000', to: '/marka/nike' },
      { label: 'New Balance 9060', to: '/marka/new-balance' },
      { label: 'Lacoste L003', to: '/marka/lacoste' },
      { label: "Skechers D'Lites", to: '/arama?q=Skechers' },
      { label: 'Chuck 70', to: '/arama?q=Chuck%2070' },
      { label: 'Converse Chuck Taylor', to: '/marka/converse' },
    ],
  },
]
</script>

<template>
  <footer class="bg-[#191919] text-white">
    <div class="mx-auto max-w-[1440px] px-5 pt-12 pb-10 sm:px-8">
      <!-- Ust 5 Sutun (mobil/tablette akordeon, masaustunde 5 sutun) -->
      <div class="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-10 lg:divide-y-0">
        <div v-for="group in groups" :key="group.title">
          <button
            type="button"
            class="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[15px] font-medium text-white lg:hidden"
            :aria-expanded="Boolean(openGroups[group.title])"
            @click="toggleGroup(group.title)"
          >
            <span>{{ group.title }}</span>
            <span class="text-xl font-light leading-none text-white/90">{{ openGroups[group.title] ? '−' : '+' }}</span>
          </button>

          <h2 class="mb-5 hidden text-[15px] font-bold text-white lg:block">{{ group.title }}</h2>

          <div :class="openGroups[group.title] ? 'block pb-5' : 'hidden lg:block'">
          <ul class="space-y-2.5">
            <li v-for="link in group.links" :key="link.label">
              <RouterLink
                :to="link.to"
                class="text-[13px] text-neutral-300 transition-colors hover:text-white"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>

          <!-- Musteri Iliskileri altinda Siparis Takip butonu -->
          <div v-if="group.title === 'Müşteri İlişkileri'" class="mt-5">
            <RouterLink
              to="/siparis-takip"
              class="inline-flex items-center justify-center rounded-full border border-white/75 px-5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#191919]"
            >
              Sipariş Takip
            </RouterLink>
          </div>

          <!-- Kurumsal altinda ETBIS QR rozeti -->
          <div v-if="group.title === 'Kurumsal'" class="mt-5">
            <div class="inline-flex flex-col items-center rounded bg-white p-1.5">
              <svg class="size-[74px]" viewBox="0 0 29 29" fill="none" aria-label="ETBİS QR Kodu">
                <rect width="29" height="29" fill="#ffffff" />
                <path
                  fill="#111111"
                  d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3zm18-2h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3zM1 21h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3zm7-22h2v2h-2V1zm4 0h3v2h-3V1zm-3 3h2v3h-2V4zm4 1h2v2h-2V5zm3-1h1v3h-1V4zM9 9h3v2H9V9zm5 0h2v2h-2V9zm4 0h2v3h-2V9zM1 10h3v2H1v-2zm5 0h2v3H6v-3zm-5 4h2v2H1v-2zm4 1h3v2H5v-2zm-3 3h4v2H2v-2zm19-8h2v2h-2v-2zm4 0h3v3h-3v-3zm-3 4h2v3h-2v-3zm4 1h2v2h-2v-2zm-3 4h3v2h-3v-2zm4 2h2v3h-2v-3zm-6 0h3v2h-3v-2zm-4 1h2v3h-2v-3zm-4-1h2v2h-2v-2zm-3 3h4v2h-4v-2zm6 2h3v2h-3v-2zm5 0h2v2h-2v-2zm4 0h3v2h-3v-2zm-12-5h2v2h-2v-2z"
                />
                <rect x="11" y="11" width="7" height="7" rx="1" fill="#ffffff" />
                <path d="M12.5 13h4v1.2h-2.6v.8h2.2v1.1h-2.2v.9h2.6v1.2h-4V13Z" fill="#d71920" />
              </svg>
              <span class="mt-0.5 text-[7.5px] font-bold tracking-tight text-[#b91c1c]">
                ETBİS'e Kayıtlıdır.
              </span>
            </div>
          </div>
          </div>
        </div>
      </div>

      <!-- Alt Ayirici ve Iletisim / Uygulama / Sosyal Medya Seridi -->
      <div class="mt-10 border-t border-white/15 pt-8">
        <div class="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <!-- Ulke Secimi -->
          <div>
            <p class="mb-2.5 text-[13px] font-bold text-white">Ülke Seçimi:</p>
            <div class="relative inline-flex items-center">
              <span class="pointer-events-none absolute left-3 text-[10px] font-bold text-neutral-300">
                {{ selectedCountry }}
              </span>
              <select
                v-model="selectedCountry"
                aria-label="Ülke Seçimi"
                class="h-9 cursor-pointer appearance-none rounded-md border border-white/40 bg-[#191919] pl-8 pr-8 text-xs font-medium text-white focus:border-white focus:outline-none"
              >
                <option value="TR">Türkiye</option>
              </select>
              <svg
                class="pointer-events-none absolute right-2.5 size-3.5 text-neutral-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          <!-- Telefon -->
          <a
            href="tel:4443736"
            class="inline-flex items-center gap-2 text-sm font-bold text-white transition-opacity hover:opacity-80"
          >
            <svg class="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
            <span>444 37 36</span>
          </a>

          <!-- Uygulamadan Takip Edin -->
          <div>
            <p class="mb-2.5 text-[13px] font-bold text-white">Uygulamadan Takip Edin</p>
            <div class="flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-md border border-white/35 bg-black px-3 py-1.5 text-white transition-colors hover:border-white"
              >
                <svg class="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83ZM15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z" />
                </svg>
                <span class="leading-tight">
                  <span class="block text-[10px] font-semibold">App Store'dan</span>
                  <span class="block text-[8px] text-neutral-300">İndirin</span>
                </span>
              </a>

              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-md border border-white/35 bg-black px-3 py-1.5 text-white transition-colors hover:border-white"
              >
                <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#00d2ff" d="M3 2.5v19l10.2-9.5L3 2.5Z" />
                  <path fill="#00f076" d="M3 2.5 16.5 9.8l-3.3 2.2L3 2.5Z" />
                  <path fill="#ff3a44" d="m3 21.5 10.2-9.5 3.3 2.2L3 21.5Z" />
                  <path fill="#ffc900" d="M16.5 9.8 21 12l-4.5 2.2-3.3-2.2 3.3-2.2Z" />
                </svg>
                <span class="leading-tight">
                  <span class="block text-[10px] font-semibold">Google Play</span>
                  <span class="block text-[8px] text-neutral-300">'DEN ALIN</span>
                </span>
              </a>
            </div>
          </div>

          <!-- Bizi Takip Edin -->
          <div>
            <p class="mb-2.5 text-[13px] font-bold text-white">Bizi Takip Edin</p>
            <div class="flex items-center gap-4 text-white">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                class="transition-opacity hover:opacity-75"
              >
                <svg class="size-4 fill-current" viewBox="0 0 24 24">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                class="transition-opacity hover:opacity-75"
              >
                <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                class="transition-opacity hover:opacity-75"
              >
                <svg class="size-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
