<script setup lang="ts">
withDefaults(
  defineProps<{
    src: string
    alt: string
    caption?: string | undefined
    position?: string | undefined
    video?: string | undefined
    /** true = tanpa filter sepia dan grain (untuk foto Instagram) */
    raw?: boolean
  }>(),
  { position: 'center', raw: false },
)
</script>

<template>
  <figure class="photo" :class="{ grain: !raw }">
    <video
      v-if="video"
      :src="video"
      :poster="src"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      class="absolute inset-0 size-full object-cover"
      :class="raw ? '' : 'sepia-[.28] saturate-[1.1] contrast-[1.05] brightness-[.92]'"
      :style="{ objectPosition: position }"
    />
    <img
      v-else
      :src="src"
      :alt="alt"
      loading="lazy"
      class="absolute inset-0 size-full object-cover"
      :class="raw ? '' : 'sepia-[.28] saturate-[1.1] contrast-[1.05] brightness-[.92]'"
      :style="{ objectPosition: position }"
    />
    <div v-if="caption" class="absolute inset-0 z-[1] bg-linear-to-b from-transparent from-45% to-black/70" />
    <figcaption
      v-if="caption"
      class="absolute inset-0 z-[2] flex items-end p-[18px] font-serif text-[22px] italic text-cream [text-shadow:0_2px_14px_rgba(0,0,0,.7)]"
    >
      {{ caption }}
    </figcaption>
    <slot />
  </figure>
</template>