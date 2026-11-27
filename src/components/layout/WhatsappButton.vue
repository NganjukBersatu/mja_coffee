<script setup lang="ts">
import { Phone } from 'lucide-vue-next'
import { contact } from '@/data/site'
</script>

<template>
  <a
    :href="contact.whatsappChatUrl"
    target="_blank"
    rel="noopener"
    aria-label="Chat WhatsApp"
    class="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-amber text-on-amber shadow-[0_10px_30px_rgba(0,0,0,.45)] transition duration-300 hover:scale-[1.08] hover:bg-cream"
  >
    <Phone class="size-6" :stroke-width="1.6" />
  </a>
</template>