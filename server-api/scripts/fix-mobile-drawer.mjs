import fs from 'node:fs'
import path from 'node:path'

const file = path.resolve('app/components/organisms/AppHeader.vue')
let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

const drawerRe = /<div v-if="menuOpen" class="fixed inset-0 z-50 bg-black\/(?:40|55) xl:hidden"[\s\S]*?<\/nav>\s*<\/div>/
if (!drawerRe.test(src)) {
  throw new Error('AppHeader.vue icinde mevcut mobil menu blogu bulunamadi.')
}

const newDrawer = `<div v-if="menuOpen" class="fixed inset-0 z-50 bg-black/55 xl:hidden" @click.self="menuOpen = false">
      <div class="relative flex h-full w-[min(82vw,375px)] flex-col bg-white shadow-2xl">
        <!-- Sag Dis Kenara Yapisik X Kapatma Sekmesi -->
        <button
          type="button"
          class="absolute left-full top-0 z-10 grid h-[54px] w-[50px] cursor-pointer place-items-center rounded-r-xl bg-white text-neutral-900 shadow-md transition-colors hover:bg-neutral-50"
          aria-label="Menüyü kapat"
          @click="menuOpen = false"
        >
          <X :size="18" :stroke-width="1.6" />
        </button>

        <!-- Ust Arama Kutusu + 2x2 Grup Markalari -->
        <div class="shrink-0 px-5 pt-6">
          <button
            type="button"
            class="flex h-[54px] w-full cursor-pointer items-center gap-3 rounded-[10px] border border-neutral-400 bg-white px-4 text-left transition-colors hover:border-neutral-700"
            @click="menuOpen = false; searchOpen = true"
          >
            <Search :size="21" :stroke-width="1.5" class="shrink-0 text-neutral-900" />
            <span class="truncate text-[13.5px] font-normal text-neutral-400">
              Kategori, Ürün, Marka veya Sayfa Ara
            </span>
          </button>

          <div class="mt-5 grid grid-cols-2 gap-3">
            <RouterLink
              to="/"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'superstep' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/brands/logo-superstep.svg" alt="SuperStep" class="h-[14px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/superkids"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'kids' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/superkids/logo-superkids.png" alt="SuperKids" class="h-[16px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/house-of-superstep"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'house' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/brands/logo-house-of-superstep.svg" alt="House of SuperStep" class="h-[13px] w-auto object-contain" />
            </RouterLink>
            <RouterLink
              to="/heartbeat"
              class="flex h-[40px] items-center justify-center rounded-full px-3 transition-colors"
              :class="channel === 'heartbeat' ? 'border border-neutral-950 bg-white' : 'border border-transparent bg-[#f7f7f7] hover:bg-neutral-100'"
              @click="menuOpen = false"
            >
              <img src="/images/heartbeat/logo-heartbeat.svg" alt="HeartBeat" class="h-[15px] w-auto object-contain" />
            </RouterLink>
          </div>
        </div>

        <!-- Cizgisiz Kategori Listesi -->
        <nav class="mt-4 flex-1 overflow-y-auto px-5 pb-4" aria-label="Mobil menü">
          <RouterLink
            v-for="link in links"
            :key="link.label"
            :to="link.to"
            class="flex items-center justify-between py-3.5 text-[15px] font-medium tracking-[0.015em] transition-colors"
            :class="link.sale ? 'text-[#c8102e]' : 'text-neutral-950 hover:text-black'"
            @click="menuOpen = false"
          >
            <span>{{ link.label.toLocaleUpperCase('tr-TR') }}</span>
            <svg
              v-if="link.label.toLocaleUpperCase('tr-TR') !== 'TREND MODELLER'"
              class="size-[15px] shrink-0 text-neutral-900"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </RouterLink>
        </nav>

        <!-- Alt Sabit SuperMembers + Siparislerim / Favorilerim -->
        <div class="mt-auto shrink-0 bg-white">
          <RouterLink
            :to="authStore.isAuthenticated ? '/hesabim' : '/giris'"
            class="flex h-[74px] items-center justify-center bg-[#fafafa] transition-opacity hover:opacity-80"
            aria-label="Super Members"
            @click="menuOpen = false"
          >
            <img
              src="/images/superkids/logo-supermember.svg"
              alt="super members"
              class="h-[36px] w-auto object-contain"
            />
          </RouterLink>

          <div class="relative grid h-[56px] grid-cols-2 items-center border-t border-neutral-200 bg-white">
            <span
              class="pointer-events-none absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-200"
              aria-hidden="true"
            />
            <RouterLink
              :to="authStore.isAuthenticated ? '/hesabim/siparislerim' : '/giris'"
              class="flex h-full items-center justify-center gap-2 text-[14px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
              @click="menuOpen = false"
            >
              <svg
                class="size-[19px] shrink-0 text-neutral-950"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              <span>Siparişlerim</span>
            </RouterLink>

            <RouterLink
              :to="authStore.isAuthenticated ? '/hesabim/favorilerim' : '/giris'"
              class="flex h-full items-center justify-center gap-2 text-[14px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50"
              @click="menuOpen = false"
            >
              <Heart :size="19" :stroke-width="1.6" class="shrink-0 text-neutral-950" />
              <span>Favorilerim</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>`

src = src.replace(drawerRe, newDrawer)
fs.writeFileSync(file, src, 'utf8')
console.log('TAMAM: AppHeader.vue mobil menu paneli gercek siteyle birebir guncellendi.')
