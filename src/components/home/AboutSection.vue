<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Coffee, Moon } from 'lucide-vue-next'
import type { Component } from 'vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { photos } from '@/data/media'

interface Feature {
  icon: Component
  title: string
  text: string
}

const features: Feature[] = [
  { icon: Coffee, title: 'Racikan yang jujur', text: 'Sederhana, pekat, dan konsisten.' },
  { icon: Moon, title: 'Suasana yang sinematik', text: 'Lampu hangat dan malam yang pelan.' },
]
</script>

<template>
  <section id="tentang" class="bg-paper py-18 text-ink md:py-28">
    <div class="wrap grid items-center gap-18 md:grid-cols-2">
      <div v-reveal class="relative h-[400px] md:h-[520px]">
        <PhotoCard
          :src="photos.bangunan"
          alt="Tampak depan MJA Coffee"
          caption="Somewhere in Renon."
          class="absolute left-0 top-0 h-[78%] w-[68%] rounded-b-[4px] rounded-t-full border-8 border-paper shadow-[0_24px_50px_rgba(42,24,16,.3)]"
        />
        <PhotoCard
          :src="photos.mesinEspresso"
          alt="Mesin espresso MJA Coffee"
          caption="Shoot the breeze."
          class="absolute bottom-0 right-0 h-1/2 w-[52%] border-8 border-paper shadow-[0_24px_50px_rgba(42,24,16,.3)]"
        />
      </div>

      <div v-reveal>
        <SectionHeading tone="light" eyebrow="01 — Cerita Kami">
          Lebih dari sekadar <em>secangkir kopi.</em>
        </SectionHeading>
        <p class="mb-8 mt-5 opacity-80">
          MJA lahir dari kecintaan pada kopi dan suasana jalanan Bali yang hangat. Di sini, setiap cangkir adalah
          alasan untuk duduk lebih lama dan bertemu orang-orang yang tepat.
        </p>
        <ul class="mb-9 grid gap-5.5">
          <li v-for="feature in features" :key="feature.title" class="flex gap-4">
            <component :is="feature.icon" class="mt-0.5 size-[26px] shrink-0 text-copper" :stroke-width="1.6" />
            <span>
              <b class="block font-semibold">{{ feature.title }}</b>
              <span class="text-[15px] opacity-70">{{ feature.text }}</span>
            </span>
          </li>
        </ul>
        <RouterLink to="/menu" class="btn btn-ink">Jelajahi Menu</RouterLink>
      </div>
    </div>
  </section>
</template>