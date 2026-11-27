<script setup lang="ts">
import { marqueePhrases } from '@/data/site'
</script>

<template>
  <div class="overflow-hidden border-y border-line bg-wine py-[18px]" aria-hidden="true">
    <div
      class="flex w-max animate-marquee whitespace-nowrap font-serif text-[28px] italic text-cream will-change-transform motion-reduce:animate-none"
    >
      <div v-for="copy in 2" :key="copy" class="flex shrink-0 gap-11 pr-11">
        <template v-for="phrase in marqueePhrases" :key="phrase">
          <span>{{ phrase }}</span>
          <b class="font-normal not-italic text-amber">◆</b>
        </template>
      </div>
    </div>
  </div>
</template>