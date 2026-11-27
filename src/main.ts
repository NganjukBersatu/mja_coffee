import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/style.css'

const app = createApp(App)
app.use(router)

// tunggu halaman pertama selesai dimuat, baru tampilkan aplikasi
router.isReady().then(() => app.mount('#app'))