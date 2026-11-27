<script setup lang="ts">
import { computed } from 'vue'
import type { MenuItem } from '@/types'

const props = defineProps<{ item: MenuItem }>()

const price = computed<string>(() =>
  props.item.price === null
    ? 'Rp —'
    : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(props.item.price),
)
</script>

<template>
  <div class="group border-b border-line py-[22px] transition-[padding] duration-300 hover:pl-2.5">
    <div class="flex items-baseline gap-3">
      <h3 class="font-serif text-[26px] font-medium leading-[1.05] transition-colors group-hover:text-amber">{{ item.name }}</h3>
      <i class="flex-1 -translate-y-[5px] border-b border-dotted border-muted/50" aria-hidden="true" />
      <em class="not-italic text-amber">{{ price }}</em>
    </div>
    <p class="mt-1 text-sm text-muted">{{ item.description }}</p>
  </div>
</template>