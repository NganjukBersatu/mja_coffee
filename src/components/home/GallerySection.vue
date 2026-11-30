<script setup lang="ts">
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
</script>

<template>
  <section id="galeri" class="bg-paper py-18 text-ink md:py-28">
    <div class="wrap">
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
  </section>
</template>