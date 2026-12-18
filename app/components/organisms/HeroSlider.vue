<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { banners } from '../../data/banners.js'
import BaseButton from '../atoms/BaseButton.vue'

const activeIndex = ref(0)
let timer

function showSlide(index) {
  activeIndex.value = (index + banners.length) % banners.length
}

function startTimer() {
  clearInterval(timer)
  timer = setInterval(() => showSlide(activeIndex.value + 1), 6000)
}

onMounted(startTimer)
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="relative isolate min-h-[480px] overflow-hidden bg-neutral-900 text-white sm:min-h-[560px] lg:min-h-[650px]" aria-label="Kampanyalar">
    <article v-for="(banner, index) in banners" :key="banner.id" v-show="activeIndex === index" class="absolute inset-0">
      <img :src="banner.image" :alt="banner.alt" class="absolute inset-0 size-full object-cover" @error="$event.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1600 800%22%3E%3Crect width=%221600%22 height=%22800%22 fill=%22%23171717%22/%3E%3C/svg%3E'" />
      <div class="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent"></div>
      <div class="relative mx-auto flex h-full min-h-[480px] max-w-[1440px] items-center px-6 py-16 sm:min-h-[560px] sm:px-10 lg:min-h-[650px] lg:px-16">
        <div class="max-w-xl">
          <p class="text-xs font-black uppercase tracking-[0.2em] text-white/75">{{ banner.eyebrow }}</p>
          <h1 class="mt-4 text-4xl font-black uppercase leading-[1.05] sm:text-6xl">{{ banner.title }}</h1>
          <p class="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">{{ banner.subtitle }}</p>
          <RouterLink :to="banner.href" class="mt-8 inline-flex">
            <BaseButton variant="secondary" class="!border-white !bg-white !text-black hover:!bg-neutral-100">Keşfet</BaseButton>
          </RouterLink>
        </div>
      </div>
    </article>
    <div class="absolute bottom-5 right-5 flex items-center gap-3 sm:bottom-8 sm:right-10 lg:right-16">
      <span class="min-w-[58px] text-right text-xs font-bold tabular-nums">{{ String(activeIndex + 1).padStart(2, '0') }} / {{ String(banners.length).padStart(2, '0') }}</span>
      <button type="button" class="grid size-10 place-items-center border border-white/60 hover:bg-white hover:text-black" aria-label="Önceki kampanya" @click="showSlide(activeIndex - 1); startTimer()"><ChevronLeft :size="19" /></button>
      <button type="button" class="grid size-10 place-items-center border border-white/60 hover:bg-white hover:text-black" aria-label="Sonraki kampanya" @click="showSlide(activeIndex + 1); startTimer()"><ChevronRight :size="19" /></button>
    </div>
  </section>
</template>