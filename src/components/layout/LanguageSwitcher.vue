```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setLocale, SUPPORTED_LOCALES } from '@/i18n'

const { locale, t } = useI18n()
</script>

<template>
  <div class="flex items-center gap-1.5 text-xs tracking-[.2em]" role="group" :aria-label="t('lang.label')">
    <template v-for="(code, index) in SUPPORTED_LOCALES" :key="code">
      <span v-if="index > 0" class="text-muted/50" aria-hidden="true">/</span>
      <button
        type="button"
        class="cursor-pointer border-b px-0.5 py-1 uppercase transition-colors duration-200"
        :class="locale === code ? 'border-amber text-amber' : 'border-transparent text-muted hover:text-cream'"
        :aria-pressed="locale === code"
        @click="setLocale(code)"
      >
        {{ code }}
      </button>
    </template>
  </div>
</template>
