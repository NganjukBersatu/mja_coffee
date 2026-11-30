<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import MenuItemRow from '@/components/menu/MenuItemRow.vue'
import PhotoCard from '@/components/ui/PhotoCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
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

      <div
        v-if="activeCategory"
        :key="activeCategory.key"
        role="tabpanel"
        class="mx-auto grid max-w-[960px] md:grid-cols-2 md:gap-x-16"
      >
        <PhotoCard
          v-if="activeCategory.photo"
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