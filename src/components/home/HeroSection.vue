<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Coffee, MapPin } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <!--
    Semua class desktop di bawah ini SAMA PERSIS dengan kode asli.
    Perubahan mobile hanya ditambahkan lewat varian `max-md:` (aktif di bawah 768px),
    jadi tidak ada satu pun properti desktop yang ditimpa.
  -->
  <section
    class="hero-bg grain relative grid min-h-[calc(100vh-120px)] place-items-center overflow-hidden text-center before:absolute before:inset-0 before:backdrop-blur-[34px] before:content-[''] max-md:flex max-md:min-h-[calc(100svh-62px)] max-md:flex-col max-md:items-stretch max-md:justify-between max-md:text-left"
  >
    <!-- MOBILE ONLY: pill di atas -->
    <div class="relative px-6 pb-10 pt-5 md:hidden">
      <span
        class="inline-flex min-h-8 items-center gap-2 rounded-full border border-amber/50 bg-black/40 px-3.5 text-[11px] font-medium uppercase tracking-[1.8px] text-amber"
      >
        <span class="size-1.5 rounded-full bg-amber" aria-hidden="true"></span>
        Somewhere in Bali
      </span>
    </div>

    <div class="relative px-6 py-16 max-md:pb-7 max-md:pt-0">
      <p class="eyebrow rise text-amber">Makmur Jaya Abadi · Renon, Bali</p>
      <h1
        class="rise my-5 font-serif text-[clamp(56px,10vw,132px)] font-medium italic leading-[1.05] max-md:mb-4 max-md:mt-3 max-md:text-[64px] max-md:leading-[0.95]"
        style="--d: 0.15s"
      >
        Bali<br class="md:hidden" /> Street<br class="md:hidden" /> <em class="text-amber">Kalcer.</em>
      </h1>
      <p
        class="rise mx-auto max-w-[480px] text-[17px] text-muted max-md:mx-0 max-md:max-w-[300px] max-md:text-[15px] max-md:leading-[1.6]"
        style="--d: 0.35s"
      >
        {{ t('hero.subtitle') }}<span class="max-md:hidden"> Somewhere in Bali.</span>
      </p>

      <!-- MOBILE ONLY: alamat singkat -->
      <p class="rise mt-4 flex items-center gap-2 text-[13px] text-muted md:hidden" style="--d: 0.45s">
        <MapPin class="size-4 shrink-0 text-amber" :stroke-width="1.6" aria-hidden="true" />
        Jl. Tukad Badung 101, Renon, Denpasar
      </p>

      <div
        class="rise mt-9 flex flex-wrap justify-center gap-3.5 max-md:mt-6 max-md:flex-col max-md:flex-nowrap max-md:items-stretch max-md:gap-2.5"
        style="--d: 0.55s"
      >
        <RouterLink
          to="/menu"
          class="btn btn-fill max-md:min-h-[50px] max-md:justify-center max-md:text-center"
          >{{ t('hero.ctaMenu') }}</RouterLink
        >
        <RouterLink
          to="/#lokasi"
          class="btn max-md:min-h-[50px] max-md:justify-center max-md:text-center"
          >{{ t('hero.ctaFind') }}</RouterLink
        >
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