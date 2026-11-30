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
import kind from '@/assets/galery/my-kind-people.jpg'
import Goat from '@/assets/galery/goat.jpg'
import Vamp from '@/assets/galery/vamp.jpg'
import therapy from '@/assets/galery/therapy.jpg'
import Kinship from '@/assets/galery/kinship.jpg'

export const photos = { bangunan, barista, makanan, mesinEspresso } as const

export const galleryItems: GalleryItem[] = [
  { src: kind, alt: 'Dua teman mengobrol di MJA Coffee', caption: 'My kind of people.', position: 'center', span: 'large' },
  { src: makanan, alt: 'Nasi ayam sambal', caption: 'Favorite therapy.', position: 'center 40%' },
  { src: barista, alt: 'Barista MJA Coffee', caption: 'Behind the bar.', position: 'center 38%' },

  // Baris 4 foto bergaya feed IG
  { src: Goat, alt: 'Teman-teman mengobrol di meja', caption: 'Group therapy.', position: 'center' },
  { src: Vamp, alt: 'Perempuan memegang cup kopi MJA', caption: 'Slow sips.', position: 'center 30%' },
  { src: therapy, alt: 'Close-up kacamata dan hoodie merah', caption: 'Red hours.', position: 'center' },
  { src: Kinship, alt: 'Dua sahabat tertawa bersama', caption: 'Kinship.', position: 'center 25%' },

  {
    src: mesinEspresso,
    video: cinematic,
    alt: 'Video cinematic MJA Coffee',
    caption: 'Bali Street Kalcer.',
    position: 'center',
    span: 'full',
  },
]

export const instagramPosts: InstagramPost[] = [
  { src: igBaliStreetKalcer, alt: 'Postingan MJA: Bali Street Kalcer' },
  { src: igFavoriteTherapy, alt: 'Postingan MJA: favorite therapy' },
  { src: igShootTheBreeze, alt: 'Postingan MJA: shoot the breeze' },
]