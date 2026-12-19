<script setup lang="ts">
import { applyPageSeo } from '../composables/useSeo'

applyPageSeo({
  title: 'Hakkımızda | SuperStep',
  description: 'SuperStep’in sneaker, spor giyim ve şehir kültürünü buluşturan marka hikayesini keşfet.',
  ogTitle: 'Hakkımızda | SuperStep',
  ogDescription: 'Şehir kültürünü ve hareketi bir araya getiren SuperStep dünyası.',
})
</script>

<template>
  <div class="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-16">
    <header class="max-w-3xl border-b border-neutral-200 pb-8"><p class="text-xs font-bold uppercase text-neutral-500">Şehir kültürü ve hareket</p><h1 class="mt-3 text-3xl font-black uppercase sm:text-4xl">SuperStep Hakkında</h1><p class="mt-5 text-lg leading-8 text-neutral-700">Stil, hareket ve kendini ifade etme biçimleri bir araya geldiğinde yeni bir şehir hikayesi başlar.</p></header>
    <div class="grid gap-10 py-9 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
      <section><h2 class="text-xl font-black uppercase">Hikayemiz</h2><p class="mt-4 text-sm leading-7 text-neutral-600">SuperStep; sneaker, spor giyim ve sokak kültürünü aynı noktada buluşturan çok markalı bir yaşam ve stil platformudur. Dünyanın önde gelen spor ve lifestyle markalarını, farklı şehir topluluklarının enerjisiyle yan yana getirir.</p><p class="mt-4 text-sm leading-7 text-neutral-600">Her adımda kişisel tarzı destekleyen seçkilerimizle, günlük hayatın temposuna eşlik ediyoruz. SuperStep, SuperKids, House of SuperStep ve Heartbeat dünyalarıyla farklı yaşlara ve ritimlere alan açıyor.</p></section>
      <section class="border-l-2 border-black pl-6"><h2 class="text-xl font-black uppercase">Vizyonumuz</h2><p class="mt-4 text-sm leading-7 text-neutral-600">Şehir yaşamında hareketi ve yaratıcılığı destekleyen, herkesin kendi stilini özgürce keşfedebildiği bir buluşma noktası olmak.</p><NuxtLink to="/marka/nike" class="mt-6 inline-block text-xs font-bold uppercase underline underline-offset-4">Markaları Keşfet</NuxtLink></section>
    </div>
    <section class="border-t border-neutral-200 pt-8"><div class="flex flex-wrap items-end justify-between gap-4"><div><p class="text-xs font-bold uppercase text-neutral-500">Online ve mağazada</p><h2 class="mt-2 text-xl font-black uppercase">Şehrin her adımında</h2></div><NuxtLink to="/magazalar" class="text-xs font-bold uppercase underline underline-offset-4">Mağazaları Bul</NuxtLink></div><p class="mt-4 max-w-3xl text-sm leading-7 text-neutral-600">Mağaza ağımızda SuperStep, House of SuperStep ve SuperKids konseptleriyle ürünleri yakından deneyimleyebilir, uzman ekiplerimizden destek alabilirsin.</p></section>
  </div>
</template>