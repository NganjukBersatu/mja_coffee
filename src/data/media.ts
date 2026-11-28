import bangunan from '@/assets/foto/bangunan.jpg'
import barista from '@/assets/foto/barista.jpg'
import igBaliStreetKalcer from '@/assets/foto/ig-1-bali-street-kalcer.jpg'
import igFavoriteTherapy from '@/assets/foto/ig-2-favorite-therapy.jpg'
import igShootTheBreeze from '@/assets/foto/ig-3-shoot-the-breeze.jpg'
import orang from '@/assets/foto/mja-banner-ai-46.jpg'
import makanan from '@/assets/foto/makanan.jpg'
import mesinEspresso from '@/assets/foto/mesin-espresso.jpg'
import cinematic from '@/assets/foto/vidiocinematicmja.mp4'
import type { GalleryItem, InstagramPost } from '@/types'

export const photos = { bangunan, barista, makanan, mesinEspresso } as const

export const galleryItems: GalleryItem[] = [
  { src: barista, alt: 'Barista MJA Coffee', caption: 'My kind of people.', position: 'center 30%', span: 'large' },
  { src: makanan, alt: 'Nasi ayam sambal', caption: 'Favorite therapy.', position: 'center 40%' },
  { src: bangunan, alt: 'Bangunan MJA Coffee', caption: 'Renon, Denpasar', position: '60% 50%' },
  { src: orang, alt: 'Barista dan mesin espresso', caption: 'Culture.', position: '50% 64%', span: 'wide' },
  {
    src: mesinEspresso,
    video: cinematic,
    alt: 'Video cinematic MJA Coffee',
    caption: 'Behind the bar.',
    position: 'center',
    span: 'full',
  },
]

export const instagramPosts: InstagramPost[] = [
  { src: igBaliStreetKalcer, alt: 'Postingan MJA: Bali Street Kalcer' },
  { src: igFavoriteTherapy, alt: 'Postingan MJA: favorite therapy' },
  { src: igShootTheBreeze, alt: 'Postingan MJA: shoot the breeze' },
]