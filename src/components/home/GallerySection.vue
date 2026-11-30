<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { galleryItems } from '@/data/media'
import type { GalleryItem } from '@/types'

const spanClass: Record<NonNullable<GalleryItem['span']>, string> = {
  large: 'col-span-2 row-span-2',
  wide: 'col-span-2 md:col-span-4',
  full: 'col-span-2 md:col-span-4',
}

const { t } = useI18n()

const videoClass = 'order-first col-span-2 row-span-3 md:col-span-1 md:row-span-2'

function itemClass(item: GalleryItem) {
  if (item.video) return videoClass
  return item.span ? spanClass[item.span] : ''
}

/* ------------------------------------------------------------------
   MOBILE ONLY (< 768px). Desktop (>= md) tetap memakai grid asli.
   Hanya salah satu versi yang dirender, supaya video tidak dimuat dua kali.
------------------------------------------------------------------- */
const mq = typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)') : null
const isDesktop = ref(mq ? mq.matches : true)

function syncBreakpoint(e: MediaQueryListEvent) {
  isDesktop.value = e.matches
}

onMounted(() => mq?.addEventListener('change', syncBreakpoint))
onBeforeUnmount(() => mq?.removeEventListener('change', syncBreakpoint))

// Simpan index asli supaya teks alt (gallery.alts.N) tetap cocok.
const entries = galleryItems.map((item, index) => ({ item, index }))
const videoEntry = entries.find((e) => e.item.video)
const photoEntries = entries.filter((e) => !e.item.video)

// Video: ketuk untuk putar / jeda
const videoEl = ref<HTMLVideoElement | null>(null)
const playing = ref(false)

function toggleVideo() {
  const el = videoEl.value
  if (!el) return
  if (el.paused) el.play().catch(() => {})
  else el.pause()
}

// Penanda "01 / 07" ikut posisi geser
const active = ref(0)
const GAP = 10

function onSwipe(e: Event) {
  const el = e.currentTarget as HTMLElement
  const first = el.children[0] as HTMLElement | undefined
  if (!first) return
  const step = first.offsetWidth + GAP
  active.value = Math.min(photoEntries.length - 1, Math.max(0, Math.round(el.scrollLeft / step)))
}

const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <section id="galeri" class="bg-paper text-ink" :class="isDesktop ? 'py-28' : 'pb-10'">
    <!-- ===================== DESKTOP (tidak diubah) ===================== -->
    <div v-if="isDesktop" class="wrap">
      <SectionHeading v-reveal centered tone="light" :eyebrow="t('gallery.eyebrow')">
        My kind of <em>people.</em>
      </SectionHeading>

      <div v-reveal class="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[265px] md:grid-cols-4">
        <PhotoCard
          v-for="(item, index) in galleryItems"
          :key="item.caption"
          :src="item.src"
          :video="item.video"
          :alt="t(`gallery.alts.${index}`)"
          :caption="item.caption"
          :position="item.position"
          class="transition duration-300 hover:scale-[1.015] hover:brightness-[1.15]"
          :class="itemClass(item)"
        />
      </div>

      <p class="mt-9 text-center text-xs opacity-60">
      </p>
    </div>

    <!-- ===================== MOBILE: video full-bleed + foto digeser ===================== -->
    <div v-else>
      <!-- Video tinggi, selebar layar -->
      <div v-if="videoEntry" class="relative h-[560px] w-full overflow-hidden bg-black">
        <video
          ref="videoEl"
          :src="videoEntry.item.video"
          :poster="videoEntry.item.src"
          class="h-full w-full object-cover"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          :aria-label="t(`gallery.alts.${videoEntry.index}`)"
          @play="playing = true"
          @pause="playing = false"
        />

        <button
          type="button"
          class="absolute inset-0 flex items-center justify-center"
          :aria-label="playing ? 'Pause video' : 'Play video'"
          @click="toggleVideo"
        >
          <span
            v-show="!playing"
            class="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[#f3e6d3] bg-[#fbf1de]/15 backdrop-blur-sm"
          >
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
              <path d="M8 4.5l14 8.5-14 8.5z" fill="#f3e6d3" />
            </svg>
          </span>
        </button>

        <!-- Judul di atas video -->
        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-5 pb-6 pt-24"
        >
          <p class="text-[11px] uppercase tracking-[0.24em] text-[#f0c58f]">{{ t('gallery.eyebrow') }}</p>
          <h2 class="gallery-m-title mt-2 text-[40px] leading-[1.05] text-[#fbf1de]">
            My kind of <em class="text-[#f0c58f]">people.</em>
          </h2>
          <p v-if="videoEntry.item.caption" class="gallery-m-title mt-1.5 text-[18px] italic text-[#e9d9c0]">
            {{ videoEntry.item.caption }}
          </p>
        </div>
      </div>

      <!-- Foto digeser ke samping -->
      <div v-reveal class="pt-8">
        <div class="mx-5 mb-3.5 flex items-center justify-between text-[#5c4636]">
          <span class="text-[13px] tabular-nums tracking-wide">
            {{ pad(active + 1) }} / {{ pad(photoEntries.length) }}
          </span>
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M1 6h19M15 1l5 5-5 5" />
          </svg>
        </div>

        <ul
          class="gallery-m-scroll flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[37px] scroll-px-[37px]"
          @scroll.passive="onSwipe"
        >
          <li
            v-for="{ item, index } in photoEntries"
            :key="item.caption"
            class="h-[400px] w-[300px] shrink-0 snap-center"
          >
            <PhotoCard
              :src="item.src"
              :alt="t(`gallery.alts.${index}`)"
              :caption="item.caption"
              :position="item.position"
              class="h-full w-full"
            />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery-m-title {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 400;
}
.gallery-m-scroll {
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.gallery-m-scroll::-webkit-scrollbar {
  display: none;
}
</style>