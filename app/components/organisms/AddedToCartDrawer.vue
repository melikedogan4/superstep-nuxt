<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, CheckCircle2, Heart, Plus, X } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cartStore'
import { useToast } from '../../composables/useToast'
import {
  DRAWER_RECOMMENDED_PRODUCTS,
  type CartRecommendedProduct,
} from '../../data/cartShowcase'

export interface AddedCartPreview {
  brand: string
  name: string
  image: string
  color: string
  size: string | number
  price: number
}

const props = defineProps<{
  open: boolean
  item: AddedCartPreview | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const router = useRouter()
const cartStore = useCartStore()
const toast = useToast()

const recsTrackRef = ref<HTMLElement | null>(null)
const quickAddId = ref<string | null>(null)
const likedIds = ref<string[]>([])

function formatTLFull(val: number): string {
  return (
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' TL'
  )
}

function formatTLShort(val: number): string {
  return Math.round(val).toLocaleString('tr-TR') + ' TL'
}

function sizesForRec(item: CartRecommendedProduct): string[] {
  if (/t-shirt|hoodie|ceket|mont/i.test(item.name)) return ['S', 'M', 'L', 'XL']
  if (/kadın/i.test(item.name)) return ['36', '37', '38', '39', '40']
  return ['39', '40', '41', '42', '43']
}

function toggleLike(item: CartRecommendedProduct): void {
  const idx = likedIds.value.indexOf(item.id)
  if (idx === -1) {
    likedIds.value.push(item.id)
    toast.success('Favorilere eklendi.')
  } else {
    likedIds.value.splice(idx, 1)
    toast.info('Favorilerden çıkarıldı.')
  }
}

function addRecToCart(item: CartRecommendedProduct, size: string): void {
  const key = item.id + '__' + size
  const existing = cartStore.items.find((entry) => entry.key === key)
  if (existing) {
    cartStore.updateQuantity(existing.productId, existing.size, existing.quantity + 1)
  } else {
    cartStore.items.push({
      key,
      productId: item.id,
      slug: item.slug,
      brand: item.brand,
      name: item.name,
      price: item.price,
      originalPrice: item.price,
      image: item.image,
      app15Eligible: true,
      size,
      quantity: 1,
      maxStock: 10,
    })
  }
  quickAddId.value = null
  toast.success('Sepete eklendi: ' + item.name + ' (' + size + ')')
}

function scrollRecs(): void {
  const el = recsTrackRef.value
  if (!el) return
  el.scrollBy({ left: 260, behavior: 'smooth' })
}

async function goToCart(): Promise<void> {
  emit('close')
  await router.push('/sepet')
}

function handleKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-drawer">
      <div
        v-if="open && item"
        class="fixed inset-0 z-[80] flex justify-end bg-black/40"
        role="dialog"
        aria-modal="true"
        aria-label="Ürün sepetine eklendi"
        @click.self="emit('close')"
      >
        <aside class="flex h-full w-full max-w-[440px] flex-col overflow-y-auto bg-white px-6 pb-8 pt-6 shadow-2xl">
          <!-- Ust Baslik -->
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2 text-[#4c9f62]">
              <CheckCircle2 :size="20" :stroke-width="1.8" class="shrink-0" />
              <h2 class="text-[18px] font-semibold tracking-tight">
                Ürün sepetine eklendi
              </h2>
            </div>
            <button
              type="button"
              aria-label="Paneli kapat"
              class="grid size-8 cursor-pointer place-items-center text-neutral-800 transition-colors hover:text-black"
              @click="emit('close')"
            >
              <X :size="20" :stroke-width="1.6" />
            </button>
          </div>

          <!-- Eklenen Urun Ozeti -->
          <div class="mt-6 flex items-start gap-4">
            <div class="flex size-[116px] shrink-0 items-center justify-center overflow-hidden bg-[#f6f6f6] p-2">
              <img
                v-if="item.image"
                :src="item.image"
                :alt="item.name"
                class="max-h-full max-w-full object-contain"
              />
            </div>

            <div class="min-w-0 flex-1 pt-0.5">
              <p class="text-[13.5px] leading-[1.45] text-neutral-900">
                <strong class="font-bold text-neutral-950">{{ item.brand }}</strong>
                {{ ' ' + item.name }}
              </p>

              <div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] text-neutral-700">
                <span>
                  Renk:
                  <strong class="font-bold uppercase text-neutral-950">{{ item.color }}</strong>
                </span>
                <span>
                  Beden:
                  <strong class="font-bold text-neutral-950">{{ item.size }}</strong>
                </span>
              </div>

              <p class="mt-3.5 text-[15.5px] font-bold tracking-tight text-neutral-950">
                {{ formatTLFull(item.price) }}
              </p>
            </div>
          </div>

          <!-- Aksiyon Butonlari -->
          <div class="mt-7 flex items-center justify-between gap-4">
            <button
              type="button"
              class="mx-auto cursor-pointer text-[13.5px] font-medium text-neutral-900 transition-opacity hover:opacity-70"
              @click="emit('close')"
            >
              Alışverişe Devam Et
            </button>

            <button
              type="button"
              class="flex h-[46px] min-w-[195px] cursor-pointer items-center justify-center rounded-full bg-[#1a1a1a] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-black"
              @click="goToCart"
            >
              Sepete Git
            </button>
          </div>

          <!-- Bunlari da Begenebilirsin -->
          <div class="mt-10">
            <h3 class="text-[15.5px] font-bold tracking-tight text-neutral-950">
              Bunları da Beğenebilirsin
            </h3>

            <div class="relative mt-4">
              <div
                ref="recsTrackRef"
                class="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth pb-2"
              >
                <article
                  v-for="rec in DRAWER_RECOMMENDED_PRODUCTS"
                  :key="rec.id"
                  class="flex w-[142px] shrink-0 flex-col"
                >
                  <div class="relative aspect-square w-full overflow-hidden bg-[#f6f6f6]">
                    <img
                      :src="rec.image"
                      :alt="rec.name"
                      loading="lazy"
                      class="size-full object-contain p-1.5"
                    />

                    <span
                      v-if="rec.badge"
                      class="absolute left-2 top-2 bg-[#c8102e] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wide text-white"
                    >
                      {{ rec.badge }}
                    </span>

                    <button
                      type="button"
                      aria-label="Favorilere ekle"
                      class="absolute right-1.5 top-1.5 grid size-7 cursor-pointer place-items-center text-neutral-800"
                      @click="toggleLike(rec)"
                    >
                      <Heart
                        :size="15"
                        :stroke-width="1.6"
                        :class="likedIds.includes(rec.id) ? 'fill-[#c8102e] text-[#c8102e]' : 'text-neutral-800'"
                      />
                    </button>

                    <span
                      v-if="rec.colorCount"
                      class="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[9.5px] font-semibold text-neutral-800"
                    >
                      <svg class="size-3 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                        <circle cx="5.5" cy="8" r="4.5" fill="#f43f5e" />
                        <circle cx="10.5" cy="8" r="4.5" fill="#60a5fa" fill-opacity="0.85" />
                      </svg>
                      <span>{{ rec.colorCount }}</span>
                    </span>

                    <button
                      type="button"
                      aria-label="Hızlı sepete ekle"
                      class="absolute bottom-2 right-2 grid size-6 cursor-pointer place-items-center rounded-full bg-[#1a1a1a] text-white transition-colors hover:bg-black"
                      @click="quickAddId = quickAddId === rec.id ? null : rec.id"
                    >
                      <Plus :size="13" :stroke-width="2.2" />
                    </button>

                    <div
                      v-if="quickAddId === rec.id"
                      class="absolute inset-x-0 bottom-0 z-20 border-t border-neutral-200 bg-white/95 p-2"
                    >
                      <div class="flex items-center justify-between text-[10px] font-semibold text-neutral-900">
                        <span>Beden</span>
                        <button
                          type="button"
                          class="cursor-pointer text-neutral-500 hover:text-black"
                          @click="quickAddId = null"
                        >
                          <X :size="11" />
                        </button>
                      </div>
                      <div class="mt-1.5 flex flex-wrap gap-1">
                        <button
                          v-for="sz in sizesForRec(rec)"
                          :key="sz"
                          type="button"
                          class="min-w-6 cursor-pointer rounded border border-neutral-300 px-1 py-0.5 text-[10px] font-medium text-neutral-900 hover:border-black hover:bg-black hover:text-white"
                          @click="addRecToCart(rec, sz)"
                        >
                          {{ sz }}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="mt-2.5 flex flex-1 flex-col">
                    <p class="text-[12px] font-bold leading-tight text-neutral-950">
                      {{ rec.brand }}
                    </p>
                    <p class="mt-0.5 line-clamp-2 text-[11px] leading-[1.35] text-neutral-600">
                      {{ rec.name }}
                    </p>
                    <p class="mt-2 text-[12.5px] font-bold text-neutral-950">
                      {{ formatTLShort(rec.price) }}
                    </p>
                  </div>
                </article>
              </div>

              <button
                type="button"
                aria-label="Sonraki öneriler"
                class="absolute right-1 top-[88px] z-10 grid size-7 cursor-pointer place-items-center rounded-md bg-[#1a1a1a]/90 text-white shadow-md hover:bg-black"
                @click="scrollRecs"
              >
                <ArrowRight :size="14" :stroke-width="1.8" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.cart-drawer-enter-active,
.cart-drawer-leave-active {
  transition: opacity 180ms ease;
}
.cart-drawer-enter-active aside,
.cart-drawer-leave-active aside {
  transition: transform 220ms ease;
}
.cart-drawer-enter-from,
.cart-drawer-leave-to {
  opacity: 0;
}
.cart-drawer-enter-from aside,
.cart-drawer-leave-to aside {
  transform: translateX(100%);
}
</style>
