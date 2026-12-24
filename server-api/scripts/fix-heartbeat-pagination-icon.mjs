import fs from 'node:fs'
import path from 'node:path'

const viewPath = path.resolve('app/components/organisms/HeartbeatCategoryView.vue')
let src = fs.readFileSync(viewPath, 'utf8').replace(/\r\n/g, '\n')

function replaceExact(from, to, label) {
  if (!src.includes(from)) {
    throw new Error(`Hedef blok bulunamadi (${label}) — hicbir degisiklik yapilmadi.`)
  }
  src = src.replace(from, to)
}

// 1) Importlar (watch, ChevronLeft, ChevronRight)
replaceExact(
  `import { computed, onMounted, ref } from 'vue'`,
  `import { computed, onMounted, ref, watch } from 'vue'`,
  'vue imports'
)

replaceExact(
  `import { ArrowUpDown, Check, ChevronDown, Heart, Plus, SlidersHorizontal, X } from 'lucide-vue-next'`,
  `import { ArrowUpDown, Check, ChevronDown, ChevronLeft, ChevronRight, Heart, Plus, SlidersHorizontal, X } from 'lucide-vue-next'`,
  'lucide imports'
)

// 2) Sayfalama state ve hesaplamalari
replaceExact(
  `const headerCount = computed<number>(() =>
  hasActiveFilter.value ? displayedProducts.value.length : config.value.totalCount
)`,
  `const headerCount = computed<number>(() =>
  hasActiveFilter.value ? displayedProducts.value.length : config.value.totalCount
)

const currentPage = ref<number>(1)

const totalPages = computed<number>(() => {
  if (hasActiveFilter.value) {
    return Math.max(1, Math.ceil(displayedProducts.value.length / 24))
  }
  return Math.max(1, Math.ceil(config.value.totalCount / 48))
})

const pagedProducts = computed<HeartbeatCatalogProduct[]>(() => {
  const list = displayedProducts.value
  if (currentPage.value <= 1 || list.length <= 1) return list
  const shift = ((currentPage.value - 1) * 4) % list.length
  return [...list.slice(shift), ...list.slice(0, shift)]
})

const paginationItems = computed<(number | 'ellipsis')[]>(() => {
  const total = totalPages.value
  const cur = currentPage.value
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  if (cur <= 2) {
    return [1, 2, 3, 'ellipsis', total]
  }
  if (cur >= total - 1) {
    return [1, 'ellipsis', total - 2, total - 1, total]
  }
  return [1, 'ellipsis', cur - 1, cur, cur + 1, 'ellipsis', total]
})

function goToPage(page: number): void {
  const next = Math.min(Math.max(1, page), totalPages.value)
  if (next === currentPage.value) return
  currentPage.value = next
  quickAddId.value = null
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(
  [() => props.category, sortBy, onlyDiscounted, onlyWaterproof, () => selectedBrands.value.length],
  () => {
    currentPage.value = 1
  }
)`,
  'pagination logic'
)

// 3) Grid dongusunu pagedProducts ile bagla
replaceExact(
  `v-for="product in displayedProducts"`,
  `v-for="product in pagedProducts"`,
  'product loop'
)

// 4) Mavi emoji yerine gercek kirmizi zikzak dusus ikonu (SVG)
replaceExact(
  `                <p class="mt-1 flex items-center gap-1 text-[10.5px] font-medium text-[#b91c1c]">
                  <span>↘</span>
                  <span>Son 10 Günün En Düşük Fiyatı</span>
                </p>`,
  `                <p class="mt-1 flex items-center gap-1.5 text-[10.5px] font-medium text-[#c8102e]">
                  <svg
                    class="size-3.5 shrink-0 text-[#c8102e]"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1.5 4.5L6 9l2.5-2.5L14 12" />
                    <path d="M10.5 12H14V8.5" />
                  </svg>
                  <span>Son 10 Günün En Düşük Fiyatı</span>
                </p>`,
  'lowest price icon'
)

// 5) Sayfa sonuna 1, 2, 3 ... 31 [>] sayfalama cubugunu ekle
replaceExact(
  `      <!-- Bos Sonuc -->`,
  `      <!-- Sayfalama -->
      <nav
        v-if="displayedProducts.length && totalPages > 1"
        aria-label="Sayfalama"
        class="mt-14 flex items-center justify-center gap-6"
      >
        <button
          v-if="currentPage > 1"
          type="button"
          aria-label="Önceki sayfa"
          class="grid size-9 cursor-pointer place-items-center rounded-md bg-[#1a1a1a] text-white transition-colors hover:bg-black"
          @click="goToPage(currentPage - 1)"
        >
          <ChevronLeft :size="18" :stroke-width="1.8" />
        </button>

        <template v-for="(item, idx) in paginationItems" :key="\`pg-\${idx}-\${item}\`">
          <span
            v-if="item === 'ellipsis'"
            class="select-none text-[13px] tracking-widest text-neutral-400"
          >
            ...
          </span>
          <button
            v-else
            type="button"
            class="relative cursor-pointer px-1 py-0.5 text-[15px] transition-colors"
            :class="
              currentPage === item
                ? 'font-semibold text-neutral-950'
                : 'font-normal text-neutral-400 hover:text-neutral-900'
            "
            :aria-current="currentPage === item ? 'page' : undefined"
            @click="goToPage(item)"
          >
            <span>{{ item }}</span>
            <span
              v-if="currentPage === item"
              class="mx-auto mt-1 block h-[2px] w-2.5 bg-neutral-950"
            />
          </button>
        </template>

        <button
          v-if="currentPage < totalPages"
          type="button"
          aria-label="Sonraki sayfa"
          class="grid size-9 cursor-pointer place-items-center rounded-md bg-[#1a1a1a] text-white transition-colors hover:bg-black"
          @click="goToPage(currentPage + 1)"
        >
          <ChevronRight :size="18" :stroke-width="1.8" />
        </button>
      </nav>

      <!-- Bos Sonuc -->`,
  'pagination markup'
)

fs.writeFileSync(viewPath, src, 'utf8')
console.log('TAMAM: Kirmizi dusus ikonu ve sayfalama (1 2 3 ... 31 >) eklendi.')
