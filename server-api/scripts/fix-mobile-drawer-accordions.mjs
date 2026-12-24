import fs from 'node:fs'
import path from 'node:path'

const file = path.resolve('app/components/organisms/AppHeader.vue')
let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')

// 1) Mobil menu akordeon durum ve yardimci fonksiyonlarini script sonuna ekle
if (!src.includes('mobileOpenSections')) {
  const scriptCloseIdx = src.indexOf('</script>')
  if (scriptCloseIdx === -1) {
    throw new Error('AppHeader.vue icinde </script> etiketi bulunamadi.')
  }

  const mobileAccordionScript = `
const mobileOpenSections = ref<Record<string, boolean>>({})
const mobileOpenSubSections = ref<Record<string, boolean>>({})

function getMobileMegaData(label: string): MegaMenuData | null {
  const upper = label.toLocaleUpperCase('tr-TR')
  if (upper === 'TREND MODELLER') return null
  const source = channel.value === 'kids' ? kidsMegaMenus : megaMenus
  if (source[label]) return source[label]
  if (source[upper]) return source[upper]
  const foundKey = Object.keys(source).find(
    (k) => k.toLocaleUpperCase('tr-TR') === upper
  )
  return foundKey ? (source[foundKey] ?? null) : null
}

function isMobileBrandMenu(label: string): boolean {
  const data = getMobileMegaData(label)
  return data?.layout === 'superstep-brands' || data?.layout === 'brands'
}

function getMobileColumns(label: string): MegaColumn[] {
  return getMobileMegaData(label)?.columns || []
}

function getMobileBrandItems(label: string): MegaLink[] {
  const data = getMobileMegaData(label)
  if (!data) return []
  const list =
    data.layout === 'superstep-brands'
      ? superstepBrandColumns.flatMap((col) => col.items)
      : data.layout === 'brands'
        ? kidsBrandColumns.flat()
        : []
  const hasAll = list.some((item) => item.label.toLocaleLowerCase('tr-TR') === 'tüm markalar')
  return hasAll ? list : [...list, { label: 'Tüm Markalar', to: '/markalar' }]
}

function toggleMobileSection(label: string): void {
  mobileOpenSections.value[label] = !mobileOpenSections.value[label]
}

function toggleMobileSubSection(key: string): void {
  mobileOpenSubSections.value[key] = !mobileOpenSubSections.value[key]
}

watch(menuOpen, (isOpen) => {
  if (!isOpen) {
    mobileOpenSections.value = {}
    mobileOpenSubSections.value = {}
  }
})
`
  src = src.slice(0, scriptCloseIdx) + mobileAccordionScript + src.slice(scriptCloseIdx)
}

// 2) Yalnizca mobil menu icindeki kategori listesini (+ acilir alt baslikli) guncelle
const navRe = /<!-- Cizgisiz Kategori Listesi[\s\S]*?<nav class="mt-4 flex-1 overflow-y-auto px-5 pb-4" aria-label="Mobil menü">[\s\S]*?<\/nav>/
if (!navRe.test(src)) {
  throw new Error('AppHeader.vue icinde mobil kategori listesi (<nav>) bulunamadi.')
}

const newNav = `<!-- Cizgisiz Kategori Listesi (+ Acilir Alt Basliklar) -->
        <nav class="mt-4 flex-1 overflow-y-auto px-5 pb-4" aria-label="Mobil menü">
          <div v-for="link in links" :key="link.label">
            <div class="flex items-center justify-between">
              <RouterLink
                :to="link.to"
                class="flex-1 py-3.5 text-[15px] font-normal tracking-[0.01em] transition-colors"
                :class="link.sale ? 'text-[#c8102e]' : 'text-neutral-950 hover:text-black'"
                @click="menuOpen = false"
              >
                {{ link.label.toLocaleUpperCase('tr-TR') }}
              </RouterLink>

              <button
                v-if="getMobileMegaData(link.label)"
                type="button"
                class="grid size-9 shrink-0 cursor-pointer place-items-center text-neutral-900 transition-opacity hover:opacity-60"
                :aria-label="link.label + ' alt başlıklarını aç'"
                :aria-expanded="Boolean(mobileOpenSections[link.label])"
                @click="toggleMobileSection(link.label)"
              >
                <svg
                  class="size-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>

            <!-- 1. Seviye Alt Basliklar -->
            <div
              v-if="mobileOpenSections[link.label] && getMobileMegaData(link.label)"
              class="pb-2 pl-4"
            >
              <!-- MARKALAR listesi -->
              <template v-if="isMobileBrandMenu(link.label)">
                <RouterLink
                  v-for="brandItem in getMobileBrandItems(link.label)"
                  :key="brandItem.label"
                  :to="brandItem.to"
                  class="block py-3 text-[15px] font-normal text-neutral-950 transition-colors hover:text-black"
                  @click="menuOpen = false"
                >
                  {{ brandItem.label }}
                </RouterLink>
              </template>

              <!-- KADIN / ERKEK / COCUK / GIYIM / INDIRIM alt basliklari -->
              <template v-else>
                <div
                  v-for="col in getMobileColumns(link.label)"
                  :key="col.title"
                >
                  <button
                    type="button"
                    class="flex w-full cursor-pointer items-center justify-between py-3 pr-3 text-left text-[15px] font-normal text-neutral-950 transition-colors hover:text-black"
                    :aria-expanded="Boolean(mobileOpenSubSections[link.label + ':' + col.title])"
                    @click="toggleMobileSubSection(link.label + ':' + col.title)"
                  >
                    <span>{{ col.title }}</span>
                    <svg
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
                  </button>

                  <!-- 2. Seviye Alt Linkler -->
                  <div
                    v-if="mobileOpenSubSections[link.label + ':' + col.title]"
                    class="pb-2 pl-4"
                  >
                    <RouterLink
                      v-for="subLink in col.links"
                      :key="subLink.label"
                      :to="subLink.to"
                      class="block py-2 text-[13.5px] font-normal text-neutral-700 transition-colors hover:text-black"
                      :class="subLink.underline ? 'font-medium text-neutral-950 underline underline-offset-4' : ''"
                      @click="menuOpen = false"
                    >
                      {{ subLink.label }}
                    </RouterLink>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </nav>`

src = src.replace(navRe, newNav)
fs.writeFileSync(file, src, 'utf8')
console.log('TAMAM: Mobil menudeki + alt baslik akordeonlari eklendi.')
