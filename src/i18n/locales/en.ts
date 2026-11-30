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
  },

  hero: {
    subtitle: 'Slow coffee, long conversations, and nights that feel like a film.',
    ctaMenu: 'View Menu',
    ctaFind: 'Find Us',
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
    // `name` hanya diisi kalau namanya perlu diterjemahkan; kalau tidak ada, nama asli yang dipakai.
    items: {
      kopi: [
        { description: 'A single bold shot with a rich aroma, the perfect way to start the night.' },
        { description: 'Espresso with hot water, light and clean on the palate.' },
        { description: 'Our signature: espresso, fresh milk, and Balinese palm sugar.' },
        { description: 'Espresso, milk, and a thick, velvety foam.' },
        { description: 'Warm milk with espresso, sweet and mellow.' },
        { description: 'Latte with Balinese palm sugar and a natural caramel aroma.' },
        { description: "Hand-brewed with the barista's bean of the day." },
      ],
      non_kopi: [
        { description: 'Rich matcha with milk, a balance of bitter and sweet.' },
        { description: 'Rich chocolate with hazelnut syrup and cream.' },
        { description: 'Smooth red velvet milk with a light layer of cream.' },
        { description: 'Creamy purple taro, sweet and fragrant.' },
        { name: 'Vanilla Milk', description: 'Fresh milk with vanilla syrup, iced or hot.' },
      ],
      teh: [
        { description: 'Iced tea with freshly squeezed lemon.' },
        { description: 'Strong black tea with milk, pulled until frothy.' },
        { description: 'Iced tea with lychee fruit and syrup.' },
        { name: 'Fresh Orange Juice', description: 'Freshly squeezed oranges, no added sugar.' },
        { description: 'Soda, sweetened condensed milk, and pink syrup.' },
      ],
      makanan: [
        { description: 'Homestyle fried rice with egg and crackers.' },
        { description: 'Sweet and savory Javanese fried noodles with vegetables and egg.' },
        { description: 'Fried chicken, warm rice, and fresh Balinese sambal matah.' },
        { description: 'Crispy chicken katsu with brown sauce and rice.' },
        { description: 'Spaghetti with garlic, chili, and olive oil.' },
      ],
      cemilan: [
        { name: 'French Fries', description: 'Crispy, served with chili sauce and mayonnaise.' },
        { name: 'Chocolate Cheese Toast', description: 'Thick toast with melted chocolate and grated cheese.' },
        { name: 'Honey Fried Banana', description: 'Fried plantain drizzled with honey.' },
        { name: 'Crispy Tofu', description: 'Battered fried tofu with chili salt seasoning.' },
        { description: 'Crispy tapioca fritters filled with spicy chicken.' },
      ],
      dessert: [
        { description: 'Caramel banana pie with whipped cream.' },
        { description: 'Layers of coffee, mascarpone cream, and cocoa powder.' },
        { description: 'Warm brownies with a scoop of vanilla ice cream.' },
        { description: 'Vanilla ice cream drowned in a hot shot of espresso.' },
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