<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import MenuItemRow from '@/components/menu/MenuItemRow.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import { vReveal } from '@/directives/reveal'
import { menuCategories, localizeItem } from '@/data/menu'
import { msgKey } from '@/i18n'
import type { MenuCategoryKey } from '@/types'

const { t, locale } = useI18n()

const activeKey = ref<MenuCategoryKey>('kopi')
const activeCategory = computed(() => menuCategories.find((category) => category.key === activeKey.value))

// nama & deskripsi menu mengikuti bahasa yang aktif
const localizedItems = computed(
  () => activeCategory.value?.items.map((item) => localizeItem(item, locale.value)) ?? [],
)
</script>

<template>
  <section class="py-18 md:py-28">
    <div class="wrap">
      <SectionHeading v-reveal centered :eyebrow="t('menu.eyebrow')">
        Favorite <em>therapy.</em>
        <template #description>{{ t('menu.description') }}</template>
      </SectionHeading>

      <div class="mb-12 flex flex-wrap justify-center gap-2.5" role="tablist">
        <button
          v-for="category in menuCategories"
          :key="category.key"
          type="button"
          role="tab"
          :aria-selected="activeKey === category.key"
          class="cursor-pointer rounded-full border px-[26px] py-[11px] text-[13px] uppercase tracking-[.14em] transition-colors duration-200"
          :class="
            activeKey === category.key
              ? 'border-amber bg-amber text-on-amber'
              : 'border-line text-muted hover:border-amber hover:bg-amber hover:text-on-amber'
          "
          @click="activeKey = category.key"
        >
          {{ t(`menu.categories.${msgKey(category.key)}`) }}
        </button>
      </div>
    </div>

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
      </button>
        <PhotoCard
          v-if="activeCategory?.photo"
          :src="activeCategory.photo.src"
          :alt="activeCategory.photo.alt"
          :position="activeCategory.photo.position"
          class="order-first min-h-[280px] border border-line md:order-none md:col-start-2 md:row-span-4 md:row-start-1 md:min-h-[340px]"
        />
        <MenuItemRow v-for="item in localizedItems" :key="item.nameEn" :item="item" />
      </div>

      <p class="mt-9 text-center text-xs opacity-60">{{ t('menu.note') }}</p>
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