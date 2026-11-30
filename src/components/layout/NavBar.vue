<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import MjaLogo from '@/components/ui/MjaLogo.vue'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'
import { navLinks } from '@/data/site'

const { t } = useI18n()
const route = useRoute()
const isOpen = ref<boolean>(false)

// hanya link tanpa hash yang diberi status aktif
const isActive = (to: string): boolean => !to.includes('#') && route.path === to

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

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-line bg-night/90 backdrop-blur-md">
    <div class="wrap flex h-[76px] items-center justify-between md:h-[92px]">
      <!-- logo di kiri -->
      <RouterLink to="/" aria-label="MJA Coffee" class="shrink-0">
        <MjaLogo class="h-[32px] w-auto text-cream md:h-[36px]" />
      </RouterLink>

      <!-- semua menu di kanan (desktop) -->
      <ul class="hidden items-center gap-8.5 text-xs uppercase tracking-[.22em] md:flex">
        <li v-for="link in navLinks" :key="link.to">
          <RouterLink :to="link.to" class="nav-link" :class="{ 'text-cream after:w-full': isActive(link.to) }">
            {{ navLabel(link) }}
          </RouterLink>
        </li>
        <li>
          <LanguageSwitcher />
        </li>
        <li>
          <RouterLink to="/#lokasi" class="btn px-[22px] py-[11px] text-[11px]">{{ t('nav.visit') }}</RouterLink>
        </li>
      </ul>

      <!-- mobile: pilihan bahasa langsung terlihat di bar atas, di samping tombol menu -->
      <div class="flex items-center gap-4 md:hidden">
        <LanguageSwitcher />
        <button
          type="button"
          class="cursor-pointer text-cream"
          :aria-expanded="isOpen"
          :aria-label="isOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          @click="isOpen = !isOpen"
        >
          <X v-if="isOpen" class="size-[26px]" :stroke-width="1.6" />
          <Menu v-else class="size-[26px]" :stroke-width="1.6" />
        </button>
      </div>
    </div>

    <nav v-show="isOpen" class="grid border-b border-line bg-night md:hidden" :aria-label="t('nav.navAria')">
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="border-t border-line px-6 py-[18px] text-[13px] uppercase tracking-[.2em] text-muted hover:text-amber"
      >
        {{ navLabel(link) }}
      </RouterLink>
    </nav>
  </header>
</template>