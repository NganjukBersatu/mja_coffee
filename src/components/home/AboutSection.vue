<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
import { Coffee, Moon, Users, Clock } from 'lucide-vue-next'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import aboutDesktop from '@/assets/foto/about1.webp'
// Foto portrait (4:5 atau 9:16) khusus mobile. Kalau belum ada,
// sementara pakai file yang sama: import aboutMobile from '@/assets/foto/about.webp'
import aboutMobile from '@/assets/foto/about-mobile.webp'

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
  <section id="tentang" class="relative isolate overflow-hidden bg-ink text-paper">
    <!-- Foto background: ganti sumber sesuai lebar layar -->
    <picture class="absolute inset-0 -z-20">
      <source media="(min-width: 768px)" :srcset="aboutDesktop" />
      <img
        :src="aboutMobile"
        :alt="t('about.altPeople')"
        class="size-full object-cover object-[60%_30%] md:object-center"
        loading="lazy"
        decoding="async"
      />
    </picture>

    <!-- Overlay: gelap dari bawah di mobile, dari kiri di desktop -->
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10 md:bg-gradient-to-r md:from-ink/95 md:via-ink/75 md:to-ink/5"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink/90 via-transparent to-transparent md:block"
      aria-hidden="true"
    />

    <!-- Caption foto (desktop saja) -->
    <p
      class="absolute right-[max(1.5rem,6vw)] top-32 hidden font-serif text-2xl italic text-paper/90 md:block"
    >
      My kind of people.
    </p>

    <!-- Mobile: pb-24 mengangkat teks dari dasar section & menjauhkan dari tombol telepon.
         Desktop (md:) tidak berubah -->
    <div
      class="wrap flex min-h-[640px] flex-col justify-end gap-6 pb-24 pt-14 md:min-h-[860px] md:justify-between md:gap-16 md:py-28"
    >
      <!-- Teks -->
      <div v-reveal class="max-w-[560px]">
        <SectionHeading tone="dark" :eyebrow="t('about.eyebrow')">
          {{ t('about.headingStart') }} <em>{{ t('about.headingEm') }}</em>
        </SectionHeading>

        <p class="mt-4 text-[15px] leading-relaxed text-paper/85 md:mt-5 md:text-[17px]">
          {{ t('about.body') }}
        </p>
      </div>

      <!-- Fitur: teks polos di mobile, kartu kaca buram di desktop -->
      <ul v-reveal class="grid grid-cols-2 gap-x-4 gap-y-5 md:gap-4 lg:grid-cols-4">
        <li
          v-for="(feature, index) in features"
          :key="index"
          class="md:rounded-xl md:border md:border-paper/20 md:bg-paper/10 md:p-5 md:backdrop-blur-md"
        >
          <component
            :is="feature.icon"
            class="mb-2 size-5 text-copper md:mb-3"
            :stroke-width="1.7"
            aria-hidden="true"
          />
          <b
            class="block text-sm font-semibold leading-snug [text-shadow:0_1px_8px_rgb(0_0_0/0.6)] md:text-base md:[text-shadow:none]"
          >
            {{ feature.title }}
          </b>
          <span
            class="mt-1 block text-[12.5px] leading-snug text-paper/80 [text-shadow:0_1px_8px_rgb(0_0_0/0.6)] md:text-sm md:[text-shadow:none]"
          >
            <!-- Mobile: teks singkat. Tablet/desktop (mulai 768px): teks lengkap -->
            <span class="md:hidden">{{ feature.short }}</span>
            <span class="hidden md:inline">{{ feature.text }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>