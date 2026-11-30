<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { stripItems } from '@/data/site'

const { t } = useI18n()
</script>

<template>
  <!--
    Mobile: 3 kolom sejajar ke samping, ikon di atas judul (rata tengah), tanpa deskripsi.
    Desktop (md ke atas): ikon di samping teks seperti semula.
  -->
  <div class="grid grid-cols-3 border-y border-line bg-night-soft">
    <div
      v-for="(item, index) in stripItems"
      :key="item.title"
      class="flex flex-col items-center gap-2 px-2 py-5 text-center text-[11px] leading-snug tracking-[.04em] text-muted md:flex-row md:justify-center md:gap-3.5 md:px-4 md:py-[26px] md:text-left md:text-[13px] md:tracking-[.08em]"
      :class="index > 0 ? 'border-l border-line' : ''"
    >
      <component :is="item.icon" class="size-[22px] shrink-0 text-amber" :stroke-width="1.6" />
      <span>
        <b class="block font-medium text-cream">{{ t(`strip.${index}.title`) }}</b>
        <span class="max-md:hidden">{{ t(`strip.${index}.text`) }}</span>
      </span>
    </div>
  </div>
</template>