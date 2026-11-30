<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import MjaLogo from '@/components/ui/MjaLogo.vue'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'
import { navLinks } from '@/data/site'

const { t } = useI18n()
const route = useRoute()
const isOpen = ref<boolean>(false)
const leftLinks = navLinks.slice(0, 3)
const rightLinks = navLinks.slice(3)

// id section yang sedang terlihat ('' = paling atas / Beranda)
const activeId = ref<string>('')

// ambil id dari link yang punya hash, contoh '/#galeri' -> 'galeri'
const sectionIds: string[] = navLinks
  .filter((link) => link.to.includes('#'))
  .map((link) => link.to.split('#')[1] ?? '')
  .filter(Boolean)

const OFFSET = 140 // jarak dari atas layar (tinggi navbar + sedikit ruang)

function updateActive(): void {
  if (route.path !== '/') {
    activeId.value = ''
    return
  }

  // kalau sudah mentok di bawah halaman, aktifkan section terakhir
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  if (atBottom && sectionIds.length) {
    activeId.value = sectionIds[sectionIds.length - 1] ?? ''
    return
  }

  let current = ''
  let closest = -Infinity
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.getBoundingClientRect().top
    if (top <= OFFSET && top > closest) {
      closest = top
      current = id
    }
  }
  activeId.value = current
}

const isActive = (to: string): boolean => {
  if (to.includes('#')) {
    const id = to.split('#')[1]
    return route.path === '/' && activeId.value === id
  }
  if (to === '/') return route.path === '/' && activeId.value === ''
  return route.path === to
}

const activeClass = 'text-cream after:w-full'

onMounted(() => {
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
  nextTick(updateActive)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', updateActive)
})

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
    nextTick(updateActive)
  },
)
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-line bg-night/90 backdrop-blur-md">
    <div class="wrap grid h-[76px] grid-cols-[48px_1fr_48px] items-center md:h-[92px] md:grid-cols-[1fr_auto_1fr]">
      <ul class="hidden gap-8.5 text-xs uppercase tracking-[.22em] md:flex">
        <li v-for="link in leftLinks" :key="link.to">
          <RouterLink :to="link.to" class="nav-link" :class="{ 'text-cream after:w-full': isActive(link.to) }">
            {{ navLabel(link) }}
          </RouterLink>
        </li>
      </ul>

      <RouterLink to="/" aria-label="MJA Coffee" class="col-start-2 justify-self-center md:col-auto">
        <MjaLogo class="h-[42px] w-auto text-cream md:h-[50px]" />
      </RouterLink>

      <ul class="hidden items-center justify-end gap-8.5 text-xs uppercase tracking-[.22em] md:flex">
        <li v-for="link in rightLinks" :key="link.to">
          <RouterLink :to="link.to" class="nav-link">{{ navLabel(link) }}</RouterLink>
        </li>
        <li>
          <LanguageSwitcher />
        </li>
        <li>
          <RouterLink to="/#lokasi" class="btn px-[22px] py-[11px] text-[11px]">{{ t('nav.visit') }}</RouterLink>
        </li>
      </ul>

      <button
        type="button"
        class="col-start-3 row-start-1 cursor-pointer justify-self-end text-cream md:hidden"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? t('nav.closeMenu') : t('nav.openMenu')"
        @click="isOpen = !isOpen"
      >
        <X v-if="isOpen" class="size-[26px]" :stroke-width="1.6" />
        <Menu v-else class="size-[26px]" :stroke-width="1.6" />
      </button>
    </div>

    <nav v-show="isOpen" class="grid border-b border-line bg-night md:hidden" :aria-label="t('nav.navAria')">
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="border-t border-line px-6 py-[18px] text-[13px] uppercase tracking-[.2em] hover:text-amber"
        :class="isActive(link.to) ? 'text-cream' : 'text-muted'"
      >
        {{ navLabel(link) }}
      </RouterLink>
      <!-- tombol bahasa untuk mobile -->
      <div class="border-t border-line px-6 py-[18px]">
        <LanguageSwitcher />
      </div>
    </nav>
  </header>
</template>