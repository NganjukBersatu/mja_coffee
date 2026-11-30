import type { MenuCategory } from '@/types'

// Setiap menu punya dua bahasa dalam satu blok:
//   name / description        -> Indonesia
//   nameEn / descriptionEn    -> Inggris
// Foto menu (di MenuHighlight.vue) dicari lewat `name` (Indonesia), jadi jangan diubah
// kalau fotonya sudah dipasang.
export const menuCategories: MenuCategory[] = [
  {
    key: 'kopi',
    label: 'Kopi',
    items: [
      {
        name: 'Espresso',
        nameEn: 'Espresso',
        description: 'Satu shot pekat, aroma tebal, cocok untuk pembuka malam.',
        descriptionEn: 'A single bold shot with a rich aroma, the perfect way to start the night.',
        price: 18000,
      },
      {
        name: 'Americano',
        nameEn: 'Americano',
        description: 'Espresso dengan air panas, ringan dan bersih di lidah.',
        descriptionEn: 'Espresso with hot water, light and clean on the palate.',
        price: 22000,
      },
      {
        name: 'Kopi Susu Kalcer',
        nameEn: 'Kalcer Milk Coffee',
        description: 'Signature kami: espresso, susu segar, dan gula aren.',
        descriptionEn: 'Our signature: espresso, fresh milk, and Balinese palm sugar.',
        price: 26000,
      },
      {
        name: 'Cappuccino',
        nameEn: 'Cappuccino',
        description: 'Espresso, susu, dan busa tebal yang lembut.',
        descriptionEn: 'Espresso, milk, and a thick, velvety foam.',
        price: 28000,
      },
      {
        name: 'Caffe Latte',
        nameEn: 'Caffe Latte',
        description: 'Susu hangat dengan espresso, rasa manis dan mellow.',
        descriptionEn: 'Warm milk with espresso, sweet and mellow.',
        price: 28000,
      },
      {
        name: 'Aren Latte',
        nameEn: 'Palm Sugar Latte',
        description: 'Latte dengan gula aren Bali, wangi karamel alami.',
        descriptionEn: 'Latte with Balinese palm sugar and a natural caramel aroma.',
        price: 29000,
      },
      {
        name: 'V60 Manual Brew',
        nameEn: 'V60 Manual Brew',
        description: 'Seduh manual, biji pilihan barista hari ini.',
        descriptionEn: "Hand-brewed with the barista's bean of the day.",
        price: 32000,
      },
    ],
  },
  {
    key: 'non-kopi',
    label: 'Non Kopi',
    items: [
      {
        name: 'Matcha Latte',
        nameEn: 'Matcha Latte',
        description: 'Matcha pekat dengan susu, pahit dan manis seimbang.',
        descriptionEn: 'Rich matcha with milk, a balance of bitter and sweet.',
        price: 28000,
      },
      {
        name: 'Chocolate Hazelnut',
        nameEn: 'Chocolate Hazelnut',
        description: 'Cokelat pekat dengan sirup hazelnut dan krim.',
        descriptionEn: 'Rich chocolate with hazelnut syrup and cream.',
        price: 27000,
      },
      {
        name: 'Red Velvet Latte',
        nameEn: 'Red Velvet Latte',
        description: 'Susu lembut rasa red velvet dengan krim tipis.',
        descriptionEn: 'Smooth red velvet milk with a light layer of cream.',
        price: 27000,
      },
      {
        name: 'Taro Latte',
        nameEn: 'Taro Latte',
        description: 'Ubi ungu creamy, manis dan wangi.',
        descriptionEn: 'Creamy purple taro, sweet and fragrant.',
        price: 26000,
      },
      {
        name: 'Susu Vanilla',
        nameEn: 'Vanilla Milk',
        description: 'Susu segar dengan sirup vanilla, dingin atau hangat.',
        descriptionEn: 'Fresh milk with vanilla syrup, iced or hot.',
        price: 22000,
      },
    ],
  },
  {
    key: 'teh',
    label: 'Teh & Segar',
    items: [
      {
        name: 'Lemon Tea',
        nameEn: 'Lemon Tea',
        description: 'Teh dingin dengan perasan lemon segar.',
        descriptionEn: 'Iced tea with freshly squeezed lemon.',
        price: 18000,
      },
      {
        name: 'Teh Tarik Bali',
        nameEn: 'Bali Pulled Milk Tea',
        description: 'Teh hitam kental dengan susu, ditarik sampai berbusa.',
        descriptionEn: 'Strong black tea with milk, pulled until frothy.',
        price: 20000,
      },
      {
        name: 'Lychee Tea',
        nameEn: 'Lychee Tea',
        description: 'Teh dingin dengan buah leci dan sirupnya.',
        descriptionEn: 'Iced tea with lychee fruit and syrup.',
        price: 22000,
      },
      {
        name: 'Es Jeruk Peras',
        nameEn: 'Fresh Orange Juice',
        description: 'Jeruk peras asli, tanpa pemanis tambahan.',
        descriptionEn: 'Freshly squeezed oranges, no added sugar.',
        price: 16000,
      },
      {
        name: 'Soda Gembira',
        nameEn: 'Pink Milk Soda',
        description: 'Soda, susu kental manis, dan sirup merah muda.',
        descriptionEn: 'Soda, sweetened condensed milk, and pink syrup.',
        price: 20000,
      },
    ],
  },
  {
    key: 'makanan',
    label: 'Makanan Berat',
    items: [
      {
        name: 'Nasi Goreng Kalcer',
        nameEn: 'Kalcer Fried Rice',
        description: 'Nasi goreng bumbu rumahan dengan telur dan kerupuk.',
        descriptionEn: 'Homestyle fried rice with egg and crackers.',
        price: 30000,
      },
      {
        name: 'Mie Goreng Jawa',
        nameEn: 'Javanese Fried Noodles',
        description: 'Mie goreng manis gurih dengan sayur dan telur.',
        descriptionEn: 'Sweet and savory Javanese fried noodles with vegetables and egg.',
        price: 27000,
      },
      {
        name: 'Nasi Ayam Sambal Matah',
        nameEn: 'Chicken Rice with Sambal Matah',
        description: 'Ayam goreng, nasi hangat, dan sambal matah segar.',
        descriptionEn: 'Fried chicken, warm rice, and fresh Balinese sambal matah.',
        price: 34000,
      },
      {
        name: 'Chicken Katsu Rice',
        nameEn: 'Chicken Katsu Rice',
        description: 'Ayam katsu renyah dengan saus cokelat dan nasi.',
        descriptionEn: 'Crispy chicken katsu with brown sauce and rice.',
        price: 35000,
      },
      {
        name: 'Spaghetti Aglio Olio',
        nameEn: 'Spaghetti Aglio Olio',
        description: 'Spaghetti bawang putih, cabai, dan minyak zaitun.',
        descriptionEn: 'Spaghetti with garlic, chili, and olive oil.',
        price: 33000,
      },
    ],
  },
  {
    key: 'cemilan',
    label: 'Cemilan',
    items: [
      {
        name: 'Kentang Goreng',
        nameEn: 'French Fries',
        description: 'Renyah, dengan saus sambal dan mayones.',
        descriptionEn: 'Crispy, served with chili sauce and mayonnaise.',
        price: 20000,
      },
      {
        name: 'Roti Bakar Cokelat Keju',
        nameEn: 'Chocolate Cheese Toast',
        description: 'Roti tebal, cokelat leleh, dan parutan keju.',
        descriptionEn: 'Thick toast with melted chocolate and grated cheese.',
        price: 22000,
      },
      {
        name: 'Pisang Goreng Madu',
        nameEn: 'Honey Fried Banana',
        description: 'Pisang kepok goreng dengan siraman madu.',
        descriptionEn: 'Fried plantain drizzled with honey.',
        price: 18000,
      },
      {
        name: 'Tahu Crispy',
        nameEn: 'Crispy Tofu',
        description: 'Tahu goreng tepung dengan bumbu cabai garam.',
        descriptionEn: 'Battered fried tofu with chili salt seasoning.',
        price: 17000,
      },
      {
        name: 'Cireng Isi Ayam',
        nameEn: 'Chicken-Filled Cireng',
        description: 'Cireng renyah dengan isian ayam pedas.',
        descriptionEn: 'Crispy tapioca fritters filled with spicy chicken.',
        price: 19000,
      },
    ],
  },
  {
    key: 'dessert',
    label: 'Dessert',
    items: [
      {
        name: 'Banoffee Pie',
        nameEn: 'Banoffee Pie',
        description: 'Pie pisang karamel dengan krim kocok.',
        descriptionEn: 'Caramel banana pie with whipped cream.',
        price: 28000,
      },
      {
        name: 'Tiramisu Cup',
        nameEn: 'Tiramisu Cup',
        description: 'Lapisan kopi, krim keju, dan taburan kakao.',
        descriptionEn: 'Layers of coffee, mascarpone cream, and cocoa powder.',
        price: 30000,
      },
      {
        name: 'Brownies Ice Cream',
        nameEn: 'Brownies with Ice Cream',
        description: 'Brownies hangat dengan satu scoop es krim vanilla.',
        descriptionEn: 'Warm brownies with a scoop of vanilla ice cream.',
        price: 27000,
      },
      {
        name: 'Affogato',
        nameEn: 'Affogato',
        description: 'Es krim vanilla disiram satu shot espresso panas.',
        descriptionEn: 'Vanilla ice cream drowned in a hot shot of espresso.',
        price: 26000,
      },
    ],
  },
]

type MenuItem = MenuCategory['items'][number]

// Pilih nama & deskripsi sesuai bahasa yang aktif ('en' -> Inggris, selain itu -> Indonesia).
export const localizeItem = (item: MenuItem, locale: string): MenuItem => {
  const english = locale.startsWith('en')
  return {
    ...item,
    name: english ? item.nameEn : item.name,
    description: english ? item.descriptionEn : item.description,
  }
}