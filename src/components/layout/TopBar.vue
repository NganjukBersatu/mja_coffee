<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import InstagramIcon from '@/components/ui/InstagramIcon.vue'
import { contact } from '@/data/site'
</script>

<template>
  <!-- max-md:hidden = bar disembunyikan di mobile saja; desktop tidak berubah -->
  <div class="bg-wine py-[9px] text-xs uppercase tracking-[.14em] max-md:hidden">
    <div class="wrap flex flex-wrap justify-center gap-4 md:justify-between">
      <span class="flex items-center gap-2"><MapPin class="size-[18px]" :stroke-width="1.6" />{{ contact.addressShort }}</span>
      <span class="flex items-center gap-2"><InstagramIcon class="size-[18px]" />{{ contact.instagramHandle }}</span>
    </div>
  </div>
</template>