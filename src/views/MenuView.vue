<script setup lang="ts">
import { computed, ref } from 'vue'
import MenuItemRow from '@/components/menu/MenuItemRow.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import { vReveal } from '@/directives/reveal'
import { menuCategories } from '@/data/menu'
import menuVideo from '@/assets/fotomenu/vidiomenumja.mp4'
import menuPoster from '@/assets/fotomenu/makanan.jpg'
import type { MenuCategoryKey } from '@/types'

const activeKey = ref<MenuCategoryKey>('kopi')
const activeCategory = computed(() => menuCategories.find((category) => category.key === activeKey.value))
</script>

<template>
  <!-- JUDUL -->
  <section class="border-b border-line pb-10 pt-16 text-center md:pb-14 md:pt-24">
    <div v-reveal class="wrap">
      <p class="mb-4 text-xs uppercase tracking-[.32em] text-amber">02 — Menu Kami</p>
      <h1 class="tron-title font-serif text-[44px] leading-[1.02] md:text-[76px]">
        Favorite <em class="text-amber">therapy.</em>
      </h1>
      <p class="mx-auto mt-4 max-w-[440px] text-sm text-muted md:text-base">
        Pilih kategori untuk melihat menu.
      </p>
      <div class="tron-line mx-auto mt-8 h-px w-40" />
    </div>
  </section>

  <!-- TAB KATEGORI (menempel di bawah navbar) -->
  <div class="sticky top-[76px] z-10 border-b border-line bg-night/90 backdrop-blur-md md:top-[92px]">
    <div
      class="wrap flex gap-2.5 overflow-x-auto py-4 md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
    >
      <button
        v-for="category in menuCategories"
        :key="category.key"
        type="button"
        role="tab"
        :aria-selected="activeKey === category.key"
        class="shrink-0 cursor-pointer rounded-full border px-[22px] py-[10px] text-[12px] uppercase tracking-[.14em] transition-all duration-200 md:px-[26px] md:text-[13px]"
        :class="
          activeKey === category.key
            ? 'border-amber bg-amber text-on-amber shadow-[0_0_18px_rgba(224,150,60,.45)]'
            : 'border-line text-muted hover:border-amber hover:text-amber'
        "
        @click="activeKey = category.key"
      >
        {{ category.label }}
      </button>
    </div>
  </div>

  <!-- DAFTAR MENU + VIDEO STICKY -->
  <section class="py-12 md:py-16">
    <div class="wrap">
      <div class="mx-auto grid max-w-[1040px] items-start gap-10 md:grid-cols-[1fr_320px] md:gap-14">
        <!-- Video: di HP tampil di atas, di desktop menempel di kanan -->
        <aside class="order-first md:order-last md:sticky md:top-[190px]">
          <div class="tron-frame relative overflow-hidden border border-amber/50 h-[220px] md:h-[min(560px,calc(100vh-230px))]">
            <video
              :src="menuVideo"
              :poster="menuPoster"
              autoplay
              muted
              loop
              playsinline
              preload="auto"
              class="absolute inset-0 size-full object-cover"
            />
            <div class="absolute inset-0 bg-night/25" />
            <div class="tron-scan pointer-events-none absolute inset-x-0 h-px" />
            <span class="tron-corner left-2 top-2 border-l-2 border-t-2" />
            <span class="tron-corner right-2 top-2 border-r-2 border-t-2" />
            <span class="tron-corner bottom-2 left-2 border-b-2 border-l-2" />
            <span class="tron-corner bottom-2 right-2 border-b-2 border-r-2" />
          </div>
        </aside>

        <!-- Daftar menu -->
        <Transition name="menu-fade" mode="out-in">
          <div v-if="activeCategory" :key="activeCategory.key" role="tabpanel">
            <div class="mb-6 flex items-end justify-between gap-4 border-b border-amber/40 pb-4">
              <h2 class="font-serif text-[34px] leading-none md:text-[44px]">
                {{ activeCategory.label }}
              </h2>
              <span class="text-xs uppercase tracking-[.2em] text-muted">
                {{ activeCategory.items.length }} menu
              </span>
            </div>

            <PhotoCard
              v-if="activeCategory.photo"
              :src="activeCategory.photo.src"
              :alt="activeCategory.photo.alt"
              :position="activeCategory.photo.position"
              class="mb-8 h-[200px] border border-line md:h-[240px]"
            />

            <MenuItemRow v-for="item in activeCategory.items" :key="item.name" :item="item" />
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tron-title {
  text-shadow:
    0 0 14px rgba(240, 160, 70, 0.5),
    0 0 42px rgba(240, 160, 70, 0.3);
}

.tron-line {
  background: linear-gradient(90deg, transparent, rgba(255, 190, 100, 0.95), transparent);
  box-shadow: 0 0 14px 2px rgba(240, 160, 70, 0.6);
}

.tron-frame {
  box-shadow:
    0 0 24px rgba(240, 160, 70, 0.25),
    inset 0 0 28px rgba(240, 160, 70, 0.12);
}

.tron-scan {
  top: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 190, 100, 0.95), transparent);
  box-shadow: 0 0 14px 2px rgba(240, 160, 70, 0.7);
  animation: tron-scan 5s linear infinite;
}

.tron-corner {
  position: absolute;
  width: 22px;
  height: 22px;
  border-color: rgba(240, 160, 70, 0.95);
  filter: drop-shadow(0 0 5px rgba(240, 160, 70, 0.8));
}

@keyframes tron-scan {
  from { top: 0; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  to { top: 100%; opacity: 0; }
}

.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (prefers-reduced-motion: reduce) {
  .tron-scan {
    animation: none;
  }
}
</style>