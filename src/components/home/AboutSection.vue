<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Coffee, Moon } from 'lucide-vue-next'
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { photos } from '@/data/media'

interface Feature {
  icon: Component
  title: string
  text: string
}

const { t } = useI18n()

const featureIcons: Component[] = [Coffee, Moon]

const features = computed<Feature[]>(() =>
  featureIcons.map((icon, index) => ({
    icon,
    title: t(`about.features.${index}.title`),
    text: t(`about.features.${index}.text`),
  })),
)
</script>

<template>
  <section id="tentang" class="bg-paper py-18 text-ink md:py-28">
    <div class="wrap grid items-center gap-18 md:grid-cols-2">
      <div v-reveal class="relative h-[400px] md:h-[520px]">
        <PhotoCard
  :src="photos.bangunan"
  :alt="t('about.altBuilding')"
  caption="Somewhere in Renon."
  class="absolute left-0 top-0 isolate z-0 h-[78%] w-[68%] rounded-b-[4px] rounded-t-full border-8 border-paper shadow-[0_24px_50px_rgba(42,24,16,.3)]"
/>
<PhotoCard
  :src="photos.mesinEspresso"
  :alt="t('about.altEspresso')"
  caption="Shoot the breeze."
  class="absolute bottom-0 right-0 isolate z-10 h-1/2 w-[52%] border-8 border-paper shadow-[0_24px_50px_rgba(42,24,16,.3)]"
/>
      </div>

      <div v-reveal>
        <SectionHeading tone="light" :eyebrow="t('about.eyebrow')">
          {{ t('about.headingStart') }} <em>{{ t('about.headingEm') }}</em>
        </SectionHeading>
        <p class="mb-8 mt-5 opacity-80">
          {{ t('about.body') }}
        </p>
        <ul class="mb-9 grid gap-5.5">
          <li v-for="(feature, index) in features" :key="index" class="flex gap-4">
            <component :is="feature.icon" class="mt-0.5 size-[26px] shrink-0 text-copper" :stroke-width="1.6" />
            <span>
              <b class="block font-semibold">{{ feature.title }}</b>
              <span class="text-[15px] opacity-70">{{ feature.text }}</span>
            </span>
          </li>
        </ul>
        <RouterLink to="/menu" class="btn btn-ink">{{ t('about.cta') }}</RouterLink>
      </div>
    </div>
  </section>
</template>