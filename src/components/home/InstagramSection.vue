<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import InstagramIcon from '@/components/ui/InstagramIcon.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { contact } from '@/data/site'
import { instagramPosts } from '@/data/media'

const { t } = useI18n()
</script>

<template>
  <section id="instagram" class="border-y border-line bg-night-soft py-16 md:py-28">
    <div class="wrap">
      <SectionHeading v-reveal centered :eyebrow="t('instagram.eyebrow')">
        Follow the <em>feed.</em>
        <template #description>{{ t('instagram.description', { handle: contact.instagramHandle }) }}</template>
      </SectionHeading>

      <div
        v-reveal
        class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-3.5 md:overflow-visible md:pb-0 lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        <a
          v-for="(post, index) in instagramPosts"
          :key="post.alt"
          :href="contact.instagramUrl"
          target="_blank"
          rel="noopener"
          :aria-label="t('instagram.viewAria', { alt: t(`instagram.alts.${index}`) })"
          class="group relative block aspect-[4/5] shrink-0 basis-[78%] snap-center overflow-hidden border border-line transition-colors duration-300 hover:border-amber focus-visible:border-amber sm:basis-[46%] md:basis-auto"
        >
          <PhotoCard raw :src="post.src" :alt="t(`instagram.alts.${index}`)" class="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
          <span
            class="absolute inset-0 z-[2] flex items-center justify-center gap-2.5 bg-night/55 text-xs uppercase tracking-[.18em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <InstagramIcon class="size-[18px]" />{{ t('instagram.view') }}
          </span>
        </a>
      </div>

      <div v-reveal class="mt-9 text-center">
        <a :href="contact.instagramUrl" target="_blank" rel="noopener" class="btn btn-fill">
          {{ t('instagram.follow', { handle: contact.instagramHandle }) }}
        </a>
      </div>
    </div>
  </section>
</template>