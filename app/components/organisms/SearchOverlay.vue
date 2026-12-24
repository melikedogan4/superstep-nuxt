<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X } from 'lucide-vue-next'
import type { Product } from '~/types'

type HeaderChannel = 'superstep' | 'kids' | 'house' | 'heartbeat'

interface PopularSearchItem {
  label: string
  type: 'Marka' | 'Koleksiyon' | 'Kategori'
  to: string
}

const props = defineProps<{
  open: boolean
  channel: HeaderChannel
  products: Product[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const router = useRouter()
const query = ref<string>('')
const inputRef = ref<HTMLInputElement | null>(null)

const popularSearches: PopularSearchItem[] = [
  { label: 'adidas', type: 'Marka', to: '/marka/adidas' },
  { label: 'New Balance 9060', type: 'Marka', to: '/arama?q=New%20Balance%209060' },
  { label: 'Puma Speedcat', type: 'Koleksiyon', to: '/arama?q=Puma%20Speedcat' },
  { label: 'Kadın T-shirt & Polo', type: 'Kategori', to: '/kategori/giyim' },
  { label: 'Erkek T-shirt & Polo', type: 'Kategori', to: '/kategori/giyim' },
  { label: 'Anta', type: 'Marka', to: '/arama?q=Anta' },
]

const logoTo = computed<string>(() => {
  if (props.channel === 'kids') return '/superkids'
  if (props.channel === 'house') return '/house-of-superstep'
  if (props.channel === 'heartbeat') return '/heartbeat'
  return '/'
})

const matchedProducts = computed<Product[]>(() => {
  const q = query.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return []
  return props.products
    .filter((p) => {
      const name = String(p.name ?? '').toLocaleLowerCase('tr-TR')
      const brand = String(p.brand ?? '').toLocaleLowerCase('tr-TR')
      return name.includes(q) || brand.includes(q)
    })
    .slice(0, 6)
})

function productThumb(p: Product): string {
  const raw = p as unknown as {
    image?: string | { url?: string }
    images?: (string | { url?: string })[]
  }
  if (typeof raw.image === 'string' && raw.image) return raw.image
  if (raw.image && typeof raw.image === 'object' && raw.image.url) return raw.image.url
  const first = raw.images?.[0]
  if (typeof first === 'string') return first
  if (first && typeof first === 'object' && first.url) return first.url
  return ''
}

function formatPrice(value: unknown): string {
  const num = Number(value ?? 0)
  return Number.isFinite(num) && num > 0 ? num.toLocaleString('tr-TR') + ' TL' : ''
}

function close(): void {
  emit('close')
}

async function submitSearch(): Promise<void> {
  const q = query.value.trim()
  if (!q) return
  close()
  await router.push({ path: '/arama', query: { q } })
}

async function navigateTo(to: string): Promise<void> {
  close()
  await router.push(to)
}

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) close()
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      await nextTick()
      inputRef.value?.focus()
    } else {
      query.value = ''
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search-overlay">
      <div
        v-if="open"
        class="fixed inset-0 z-[70] bg-black/45"
        role="dialog"
        aria-modal="true"
        aria-label="Arama"
        @click.self="close"
      >
        <div class="w-full bg-white pb-20 pt-7 shadow-2xl">
          <div class="mx-auto max-w-[1440px] px-5 sm:px-10">
            <div class="flex items-center justify-between gap-6">
              <RouterLink :to="logoTo" class="shrink-0" @click="close">
                <img
                  v-if="channel === 'kids'"
                  src="/images/superkids/logo-superkids.png"
                  alt="Super KIDS"
                  class="h-8 w-auto object-contain"
                />
                <img
                  v-else-if="channel === 'house'"
                  src="/images/brands/logo-house-of-superstep.svg"
                  alt="House of SuperStep"
                  class="h-[20px] w-auto object-contain"
                />
                <img
                  v-else-if="channel === 'heartbeat'"
                  src="/images/heartbeat/logo-heartbeat.svg"
                  alt="HeartBeat"
                  class="h-[22px] w-auto object-contain"
                />
                <img
                  v-else
                  src="/images/brands/logo-superstep-main.svg"
                  alt="SuperStep"
                  class="h-[24px] w-auto object-contain"
                />
              </RouterLink>

              <form
                class="relative mx-auto w-full max-w-[760px]"
                @submit.prevent="submitSearch"
              >
                <label
                  for="global-search-overlay-input"
                  class="pointer-events-none absolute -top-2 left-3 bg-white px-1 text-[11px] font-normal leading-none text-neutral-600"
                >
                  Kategori, Ürün, Marka veya Sayfa Ara
                </label>
                <div
                  class="flex h-[48px] w-full items-center gap-3 rounded-lg border border-neutral-800 bg-white px-3.5 transition-colors focus-within:border-black"
                >
                  <Search :size="18" :stroke-width="1.6" class="shrink-0 text-neutral-800" />
                  <input
                    id="global-search-overlay-input"
                    ref="inputRef"
                    v-model="query"
                    type="text"
                    autocomplete="off"
                    class="w-full bg-transparent text-[13.5px] text-neutral-950 outline-none"
                  />
                  <button
                    v-if="query"
                    type="button"
                    aria-label="Aramayı temizle"
                    class="grid size-6 shrink-0 cursor-pointer place-items-center text-neutral-500 hover:text-black"
                    @click="query = ''; inputRef?.focus()"
                  >
                    <X :size="15" />
                  </button>
                </div>
              </form>

              <button
                type="button"
                class="shrink-0 cursor-pointer text-[13px] font-medium text-neutral-900 underline underline-offset-4 transition-colors hover:text-black"
                @click="close"
              >
                Kapat
              </button>
            </div>

            <div class="mx-auto mt-10 w-full max-w-[760px]">
              <template v-if="!query.trim()">
                <h3 class="text-[17px] font-bold tracking-tight text-neutral-950">
                  Popüler Aramalar
                </h3>
                <ul class="mt-5 max-w-[330px] space-y-4">
                  <li v-for="item in popularSearches" :key="item.label">
                    <button
                      type="button"
                      class="flex w-full cursor-pointer items-center justify-between text-left text-[13.5px] text-neutral-900 transition-colors hover:text-black"
                      @click="navigateTo(item.to)"
                    >
                      <span>{{ item.label }}</span>
                      <span class="text-[12px] text-neutral-400">{{ item.type }}</span>
                    </button>
                  </li>
                </ul>
              </template>

              <template v-else>
                <div class="flex items-center justify-between">
                  <h3 class="text-[16px] font-bold text-neutral-950">
                    Arama Sonuçları
                  </h3>
                  <button
                    type="button"
                    class="cursor-pointer text-[12.5px] font-medium text-neutral-800 underline underline-offset-4 hover:text-black"
                    @click="submitSearch"
                  >
                    Tüm sonuçları gör
                  </button>
                </div>

                <div
                  v-if="matchedProducts.length"
                  class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
                >
                  <button
                    v-for="item in matchedProducts"
                    :key="item.id"
                    type="button"
                    class="flex cursor-pointer items-center gap-3 rounded-lg border border-neutral-100 p-2 text-left transition-colors hover:border-neutral-300"
                    @click="navigateTo(`/urun/${item.slug}`)"
                  >
                    <img
                      v-if="productThumb(item)"
                      :src="productThumb(item)"
                      :alt="item.name"
                      class="size-14 shrink-0 rounded bg-[#f6f6f6] object-contain p-1"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-[12px] font-bold text-neutral-950">{{ item.brand }}</p>
                      <p class="line-clamp-2 text-[11.5px] text-neutral-700">{{ item.name }}</p>
                      <p v-if="formatPrice(item.price)" class="mt-0.5 text-[12px] font-semibold text-neutral-950">
                        {{ formatPrice(item.price) }}
                      </p>
                    </div>
                  </button>
                </div>

                <p v-else class="mt-5 text-[13px] text-neutral-500">
                  "{{ query }}" için eşleşen ürün bulunamadı. Enter'a basarak tüm katalogda arayabilirsin.
                </p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-overlay-enter-active,
.search-overlay-leave-active {
  transition: opacity 160ms ease;
}
.search-overlay-enter-from,
.search-overlay-leave-to {
  opacity: 0;
}
</style>
