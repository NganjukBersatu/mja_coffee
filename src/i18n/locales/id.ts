// Teks bahasa Indonesia (diambil dari teks asli website).
// Struktur harus sama dengan en.ts.
export default {
  lang: {
    label: 'Bahasa',
  },

  nav: {
    home: 'Beranda',
    about: 'Tentang',
    menu: 'Menu',
    gallery: 'Galeri',
    location: 'Lokasi',
    visit: 'Kunjungi Kami',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    navAria: 'Menu navigasi',
  },

  footer: {
    tagline: '{company}. Bali Street Kalcer, tempat kopi, obrolan, dan malam yang pelan.',
    explore: 'Jelajahi',
    contact: 'Kontak',
    hours: 'Jam Buka',
    openDays: 'Senin – Minggu',
  },

  hero: {
    subtitle: 'Kopi yang pelan, obrolan yang panjang, dan malam yang terasa seperti film. Somewhere in Bali, tempat warga lokal dan wisatawan berbagi meja yang sama.',
    ctaMenu: 'Lihat Menu',
    ctaFind: 'Temukan Kami',
  },

  strip: [
    { title: 'Kopi Pilihan', text: 'Diseduh dengan sepenuh hati' },
    { title: 'Renon, Denpasar', text: 'Jl. Tukad Badung 101' },
    { title: 'My Kind of People', text: 'Tempat berkumpul favorit' },
  ],

  about: {
    eyebrow: '01 — Cerita Kami',
    headingStart: 'Lebih dari sekadar',
    headingEm: 'secangkir kopi.',
    body: 'MJA lahir dari kecintaan pada kopi dan suasana jalanan Bali yang hangat. Di sini, setiap cangkir adalah alasan untuk duduk lebih lama dan bertemu orang-orang yang tepat, entah kamu tinggal di dekat sini atau datang dari belahan dunia lain.',
    features: [
      { title: 'Racikan yang jujur', text: 'Sederhana, pekat, dan konsisten.', short: 'Sederhana dan pekat.' },
      { title: 'Suasana yang sinematik', text: 'Lampu hangat dan malam yang pelan.', short: 'Lampu hangat.' },
      { title: 'Semua diterima', text: 'Warga lokal, ekspat, dan wisatawan.', short: 'Lokal dan wisatawan.' },
      { title: 'Buka sampai tengah malam', text: 'Setiap hari, 08.00–24.00.', short: 'Setiap hari, 08.00–24.00.' },
    ],
    altPeople: 'Teman-teman berbagi kopi di MJA Coffee',
  },

  gallery: {
    eyebrow: '03 — Galeri',
    alts: [
  'Dua teman mengobrol di MJA Coffee',
  'Nasi ayam sambal',
  'Barista MJA Coffee',
  'Teman-teman berbagi minuman di satu meja',
  'Perempuan memegang cup kopi MJA',
  'Close-up kacamata dan hoodie merah',
  'Dua sahabat tertawa bersama',
  'Video cinematic MJA Coffee',
],
  },

  instagram: {
    eyebrow: '04 — Instagram',
    description: 'Cerita harian MJA, langsung dari {handle}.',
    view: 'Lihat di Instagram',
    viewAria: '{alt}, lihat di Instagram',
    follow: 'Ikuti {handle}',
    alts: ['Postingan MJA: Bali Street Kalcer', 'Postingan MJA: favorite therapy', 'Postingan MJA: shoot the breeze'],
  },

  homeMenu: {
    eyebrow: '02 — Menu',
    headingStart: 'Menu',
    headingEm: 'favorit kami.',
    cta: 'Lihat menu lengkap',
  },

  location: {
    eyebrow: '05 — Kunjungi Kami',
    address: 'Alamat',
    hours: 'Jam Buka',
    hoursValue: 'Setiap hari · 08.00–24.00',
    whatsapp: 'WhatsApp',
    email: 'Email',
    instagram: 'Instagram',
    openMaps: 'Buka di Maps',
    chatWhatsapp: 'Chat WhatsApp',
    whatsappMessage: 'Halo MJA Coffee',
    mapsAria: 'Buka MJA Coffee Bali di Google Maps',
    altBuilding: 'Tampak depan MJA Coffee',
  },

  menu: {
    eyebrow: '02 — Menu Kami',
    description: 'Pilih kategori untuk melihat menu.',
    note: '* Menu dan harga contoh. Ganti sesuai menu asli.',
    categories: {
      kopi: 'Kopi',
      non_kopi: 'Non Kopi',
      teh: 'Teh & Segar',
      makanan: 'Makanan Berat',
      cemilan: 'Cemilan',
      dessert: 'Dessert',
    },
    // Nama menu versi Indonesia diambil langsung dari src/data/menu.ts,
    // jadi di sini cukup deskripsinya saja.
    items: {
      kopi: [
        { description: 'Satu shot pekat, aroma tebal, cocok untuk pembuka malam.' },
        { description: 'Espresso dengan air panas, ringan dan bersih di lidah.' },
        { description: 'Signature kami: espresso, susu segar, dan gula aren.' },
        { description: 'Espresso, susu, dan busa tebal yang lembut.' },
        { description: 'Susu hangat dengan espresso, rasa manis dan mellow.' },
        { description: 'Latte dengan gula aren Bali, wangi karamel alami.' },
        { description: 'Seduh manual, biji pilihan barista hari ini.' },
      ],
      non_kopi: [
        { description: 'Matcha pekat dengan susu, pahit dan manis seimbang.' },
        { description: 'Cokelat pekat dengan sirup hazelnut dan krim.' },
        { description: 'Susu lembut rasa red velvet dengan krim tipis.' },
        { description: 'Ubi ungu creamy, manis dan wangi.' },
        { description: 'Susu segar dengan sirup vanilla, dingin atau hangat.' },
      ],
      teh: [
        { description: 'Teh dingin dengan perasan lemon segar.' },
        { description: 'Teh hitam kental dengan susu, ditarik sampai berbusa.' },
        { description: 'Teh dingin dengan buah leci dan sirupnya.' },
        { description: 'Jeruk peras asli, tanpa pemanis tambahan.' },
        { description: 'Soda, susu kental manis, dan sirup merah muda.' },
      ],
      makanan: [
        { description: 'Nasi goreng bumbu rumahan dengan telur dan kerupuk.' },
        { description: 'Mie goreng manis gurih dengan sayur dan telur.' },
        { description: 'Ayam goreng, nasi hangat, dan sambal matah segar.' },
        { description: 'Ayam katsu renyah dengan saus cokelat dan nasi.' },
        { description: 'Spaghetti bawang putih, cabai, dan minyak zaitun.' },
      ],
      cemilan: [
        { description: 'Renyah, dengan saus sambal dan mayones.' },
        { description: 'Roti tebal, cokelat leleh, dan parutan keju.' },
        { description: 'Pisang kepok goreng dengan siraman madu.' },
        { description: 'Tahu goreng tepung dengan bumbu cabai garam.' },
        { description: 'Cireng renyah dengan isian ayam pedas.' },
      ],
      dessert: [
        { description: 'Pie pisang karamel dengan krim kocok.' },
        { description: 'Lapisan kopi, krim keju, dan taburan kakao.' },
        { description: 'Brownies hangat dengan satu scoop es krim vanilla.' },
        { description: 'Es krim vanilla disiram satu shot espresso panas.' },
      ],
    },
  },

  footer: {
  tagline: '{company} — kopi, teman, dan malam yang panjang di Bali.',
  explore: 'Jelajahi',
  contact: 'Kontak',
  hours: 'Jam Buka',
  openDays: 'Setiap hari',
},
}