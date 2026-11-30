// Teks bahasa Inggris (bahasa bawaan website).
// Nama brand, alamat, dan tagline berbahasa Inggris (Bali Street Kalcer, Somewhere in Bali, dll.)
// sengaja tidak dimasukkan ke sini karena sama di kedua bahasa.
export default {
  lang: {
    label: 'Language',
  },

  nav: {
    home: 'Home',
    about: 'About',
    menu: 'Menu',
    gallery: 'Gallery',
    location: 'Location',
    visit: 'Visit Us',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navAria: 'Navigation menu',
  },

  footer: {
    tagline: '{company}. Bali Street Kalcer, a place for coffee, conversation, and slow nights.',
    explore: 'Explore',
    contact: 'Contact',
    hours: 'Opening Hours',
    openDays: 'Monday – Sunday',
  },

  hero: {
    subtitle: 'Slow coffee, long talks, and nights that feel like a film. Somewhere in Bali, where locals and travellers share the same table.',
    ctaMenu: 'See the menu',
    ctaFind: 'Find us',
  },

  strip: [
    { title: 'Curated Coffee', text: 'Brewed with heart' },
    { title: 'Renon, Denpasar', text: 'Jl. Tukad Badung 101' },
    { title: 'My Kind of People', text: 'Your favorite hangout spot' },
  ],

  about: {
    eyebrow: '01 — Our Story',
    headingStart: 'More than just',
    headingEm: 'a cup of coffee.',
    body: 'MJA was born from a love of coffee and the warm street life of Bali. Here, every cup is a reason to stay a little longer and meet the right people, whether you live around the corner or flew in from the other side of the world.',
    features: [
      { title: 'Honest brews', text: 'Simple, bold, and consistent.', short: 'Simple and bold.' },
      { title: 'Cinematic nights', text: 'Warm lights and easy evenings.', short: 'Warm lights.' },
      { title: 'All are welcome', text: 'Locals, expats, and travellers.', short: 'Locals and travellers.' },
      { title: 'Open till midnight', text: 'Every day, 08.00–24.00.', short: 'Daily, 08.00–24.00.' },
    ],
    altPeople: 'Friends sharing coffee at MJA Coffee',
  },

  gallery: {
    eyebrow: '03 — Gallery',
    alts: [
  'Two friends talking at MJA Coffee',
  'Chicken rice with sambal',
  'MJA Coffee barista',
  'Friends sharing drinks around a table',
  'Woman holding an MJA coffee cup',
  'Close-up of sunglasses and a red hoodie',
  'Two friends laughing together',
  'MJA Coffee cinematic video',
],
  },

  instagram: {
    eyebrow: '04 — Instagram',
    description: 'Daily stories from MJA, straight from {handle}.',
    view: 'View on Instagram',
    viewAria: '{alt}, view on Instagram',
    follow: 'Follow {handle}',
    alts: ['MJA post: Bali Street Kalcer', 'MJA post: favorite therapy', 'MJA post: shoot the breeze'],
  },

  homeMenu: {
    eyebrow: '02 — Menu',
    headingStart: 'Our',
    headingEm: 'favorites.',
    cta: 'View full menu',
  },

  location: {
    eyebrow: '05 — Visit Us',
    address: 'Address',
    hours: 'Opening Hours',
    hoursValue: 'Every day · 08.00–24.00',
    whatsapp: 'WhatsApp',
    email: 'Email',
    instagram: 'Instagram',
    openMaps: 'Open in Maps',
    chatWhatsapp: 'Chat on WhatsApp',
    whatsappMessage: 'Hi MJA Coffee',
    mapsAria: 'Open MJA Coffee Bali in Google Maps',
    altBuilding: 'Front view of MJA Coffee',
  },

  menu: {
    eyebrow: '02 — Our Menu',
    description: 'Pick a category to see the menu.',
    note: '* Sample menu and prices. Replace with the actual menu.',
    categories: {
      kopi: 'Coffee',
      non_kopi: 'Non Coffee',
      teh: 'Tea & Refreshers',
      makanan: 'Main Dishes',
      cemilan: 'Snacks',
      dessert: 'Dessert',
    },
    // Urutan item harus sama dengan urutan di src/data/menu.ts.
    // `name` adalah nama yang tampil di bahasa Inggris. Foto menu tetap dicari lewat
    // nama asli di src/data/menu.ts, jadi mengganti `name` di sini tidak merusak foto.
    // Nama di bawah disusun dari deskripsinya; ubah kalau ada yang kurang pas.
    items: {
      kopi: [
        { name: 'Espresso', description: 'A single bold shot with a rich aroma, the perfect way to start the night.' },
        { name: 'Americano', description: 'Espresso with hot water, light and clean on the palate.' },
        { name: 'Signature Palm Sugar Coffee', description: 'Our signature: espresso, fresh milk, and Balinese palm sugar.' },
        { name: 'Cappuccino', description: 'Espresso, milk, and a thick, velvety foam.' },
        { name: 'Cafe Latte', description: 'Warm milk with espresso, sweet and mellow.' },
        { name: 'Palm Sugar Latte', description: 'Latte with Balinese palm sugar and a natural caramel aroma.' },
        { name: 'Manual Brew', description: "Hand-brewed with the barista's bean of the day." },
      ],
      non_kopi: [
        { name: 'Matcha Latte', description: 'Rich matcha with milk, a balance of bitter and sweet.' },
        { name: 'Chocolate Hazelnut', description: 'Rich chocolate with hazelnut syrup and cream.' },
        { name: 'Red Velvet Latte', description: 'Smooth red velvet milk with a light layer of cream.' },
        { name: 'Taro Latte', description: 'Creamy purple taro, sweet and fragrant.' },
        { name: 'Vanilla Milk', description: 'Fresh milk with vanilla syrup, iced or hot.' },
      ],
      teh: [
        { name: 'Iced Lemon Tea', description: 'Iced tea with freshly squeezed lemon.' },
        { name: 'Pulled Milk Tea', description: 'Strong black tea with milk, pulled until frothy.' },
        { name: 'Lychee Tea', description: 'Iced tea with lychee fruit and syrup.' },
        { name: 'Fresh Orange Juice', description: 'Freshly squeezed oranges, no added sugar.' },
        { name: 'Pink Milk Soda', description: 'Soda, sweetened condensed milk, and pink syrup.' },
      ],
      makanan: [
        { name: 'Homestyle Fried Rice', description: 'Homestyle fried rice with egg and crackers.' },
        { name: 'Javanese Fried Noodles', description: 'Sweet and savory Javanese fried noodles with vegetables and egg.' },
        { name: 'Chicken Rice with Sambal Matah', description: 'Fried chicken, warm rice, and fresh Balinese sambal matah.' },
        { name: 'Chicken Katsu Rice', description: 'Crispy chicken katsu with brown sauce and rice.' },
        { name: 'Spaghetti Aglio Olio', description: 'Spaghetti with garlic, chili, and olive oil.' },
      ],
      cemilan: [
        { name: 'French Fries', description: 'Crispy, served with chili sauce and mayonnaise.' },
        { name: 'Chocolate Cheese Toast', description: 'Thick toast with melted chocolate and grated cheese.' },
        { name: 'Honey Fried Banana', description: 'Fried plantain drizzled with honey.' },
        { name: 'Crispy Tofu', description: 'Battered fried tofu with chili salt seasoning.' },
        { name: 'Spicy Chicken Cireng', description: 'Crispy tapioca fritters filled with spicy chicken.' },
      ],
      dessert: [
        { name: 'Banana Caramel Pie', description: 'Caramel banana pie with whipped cream.' },
        { name: 'Tiramisu', description: 'Layers of coffee, mascarpone cream, and cocoa powder.' },
        { name: 'Brownies with Ice Cream', description: 'Warm brownies with a scoop of vanilla ice cream.' },
        { name: 'Affogato', description: 'Vanilla ice cream drowned in a hot shot of espresso.' },
      ],
    },
  },

  footer: {
  tagline: '{company} — coffee, good company, and long evenings in Bali.',
  explore: 'Explore',
  contact: 'Contact',
  hours: 'Opening Hours',
  openDays: 'Every day',
},
}