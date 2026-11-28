<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Phone } from 'lucide-vue-next'
import { contact } from '@/data/site'

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > window.innerHeight * 0.6
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <a
    :href="contact.whatsappChatUrl"
    target="_blank"
    rel="noopener"
    aria-label="Chat WhatsApp"
    class="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-amber text-on-amber shadow-[0_10px_30px_rgba(0,0,0,.45)] transition duration-300 hover:scale-[1.08] hover:bg-cream"
    :class="visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'"
  >
    <Phone class="size-6" :stroke-width="1.6" />
  </a>
</template>