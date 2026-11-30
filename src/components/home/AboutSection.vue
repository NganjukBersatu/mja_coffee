<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
import { Coffee, Moon, Users, Clock } from 'lucide-vue-next'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import about from '@/assets/foto/about.png'

interface Feature {
  icon: Component
  title: string
  text: string
  short: string
}

const { t } = useI18n()

// Urutan ikon = urutan di about.features pada file locale
const featureIcons: Component[] = [Coffee, Moon, Users, Clock]

const features = computed<Feature[]>(() =>
  featureIcons.map((icon, index) => ({
    icon,
    title: t(`about.features.${index}.title`),
    text: t(`about.features.${index}.text`),
    short: t(`about.features.${index}.short`),
  })),
)
</script>

<template>
  <section id="tentang" class="bg-paper py-16 text-ink md:py-28">
    <div class="wrap grid items-center gap-10 md:grid-cols-2 md:gap-24">
      <!-- Foto lengkung -->
      <div v-reveal class="mx-auto w-full max-w-[300px] sm:max-w-[380px] md:max-w-[460px]">
        <PhotoCard
          :src="about"
          :alt="t('about.altPeople')"
          caption="My kind of people."
          class="aspect-[4/5] w-full rounded-b-[4px] rounded-t-full border-8 border-paper shadow-[0_24px_50px_rgba(42,24,16,.3)]"
        />
      </div>

      <!-- Teks -->
      <div v-reveal>
        <SectionHeading tone="light" :eyebrow="t('about.eyebrow')">
          {{ t('about.headingStart') }} <em>{{ t('about.headingEm') }}</em>
        </SectionHeading>

        <p class="mb-7 mt-4 max-w-[520px] text-[15px] leading-relaxed opacity-80 md:mb-9 md:mt-5 md:text-base">
          {{ t('about.body') }}
        </p>

        <ul class="grid grid-cols-2 gap-3 md:gap-4">
          <li
            v-for="(feature, index) in features"
            :key="index"
            class="rounded-lg border border-ink/10 bg-ink/[.03] p-4"
          >
            <span class="mb-3 grid size-9 place-items-center rounded-full bg-copper/10 text-copper">
              <component :is="feature.icon" class="size-[18px]" :stroke-width="1.7" aria-hidden="true" />
            </span>
            <b class="block text-sm font-semibold leading-snug md:text-[15px]">{{ feature.title }}</b>
            <span class="mt-0.5 block text-[13px] leading-snug opacity-70">
              <!-- Mobile: teks singkat. Tablet/desktop (mulai 768px): teks lengkap -->
              <span class="md:hidden">{{ feature.short }}</span>
              <span class="hidden md:inline">{{ feature.text }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>