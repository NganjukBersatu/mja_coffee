<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import MjaLogo from '@/components/ui/MjaLogo.vue'
import InstagramIcon from '@/components/ui/InstagramIcon.vue'
import TiktokIcon from '@/components/ui/TiktokIcon.vue'
import { vReveal } from '@/directives/reveal'
import { contact, navLinks } from '@/data/site'

const { t } = useI18n()
const year = new Date().getFullYear()
const footerLinks = navLinks.filter((link) => link.to !== '/')
// mobile: jarak judul lebih rapat; desktop (md ke atas) sama seperti sebelumnya
const heading = 'mb-2.5 text-xs font-medium uppercase tracking-[.26em] text-amber md:mb-5'

// label menu diambil dari file terjemahan berdasarkan alamat link-nya
const navKeys: Record<string, string> = {
  '/': 'nav.home',
  '/#tentang': 'nav.about',
  '/menu': 'nav.menu',
  '/#galeri': 'nav.gallery',
  '/#lokasi': 'nav.location',
}
const navLabel = (link: { label: string; to: string }): string => {
  const key = navKeys[link.to]
  return key ? t(key) : link.label
}
</script>

<template>
  <!-- Logo besar transparan di bagian bawah sudah dihapus.
       pb-24 hanya di mobile supaya teks hak cipta tidak tertutup tombol telepon melayang. -->
  <footer class="relative overflow-hidden border-t border-line bg-footer pb-24 pt-12 md:pb-7 md:pt-20">
    <div class="wrap relative">
      <!-- Mobile: 2 kolom (Jelajahi | Jam Buka), Kontak lebar penuh. Desktop: 4 kolom seperti semula. -->
      <div class="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-[1.6fr_1fr_1.2fr_1fr] md:gap-12">
        <div v-reveal class="col-span-2 md:col-span-1">
          <MjaLogo class="h-9 w-auto text-cream md:h-11" />
          <p class="mt-4 max-w-[300px] text-sm text-muted md:mt-[18px]">
            {{ t('footer.tagline', { company: contact.company }) }}
          </p>
          <div class="mt-5 flex gap-3 md:mt-[22px]">
            <a
              :href="contact.instagramUrl"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              class="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-amber hover:text-on-amber md:size-[42px]"
            >
              <InstagramIcon class="size-[18px]" />
            </a>
            <a
              :href="contact.tiktokUrl"
              target="_blank"
              rel="noopener"
              aria-label="TikTok"
              class="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-amber hover:text-on-amber md:size-[42px]"
            >
              <TiktokIcon class="size-[18px]" />
            </a>
          </div>
        </div>

        <div v-reveal>
          <h4 :class="heading">{{ t('footer.explore') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted max-md:gap-0">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="transition-colors hover:text-amber max-md:flex max-md:min-h-10 max-md:items-center max-md:text-[15px]"
              >
                {{ navLabel(link) }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Kontak: di mobile dipindah ke paling bawah dan selebar layar -->
        <div v-reveal class="col-span-2 max-md:order-last md:col-span-1">
          <h4 :class="heading">{{ t('footer.contact') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted max-md:gap-0">
            <li class="max-md:flex max-md:min-h-9 max-md:items-center">{{ contact.street }}</li>
            <li class="max-md:flex max-md:min-h-9 max-md:items-center">{{ contact.cityLine }}</li>
            <li class="max-md:flex max-md:min-h-10 max-md:items-center">
              <a :href="contact.whatsappUrl" target="_blank" rel="noopener" class="transition-colors hover:text-amber">
                WhatsApp {{ contact.whatsappDisplay }}
              </a>
            </li>
            <li class="max-md:flex max-md:min-h-10 max-md:items-center">
              <a :href="`mailto:${contact.email}`" class="transition-colors hover:text-amber">{{ contact.email }}</a>
            </li>
            <li class="max-md:flex max-md:min-h-9 max-md:items-center">Instagram {{ contact.instagramHandle }}</li>
            <li class="max-md:flex max-md:min-h-9 max-md:items-center">TikTok {{ contact.tiktokHandle }}</li>
          </ul>
        </div>

        <div v-reveal>
          <h4 :class="heading">{{ t('footer.hours') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted max-md:gap-0">
            <li class="max-md:py-1.5">{{ t('footer.openDays') }}</li>
            <li class="max-md:py-1.5">{{ t('location.hoursValue') }}</li>
          </ul>
        </div>
      </div>

      <div
        class="mt-9 flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-xs text-muted max-md:flex-col max-md:gap-1 md:mt-16 md:pt-6"
      >
        <span>© {{ year }} {{ contact.company }}. All rights reserved.</span>
        <span>Somewhere in Bali.</span>
      </div>
    </div>
  </footer>
</template>