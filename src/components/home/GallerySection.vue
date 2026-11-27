<script setup lang="ts">
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { galleryItems } from '@/data/media'
import type { GalleryItem } from '@/types'

const spanClass: Record<NonNullable<GalleryItem['span']>, string> = {
  large: 'col-span-2 row-span-2',
  wide: 'col-span-2',
}
</script>

<template>
  <section id="galeri" class="bg-paper py-18 text-ink md:py-28">
    <div class="wrap">
      <SectionHeading v-reveal centered tone="light" eyebrow="03 — Galeri">
        My kind of <em>people.</em>
      </SectionHeading>

      <div v-reveal class="grid auto-rows-[210px] grid-cols-2 gap-3 md:grid-cols-4">
        <PhotoCard
          v-for="item in galleryItems"
          :key="item.caption"
          :src="item.src"
          :alt="item.alt"
          :caption="item.caption"
          :position="item.position"
          class="transition duration-300 hover:scale-[1.015] hover:brightness-[1.15]"
          :class="item.span ? spanClass[item.span] : ''"
        />
      </div>

      <p class="mt-9 text-center text-xs opacity-60">
        * Foto dari Google Maps MJA Coffee Bali. Disarankan diganti dengan foto resolusi tinggi dari pemilik.
      </p>
    </div>
  </section>
</template>