<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow: string
    tone?: 'dark' | 'light'
    centered?: boolean
  }>(),
  { tone: 'dark', centered: false },
)
</script>

<template>
  <div :class="centered ? 'mx-auto mb-12 max-w-[560px] text-center' : ''">
    <span class="eyebrow" :class="tone === 'light' ? 'text-copper' : 'text-amber'">{{ eyebrow }}</span>
    <h2
      class="mt-3 font-serif text-[clamp(36px,5vw,58px)] font-medium leading-[1.05]"
      :class="tone === 'light' ? '[&_em]:text-copper' : '[&_em]:text-amber'"
    >
      <slot />
    </h2>
    <p v-if="$slots.description" class="mt-3 text-muted"><slot name="description" /></p>
  </div>
</template>