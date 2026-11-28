<script setup lang="ts">
import type { Component } from 'vue'
import { Clock, Mail, MapPin, Phone } from 'lucide-vue-next'
import InstagramIcon from '@/components/ui/InstagramIcon.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { vReveal } from '@/directives/reveal'
import { contact } from '@/data/site'
import { photos } from '@/data/media'

interface InfoRow {
  icon: Component
  label: string
  value: string
  href?: string
  external?: boolean
}

const rows: InfoRow[] = [
  { icon: MapPin, label: 'Alamat', value: contact.addressFull },
  { icon: Clock, label: 'Jam Buka', value: contact.hours },
  { icon: Phone, label: 'WhatsApp', value: contact.whatsappDisplay, href: contact.whatsappUrl, external: true },
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: InstagramIcon, label: 'Instagram', value: contact.instagramHandle, href: contact.instagramUrl, external: true },
]
</script>

<template>
  <section id="lokasi" class="py-18 md:py-28">
    <div class="wrap grid items-center gap-16 md:grid-cols-2">
      <div v-reveal>
        <SectionHeading eyebrow="05 — Kunjungi Kami">Somewhere in <em>Renon.</em></SectionHeading>

        <ul class="my-8 grid gap-6">
          <li v-for="row in rows" :key="row.label" class="flex gap-4">
            <component :is="row.icon" class="mt-[5px] size-[18px] shrink-0 text-amber" :stroke-width="1.6" />
            <span class="text-muted">
              <b class="block font-medium text-cream">{{ row.label }}</b>
              <a
                v-if="row.href"
                :href="row.href"
                :target="row.external ? '_blank' : undefined"
                rel="noopener"
                class="transition-colors hover:text-amber"
              >
                {{ row.value }}
              </a>
              <template v-else>{{ row.value }}</template>
            </span>
          </li>
        </ul>

        <div class="flex flex-wrap gap-3.5">
          <a :href="contact.mapsUrl" target="_blank" rel="noopener" class="btn btn-fill">Buka di Maps</a>
          <a :href="contact.whatsappChatUrl" target="_blank" rel="noopener" class="btn">Chat WhatsApp</a>
        </div>
      </div>

      <div v-reveal>
        <a
          :href="contact.mapsUrl"
          target="_blank"
          rel="noopener"
          aria-label="Buka MJA Coffee Bali di Google Maps"
          class="group relative block aspect-[1.1] overflow-hidden border border-line transition-colors duration-300 hover:border-amber"
        >
          <PhotoCard
            :src="photos.bangunan"
            alt="Tampak depan MJA Coffee"
            position="55% 60%"
            class="absolute inset-0 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]"
          />
        </a>
      </div>
    </div>
  </section>
</template>