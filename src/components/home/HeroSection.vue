<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import heroPhoto from '@/assets/foto/hero.webp'
import heroMobilePhoto from '@/assets/foto/hero-mobile.webp'

const { t } = useI18n()
</script>

<template>
  <!--
    Mobile: section jadi kolom penuh. Baris lokasi (eyebrow) menempel di atas
    (tepat di bawah navbar), sisanya (judul, deskripsi, tombol) turun ke bawah
    lewat mb-auto pada eyebrow.
  -->
  <section
    class="relative flex min-h-[calc(100vh-120px)] items-center overflow-hidden bg-night py-[70px] text-cream max-md:min-h-[calc(100svh-62px)] max-md:flex-col max-md:items-stretch max-md:pb-14 max-md:pt-6"
  >
    <!--
      Foto latar.
      Desktop: versi blur untuk suasana + versi tajam yang hanya terlihat di area orangnya.
      Mobile: memakai foto khusus (hero-mobile.webp) dengan tinggi sendiri di bagian atas,
      lalu memudar ke warna latar supaya teks di bawahnya tetap terbaca.
    -->
    <div class="hero-photo pointer-events-none absolute inset-0" aria-hidden="true">
      <img :src="heroPhoto" alt="" class="hero-photo-blur absolute inset-0 size-full object-cover max-md:hidden" />
      <img :src="heroPhoto" alt="" class="hero-photo-sharp absolute inset-0 size-full object-cover max-md:hidden" />
      <img :src="heroMobilePhoto" alt="" class="hero-photo-mobile absolute inset-0 size-full object-cover md:hidden" />
    </div>

    <div class="wrap relative z-[2] w-full max-md:flex max-md:min-w-0 max-md:flex-1 max-md:flex-col">
      <!-- max-md:contents: di mobile anak-anaknya jadi item langsung dari .wrap -->
      <div class="max-w-[900px] max-md:contents">
        <p class="eyebrow rise text-amber max-md:mb-auto max-md:max-w-full max-md:whitespace-normal max-md:leading-[1.7]">
          Makmur Jaya Abadi · Renon, Bali
        </p>
        <h1
          class="rise my-[18px] font-serif text-[clamp(52px,7.5vw,104px)] font-medium italic leading-[.98] max-md:max-w-full max-md:text-[clamp(40px,12vw,56px)]"
          style="--d: 0.15s"
        >
          Bali Street <em class="text-amber">Kalcer.</em>
        </h1>
        <p
          class="rise mb-[30px] max-w-[470px] leading-[1.75] text-muted max-md:mb-6 max-md:max-w-full max-md:text-[15px] max-md:leading-[1.65]"
          style="--d: 0.35s"
        >
          {{ t('hero.subtitle') }}
        </p>

        <div class="rise flex flex-wrap gap-3" style="--d: 0.55s">
          <!-- tombol menu dimatikan sementara (halaman /menu nonaktif). Ganti false jadi true untuk mengaktifkan lagi. -->
          <RouterLink v-if="false" to="/menu" class="btn btn-fill">{{ t('hero.ctaMenu') }}</RouterLink>
          <RouterLink to="/#lokasi" class="btn">{{ t('hero.ctaFind') }}</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* titik fokus foto: posisi orang di dalam foto (kiri-kanan, atas-bawah) */
.hero-photo img {
  object-position: 74% 40%;
}

/* titik fokus foto khusus mobile (atur sesuai posisi orang di hero-mobile.webp) */
.hero-photo .hero-photo-mobile {
  object-position: center 20%;
}

/* versi blur: latar yang lembut dan agak gelap */
.hero-photo-blur {
  filter: blur(10px) brightness(0.7) saturate(1.1);
  transform: scale(1.06);
}

/* versi tajam: hanya area orang yang terlihat jelas (desktop) */
@media (min-width: 768px) {
  .hero-photo-sharp {
    -webkit-mask-image: radial-gradient(ellipse 27% 85% at 73% 55%, #000 55%, transparent 100%);
    mask-image: radial-gradient(ellipse 27% 85% at 73% 55%, #000 55%, transparent 100%);
  }
}

/* gradasi gelap (warna latar hero) supaya foto menyatu dan teks tetap terbaca */
.hero-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      var(--color-night) 0%,
      color-mix(in srgb, var(--color-night) 80%, transparent) 25%,
      transparent 58%
    ),
    linear-gradient(0deg, color-mix(in srgb, var(--color-night) 80%, transparent), transparent 30%),
    linear-gradient(180deg, color-mix(in srgb, var(--color-night) 60%, transparent), transparent 25%);
}

/* mobile: foto menempel di atas dengan tinggi sendiri, lalu memudar ke warna latar */
@media (max-width: 767px) {
  .hero-photo {
    inset: 0 0 auto 0;
    height: 52svh;
    opacity: 0.75;
  }
  .hero-photo::after {
    background: linear-gradient(
      0deg,
      var(--color-night) 0%,
      color-mix(in srgb, var(--color-night) 70%, transparent) 20%,
      transparent 55%,
      color-mix(in srgb, var(--color-night) 50%, transparent) 100%
    );
  }
}
</style>