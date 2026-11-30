import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'
import './assets/style.css'

const app = createApp(App)
app.use(router)
app.use(i18n)

// tunggu halaman pertama selesai dimuat, baru tampilkan aplikasi
router.isReady().then(() => app.mount('#app'))