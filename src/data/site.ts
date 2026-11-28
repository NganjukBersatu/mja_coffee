import { Coffee, Heart, MapPin } from 'lucide-vue-next'
import type { ContactInfo, NavLink, StripItem } from '@/types'

const whatsappUrl = 'https://wa.me/6281222213055'

export const contact: ContactInfo = {
  company: 'Makmur Jaya Abadi',
  addressShort: 'Jl. Tukad Badung 101, Renon, Denpasar',
  addressFull: 'Jalan Tukad Badung 101, Denpasar, Bali 80266',
  street: 'Jl. Tukad Badung 101',
  cityLine: 'Renon, Denpasar, Bali 80266',
  openDays: 'Senin – Minggu',
  hours: 'Setiap hari · 08.00–24.00',
  whatsappDisplay: '0812-2221-3055',
  whatsappUrl,
  whatsappChatUrl: `${whatsappUrl}?text=${encodeURIComponent('Halo MJA Coffee')}`,
  email: 'mjacoffe.bali@gmail.com',
  instagramHandle: '@mjacoffee.bali',
  instagramUrl: 'https://www.instagram.com/mjacoffee.bali/',
  tiktokHandle: '@mjacoffee.bali',
  tiktokUrl: 'https://www.tiktok.com/@mjacoffee.bali',
  mapsUrl: 'https://maps.app.goo.gl/t8eMasbo2wU8ABjv9',
}

export const navLinks: NavLink[] = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/#tentang' },
  { label: 'Menu', to: '/menu' },
  { label: 'Galeri', to: '/#galeri' },
  { label: 'Lokasi', to: '/#lokasi' },
]

export const stripItems: StripItem[] = [
  { title: 'Kopi Pilihan', text: 'Diseduh dengan sepenuh hati', icon: Coffee },
  { title: 'Renon, Denpasar', text: 'Jl. Tukad Badung 101', icon: MapPin },
  { title: 'My Kind of People', text: 'Tempat berkumpul favorit', icon: Heart },
]

export const marqueePhrases: string[] = [
  'Elegance is elimination.',
  'Favorite therapy.',
  'Shoot the breeze.',
  'My kind of people.',
  'Somewhere in Bali.',
]