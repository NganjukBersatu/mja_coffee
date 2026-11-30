<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useI18n } from 'vue-i18n'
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

const { t } = useI18n()

const rows = computed<InfoRow[]>(() => [
  { icon: MapPin, label: t('location.address'), value: contact.addressFull },
  { icon: Clock, label: t('location.hours'), value: t('location.hoursValue') },
  { icon: Phone, label: t('location.whatsapp'), value: contact.whatsappDisplay, href: contact.whatsappUrl, external: true },
  { icon: Mail, label: t('location.email'), value: contact.email, href: `mailto:${contact.email}` },
  { icon: InstagramIcon, label: t('location.instagram'), value: contact.instagramHandle, href: contact.instagramUrl, external: true },
])

// MOBILE: alamat jadi kartu lebar, sisanya kartu kecil 2 kolom
const addressRow = computed(() => rows.value[0])
const gridRows = computed(() => rows.value.slice(1))

// pesan pembuka WhatsApp ikut bahasa yang dipilih
const whatsappChatUrl = computed(
  () => `${contact.whatsappUrl}?text=${encodeURIComponent(t('location.whatsappMessage'))}`,
)
</script>

<template>
  <section id="lokasi" class="py-18 md:py-28">
    <!-- ===================== DESKTOP (tidak diubah, hanya tampil >= md) ===================== -->
    <div class="wrap hidden items-center gap-16 md:grid md:grid-cols-2">
      <div v-reveal>
        <SectionHeading :eyebrow="t('location.eyebrow')">Somewhere in <em>Renon.</em></SectionHeading>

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
          <a :href="contact.mapsUrl" target="_blank" rel="noopener" class="btn btn-fill">{{ t('location.openMaps') }}</a>
          <a :href="whatsappChatUrl" target="_blank" rel="noopener" class="btn">{{ t('location.chatWhatsapp') }}</a>
        </div>
      </div>

      <div v-reveal>
        <a
          :href="contact.mapsUrl"
          target="_blank"
          rel="noopener"
          :aria-label="t('location.mapsAria')"
          class="group relative block aspect-[1.1] overflow-hidden border border-line transition-colors duration-300 hover:border-amber"
        >
          <PhotoCard
            :src="photos.bangunan"
            :alt="t('location.altBuilding')"
            position="55% 60%"
            class="absolute inset-0 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04]"
          />
        </a>
      </div>
    </div>

    <!-- ===================== MOBILE (hanya tampil < md): desain I ===================== -->
    <div v-reveal class="wrap md:hidden">
      <SectionHeading :eyebrow="t('location.eyebrow')">Somewhere in <em>Renon.</em></SectionHeading>

      <!-- Foto + chip Maps -->
      <a
        :href="contact.mapsUrl"
        target="_blank"
        rel="noopener"
        :aria-label="t('location.mapsAria')"
        class="relative mt-6 block h-[220px] overflow-hidden rounded-2xl border border-line"
      >
        <PhotoCard
          :src="photos.bangunan"
          :alt="t('location.altBuilding')"
          position="55% 60%"
          class="absolute inset-0"
        />
        <span
          class="absolute bottom-3 right-3 flex h-10 items-center rounded-full bg-amber px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1a0f0b]"
        >
          {{ t('location.openMaps') }}
        </span>
      </a>

      <!-- Alamat: kartu lebar -->
      <div class="mt-4 flex items-start gap-3.5 rounded-[14px] border border-line bg-night-soft p-4">
        <component :is="addressRow.icon" class="mt-px size-[22px] shrink-0 text-amber" :stroke-width="1.6" />
        <div class="min-w-0">
          <b class="block text-sm font-medium text-cream">{{ addressRow.label }}</b>
          <span class="mt-0.5 block text-[13px] leading-snug text-muted">{{ addressRow.value }}</span>
        </div>
      </div>

      <!-- Jam buka, WhatsApp, Email, Instagram: kartu 2 kolom -->
      <ul class="mt-3 grid grid-cols-2 gap-3">
        <li v-for="row in gridRows" :key="row.label" class="min-w-0">
          <component
            :is="row.href ? 'a' : 'div'"
            v-bind="row.href ? { href: row.href, target: row.external ? '_blank' : undefined, rel: 'noopener' } : {}"
            class="block h-full rounded-[14px] border border-line bg-night-soft p-4 transition-colors active:border-amber"
          >
            <component :is="row.icon" class="size-[22px] text-amber" :stroke-width="1.6" />
            <b class="mt-3 block text-sm font-medium text-cream">{{ row.label }}</b>
            <span class="mt-0.5 block text-[13px] leading-snug text-muted [overflow-wrap:anywhere]">{{ row.value }}</span>
          </component>
        </li>
      </ul>

      <!-- Tombol berdampingan -->
      <div class="mt-5 flex gap-3">
        <a
          :href="contact.mapsUrl"
          target="_blank"
          rel="noopener"
          class="btn btn-fill flex-1 justify-center whitespace-nowrap px-2 text-[11px]"
        >
          {{ t('location.openMaps') }}
        </a>
        <a
          :href="whatsappChatUrl"
          target="_blank"
          rel="noopener"
          class="btn flex-1 justify-center whitespace-nowrap px-2 text-[11px]"
        >
          {{ t('location.chatWhatsapp') }}
        </a>
      </div>
    </div>
  </section>
</template>