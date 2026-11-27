<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Coffee } from 'lucide-vue-next'
</script>

<template>
  <section
    class="hero-bg grain relative grid min-h-[calc(100vh-120px)] place-items-center overflow-hidden text-center before:absolute before:inset-0 before:backdrop-blur-[34px] before:content-['']"
  >
    <div class="relative px-6 py-16">
      <p class="eyebrow rise text-amber">Makmur Jaya Abadi · Renon, Bali</p>
      <h1
        class="rise my-5 font-serif text-[clamp(56px,10vw,132px)] font-medium italic leading-[1.05]"
        style="--d: 0.15s"
      >
        Bali Street <em class="text-amber">Kalcer.</em>
      </h1>
      <p class="rise mx-auto max-w-[480px] text-[17px] text-muted" style="--d: 0.35s">
        Kopi yang pelan, obrolan yang panjang, dan malam yang terasa seperti film. Somewhere in Bali.
      </p>
      <div class="rise mt-9 flex flex-wrap justify-center gap-3.5" style="--d: 0.55s">
        <RouterLink to="/menu" class="btn btn-fill">Lihat Menu</RouterLink>
        <RouterLink to="/#lokasi" class="btn">Temukan Kami</RouterLink>
      </div>
    </div>

    <div
      class="fade-in absolute bottom-[12%] right-[7%] hidden size-32 md:block"
      style="--d: 0.9s"
      aria-hidden="true"
    >
      <svg class="size-full animate-badge-spin motion-reduce:animate-none" viewBox="0 0 120 120">
        <defs>
          <path id="badge-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text class="fill-amber font-sans text-[9px] tracking-[2px]">
          <textPath href="#badge-ring" textLength="285" lengthAdjust="spacing">
            BALI STREET KALCER • RENON • DENPASAR •
          </textPath>
        </text>
      </svg>
      <Coffee class="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 text-amber" :stroke-width="1.4" />
    </div>
  </section>
</template>