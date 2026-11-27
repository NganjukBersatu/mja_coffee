<script setup lang="ts">
import InstagramIcon from '@/components/ui/InstagramIcon.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { contact } from '@/data/site'
import { instagramPosts } from '@/data/media'
</script>

<template>
  <section id="instagram" class="border-y border-line bg-night-soft py-16 md:py-28">
    <div class="wrap">
      <SectionHeading v-reveal centered eyebrow="04 — Instagram">
        Follow the <em>feed.</em>
        <template #description>Cerita harian MJA, langsung dari {{ contact.instagramHandle }}.</template>
      </SectionHeading>

      <div
        v-reveal
        class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-3.5 md:overflow-visible md:pb-0 lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        <a
          v-for="post in instagramPosts"
          :key="post.alt"
          :href="contact.instagramUrl"
          target="_blank"
          rel="noopener"
          :aria-label="`${post.alt}, lihat di Instagram`"
          class="group relative block aspect-[4/5] shrink-0 basis-[78%] snap-center overflow-hidden border border-line transition-colors duration-300 hover:border-amber focus-visible:border-amber sm:basis-[46%] md:basis-auto"
        >
          <PhotoCard raw :src="post.src" :alt="post.alt" class="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
          <span
            class="absolute inset-0 z-[2] flex items-center justify-center gap-2.5 bg-night/55 text-xs uppercase tracking-[.18em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <InstagramIcon class="size-[18px]" />Lihat di Instagram
          </span>
        </a>
      </div>

      <div v-reveal class="mt-9 text-center">
        <a :href="contact.instagramUrl" target="_blank" rel="noopener" class="btn btn-fill">
          Ikuti {{ contact.instagramHandle }}
        </a>
      </div>
    </div>
  </section>
</template>