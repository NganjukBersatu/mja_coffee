<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from '@/components/layout/NavBar.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import WhatsappButton from '@/components/layout/WhatsappButton.vue'
</script>

<template>
  <NavBar />
  <main id="top">
    <RouterView />
  </main>
  <SiteFooter />
  <WhatsappButton />
</template>