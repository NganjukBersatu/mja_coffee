<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { menuCategories, localizeItem } from '@/data/menu'
import { photos } from '@/data/media'
import { msgKey } from '@/i18n'
import type { MenuCategoryKey } from '@/types'

const { t, locale } = useI18n()

// kategori yang ditampilkan di beranda & jumlah menu per kategori
const featuredKeys: MenuCategoryKey[] = ['kopi', 'non-kopi', 'makanan']
const ITEMS_PER_TAB = 3

// jarak antar kartu di mobile (px), harus sama dengan gap-4 di template
const CARD_GAP = 16

// foto per menu (kuncinya = nama menu bahasa Indonesia di src/data/menu.ts).
// Menu yang belum punya foto tampil dengan latar gradasi + teks "+ FOTO MENU".
// GANTI nama menu kedua & isi foto-nya sesuai data kamu, contoh:
//   'Nama Menu Kedua': photos.baristaGrinder,
const itemPhotos: Record<string, string> = {
  Espresso: photos.mesinEspresso,
  // 'Nama Menu Kedua': photos.baristaGrinder,
  'Nasi Ayam Sambal Matah': photos.makanan,
}

const tabs = computed(() =>
  featuredKeys
    .map((key) => menuCategories.find((category) => category.key === key))
    .filter((category) => category !== undefined),
)

const activeKey = ref<MenuCategoryKey>(featuredKeys[0]!)

const activeItems = computed(() => {
  const category = menuCategories.find((c) => c.key === activeKey.value)
  if (!category) return []
  return category.items.slice(0, ITEMS_PER_TAB).map((item) => ({
    // nama & deskripsi mengikuti bahasa aktif, foto dicari lewat nama asli
    ...localizeItem(item, locale.value),
    photo: itemPhotos[item.name],
  }))
})

// indikator titik di mobile: kartu ke berapa yang sedang tampil
const activeIndex = ref(0)

const selectTab = (key: MenuCategoryKey) => {
  activeKey.value = key
  activeIndex.value = 0
}

const onScroll = (event: Event) => {
  const el = event.target as HTMLElement
  const count = activeItems.value.length
  if (!count) return
  const step = (el.scrollWidth + CARD_GAP) / count
  activeIndex.value = Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / step)))
}

// 35000 -> "35K" (format harga yang umum di Bali)
const formatPrice = (price: number | null): string =>
  price === null ? '-' : `${Math.round(price / 1000)}K`
</script>

<template>
  <section id="menu" class="border-y border-line bg-night-soft py-16 md:py-28">
    <div class="wrap">
      <SectionHeading v-reveal centered :eyebrow="t('homeMenu.eyebrow')">
        {{ t('homeMenu.headingStart') }} <em>{{ t('homeMenu.headingEm') }}</em>
      </SectionHeading>

      <!-- tab kategori: mobile satu baris (berjejer), desktop seperti semula -->
      <div
        v-reveal
        class="mb-7 flex justify-center gap-1.5 md:mb-9 md:flex-wrap md:gap-2.5"
        role="tablist"
      >
        <button
          v-for="category in tabs"
          :key="category.key"
          type="button"
          role="tab"
          :aria-selected="activeKey === category.key"
          class="cursor-pointer whitespace-nowrap border px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[.1em] transition-colors duration-200 md:px-[22px] md:py-3 md:text-xs md:tracking-[.16em]"
          :class="
            activeKey === category.key
              ? 'border-amber bg-amber text-on-amber'
              : 'border-amber/40 text-muted hover:border-amber hover:text-cream'
          "
          @click="selectTab(category.key)"
        >
          {{ t(`menu.categories.${msgKey(category.key)}`) }}
        </button>
      </div>

      <!--
        Kartu menu.
        Mobile: geser ke samping satu per satu (scroll-snap). Tiap kartu selebar
        wadahnya, jadi kartu berikutnya tidak mengintip.
        Desktop (md ke atas): grid seperti semula.
      -->
      <div
        :key="activeKey"
        role="tabpanel"
        class="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-3 lg:gap-[22px] [&::-webkit-scrollbar]:hidden"
        @scroll.passive="onScroll"
      >
        <article
          v-for="item in activeItems"
          :key="item.nameEn"
          class="menu-card w-full shrink-0 snap-start snap-always overflow-hidden border border-line bg-night md:w-auto md:shrink"
        >
          <div
            class="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-[#9a6330] to-[#2a140c] md:aspect-[4/3]"
          >
            <img
              v-if="item.photo"
              :src="item.photo"
              :alt="item.name"
              loading="lazy"
              class="size-full object-cover"
            />
            <div v-else class="grid size-full place-items-center" aria-hidden="true">
              <span class="text-[10px] font-semibold uppercase tracking-[.2em] text-cream/30">
                + Foto menu
              </span>
            </div>
          </div>

          <div class="p-4 md:p-5">
            <h3
              class="flex items-baseline justify-between gap-3 font-serif text-[22px] font-medium leading-tight md:text-[26px]"
            >
              {{ item.name }}
              <b class="shrink-0 font-sans text-sm font-semibold text-amber">
                {{ formatPrice(item.price) }}
              </b>
            </h3>
            <p class="mt-1.5 text-sm leading-[1.6] text-muted">{{ item.description }}</p>
          </div>
        </article>
      </div>

      <!-- indikator geser (hanya mobile) -->
      <div class="mt-5 flex justify-center gap-2 md:hidden" aria-hidden="true">
        <span
          v-for="(item, index) in activeItems"
          :key="item.nameEn"
          class="h-1.5 rounded-full transition-all duration-300"
          :class="index === activeIndex ? 'w-5 bg-amber' : 'w-1.5 bg-amber/30'"
        />
      </div>

      <div v-reveal class="mt-8 text-center md:mt-10">
        <RouterLink to="/menu" class="btn btn-fill">{{ t('homeMenu.cta') }}</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* kartu muncul halus saat ganti tab */
.menu-card {
  animation: card-in 0.4s ease both;
}
.menu-card:nth-child(2) {
  animation-delay: 0.06s;
}
.menu-card:nth-child(3) {
  animation-delay: 0.12s;
}
@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .menu-card {
    animation: none;
  }
}
</style>