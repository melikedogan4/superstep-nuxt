<script setup lang="ts">
const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed<boolean>((): boolean => props.error.statusCode === 404)

function returnHome(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-white px-5 py-12 text-black">
    <section class="w-full max-w-xl text-center">
      <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">SuperStep</p>
      <template v-if="isNotFound">
        <p class="mt-8 text-6xl font-black">404</p>
        <h1 class="mt-3 text-2xl font-black uppercase">Aradığınız Sayfa Bulunamadı</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-6 text-neutral-600">Bağlantı değişmiş veya aradığınız sayfa artık mevcut olmayabilir.</p>
      </template>
      <template v-else>
        <p class="mt-8 text-6xl font-black">{{ error.statusCode || '!' }}</p>
        <h1 class="mt-3 text-2xl font-black uppercase">Bir Sorun Oluştu</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-6 text-neutral-600">{{ error.statusMessage || 'İsteğiniz şu anda tamamlanamadı. Biraz sonra tekrar deneyebilir veya alışverişe dönebilirsiniz.' }}</p>
      </template>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" class="min-h-11 bg-black px-5 text-xs font-bold uppercase text-white hover:bg-neutral-800" @click="returnHome">Ana Sayfaya Dön</button>
        <NuxtLink to="/arama" class="inline-flex min-h-11 items-center border border-black px-5 text-xs font-bold uppercase hover:bg-neutral-100">Ürün Ara</NuxtLink>
      </div>
    </section>
  </main>
</template>
