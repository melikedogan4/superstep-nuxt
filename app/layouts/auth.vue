<script setup lang="ts">
import ToastContainer from '../components/organisms/ToastContainer.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black">
    <header class="flex h-16 items-center justify-between border-b border-neutral-200 px-5 sm:px-8">
      <NuxtLink to="/" class="text-xl font-black uppercase tracking-[0.08em]">SuperStep</NuxtLink>
      <NuxtLink to="/" class="text-xs font-bold uppercase underline underline-offset-4">Alışverişe Dön</NuxtLink>
    </header>
    <main class="flex flex-1 items-center justify-center px-5 py-10 sm:px-8"><slot /></main>
    <footer class="border-t border-neutral-200 px-5 py-4 text-center text-[10px] text-neutral-500 sm:px-8">© 2026 SuperStep. Tüm hakları saklıdır.</footer>
    <ToastContainer />
  </div>
</template>