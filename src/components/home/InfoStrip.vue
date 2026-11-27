<script setup lang="ts">
import { stripItems } from '@/data/site'
</script>

<template>
  <div class="grid border-y border-line bg-night-soft md:grid-cols-3">
    <div
      v-for="(item, index) in stripItems"
      :key="item.title"
      class="flex items-center justify-start gap-3.5 px-6 py-5 text-[13px] tracking-[.08em] text-muted sm:justify-center sm:px-4 md:py-[26px]"
      :class="index > 0 ? 'border-t border-line md:border-l md:border-t-0' : ''"
    >
      <component :is="item.icon" class="size-[22px] shrink-0 text-amber" :stroke-width="1.6" />
      <span>
        <b class="block font-medium text-cream">{{ item.title }}</b>
        {{ item.text }}
      </span>
    </div>
  </div>
</template>