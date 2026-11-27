import type { MenuCategory } from '@/types'

export const menuCategories: MenuCategory[] = [
  {
    key: 'kopi',
    label: 'Kopi',
    items: [
      { name: 'Espresso', description: 'Satu shot pekat, aroma tebal, cocok untuk pembuka malam.', price: 18000 },
      { name: 'Americano', description: 'Espresso dengan air panas, ringan dan bersih di lidah.', price: 22000 },
      { name: 'Kopi Susu Kalcer', description: 'Signature kami: espresso, susu segar, dan gula aren.', price: 26000 },
      { name: 'Cappuccino', description: 'Espresso, susu, dan busa tebal yang lembut.', price: 28000 },
      { name: 'Caffe Latte', description: 'Susu hangat dengan espresso, rasa manis dan mellow.', price: 28000 },
      { name: 'Aren Latte', description: 'Latte dengan gula aren Bali, wangi karamel alami.', price: 29000 },
      { name: 'V60 Manual Brew', description: 'Seduh manual, biji pilihan barista hari ini.', price: 32000 },
    ],
  },
  {
    key: 'non-kopi',
    label: 'Non Kopi',
    items: [
      { name: 'Matcha Latte', description: 'Matcha pekat dengan susu, pahit dan manis seimbang.', price: 28000 },
      { name: 'Chocolate Hazelnut', description: 'Cokelat pekat dengan sirup hazelnut dan krim.', price: 27000 },
      { name: 'Red Velvet Latte', description: 'Susu lembut rasa red velvet dengan krim tipis.', price: 27000 },
      { name: 'Taro Latte', description: 'Ubi ungu creamy, manis dan wangi.', price: 26000 },
      { name: 'Susu Vanilla', description: 'Susu segar dengan sirup vanilla, dingin atau hangat.', price: 22000 },
    ],
  },
  {
    key: 'teh',
    label: 'Teh & Segar',
    items: [
      { name: 'Lemon Tea', description: 'Teh dingin dengan perasan lemon segar.', price: 18000 },
      { name: 'Teh Tarik Bali', description: 'Teh hitam kental dengan susu, ditarik sampai berbusa.', price: 20000 },
      { name: 'Lychee Tea', description: 'Teh dingin dengan buah leci dan sirupnya.', price: 22000 },
      { name: 'Es Jeruk Peras', description: 'Jeruk peras asli, tanpa pemanis tambahan.', price: 16000 },
      { name: 'Soda Gembira', description: 'Soda, susu kental manis, dan sirup merah muda.', price: 20000 },
    ],
  },
  {
    key: 'makanan',
    label: 'Makanan Berat',
    items: [
      { name: 'Nasi Goreng Kalcer', description: 'Nasi goreng bumbu rumahan dengan telur dan kerupuk.', price: 30000 },
      { name: 'Mie Goreng Jawa', description: 'Mie goreng manis gurih dengan sayur dan telur.', price: 27000 },
      { name: 'Nasi Ayam Sambal Matah', description: 'Ayam goreng, nasi hangat, dan sambal matah segar.', price: 34000 },
      { name: 'Chicken Katsu Rice', description: 'Ayam katsu renyah dengan saus cokelat dan nasi.', price: 35000 },
      { name: 'Spaghetti Aglio Olio', description: 'Spaghetti bawang putih, cabai, dan minyak zaitun.', price: 33000 },
    ],
  },
  {
    key: 'cemilan',
    label: 'Cemilan',
    items: [
      { name: 'Kentang Goreng', description: 'Renyah, dengan saus sambal dan mayones.', price: 20000 },
      { name: 'Roti Bakar Cokelat Keju', description: 'Roti tebal, cokelat leleh, dan parutan keju.', price: 22000 },
      { name: 'Pisang Goreng Madu', description: 'Pisang kepok goreng dengan siraman madu.', price: 18000 },
      { name: 'Tahu Crispy', description: 'Tahu goreng tepung dengan bumbu cabai garam.', price: 17000 },
      { name: 'Cireng Isi Ayam', description: 'Cireng renyah dengan isian ayam pedas.', price: 19000 },
    ],
  },
  {
    key: 'dessert',
    label: 'Dessert',
    items: [
      { name: 'Banoffee Pie', description: 'Pie pisang karamel dengan krim kocok.', price: 28000 },
      { name: 'Tiramisu Cup', description: 'Lapisan kopi, krim keju, dan taburan kakao.', price: 30000 },
      { name: 'Brownies Ice Cream', description: 'Brownies hangat dengan satu scoop es krim vanilla.', price: 27000 },
      { name: 'Affogato', description: 'Es krim vanilla disiram satu shot espresso panas.', price: 26000 },
    ],
  },
]