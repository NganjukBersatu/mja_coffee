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
const heading = 'mb-5 text-xs font-medium uppercase tracking-[.26em] text-amber'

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
  <footer class="relative overflow-hidden border-t border-line bg-footer pb-7 pt-20">
    <MjaLogo class="pointer-events-none absolute bottom-[-40px] left-1/2 h-auto w-[min(860px,92%)] -translate-x-1/2 text-cream opacity-[.045]" />

    <div class="wrap relative">
      <div class="grid gap-12 md:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
        <div v-reveal>
          <MjaLogo class="h-11 w-auto text-cream" />
          <p class="mt-[18px] max-w-[300px] text-sm text-muted">
            {{ t('footer.tagline', { company: contact.company }) }}
          </p>
          <div class="mt-[22px] flex gap-3">
            <a
              :href="contact.instagramUrl"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              class="grid size-[42px] place-items-center rounded-full border border-line transition-colors hover:bg-amber hover:text-on-amber"
            >
              <InstagramIcon class="size-[18px]" />
            </a>
            <a
              :href="contact.tiktokUrl"
              target="_blank"
              rel="noopener"
              aria-label="TikTok"
              class="grid size-[42px] place-items-center rounded-full border border-line transition-colors hover:bg-amber hover:text-on-amber"
            >
              <TiktokIcon class="size-[18px]" />
            </a>
          </div>
        </div>

        <div v-reveal>
          <h4 :class="heading">{{ t('footer.explore') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink :to="link.to" class="transition-colors hover:text-amber">{{ navLabel(link) }}</RouterLink>
            </li>
          </ul>
        </div>

        <div v-reveal>
          <h4 :class="heading">{{ t('footer.contact') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted">
            <li>{{ contact.street }}</li>
            <li>{{ contact.cityLine }}</li>
            <li>
              <a :href="contact.whatsappUrl" target="_blank" rel="noopener" class="transition-colors hover:text-amber">
                WhatsApp {{ contact.whatsappDisplay }}
              </a>
            </li>
            <li>
              <a :href="`mailto:${contact.email}`" class="transition-colors hover:text-amber">{{ contact.email }}</a>
            </li>
            <li>Instagram {{ contact.instagramHandle }}</li>
            <li>TikTok {{ contact.tiktokHandle }}</li>
          </ul>
        </div>

        <div v-reveal>
          <h4 :class="heading">{{ t('footer.hours') }}</h4>
          <ul class="grid gap-2.5 text-sm text-muted">
            <li>{{ t('footer.openDays') }}</li>
            <li>{{ t('location.hoursValue') }}</li>
          </ul>
        </div>
      </div>

      <div class="mt-16 flex flex-wrap justify-between gap-2 border-t border-line pt-6 text-xs text-muted">
        <span>© {{ year }} {{ contact.company }}. All rights reserved.</span>
        <span>Somewhere in Bali.</span>
      </div>
    </div>
  </footer>
</template>