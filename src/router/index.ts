import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: 'MJA Coffee — Bali Street Kalcer' },
    },
    // Halaman menu dimatikan sementara. Untuk mengaktifkan lagi, hapus tanda komentar.
    // Selama dimatikan, /menu otomatis diarahkan ke beranda oleh route di bawah.
    // {
    //   path: '/menu',
    //   name: 'menu',
    //   component: () => import('@/views/MenuView.vue'),
    //   meta: { title: 'Menu — MJA Coffee' },
    // },
    // alamat yang tidak dikenal kembali ke beranda, bukan halaman kosong
    { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
  ],
  scrollBehavior(to, from, savedPosition) {
    // link #hash: scroll halus, hanya kalau elemennya memang ada di halaman
    if (to.hash && document.querySelector(to.hash)) {
      return { el: to.hash, top: 100, behavior: 'smooth' }
    }
    // tombol back/forward: kembali ke posisi tadi (bukan saat refresh)
    if (savedPosition && from !== START_LOCATION) {
      return { ...savedPosition, behavior: 'instant' }
    }
    // refresh, buka pertama kali, atau pindah halaman: mulai dari atas
    return { top: 0, behavior: 'instant' }
  },
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router