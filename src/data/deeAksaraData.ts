import nasiAyamImage from '../assets/images/food_nasi_ayam_bawang_1793449600900.webp';
import mieKatsuImage from '../assets/images/food_mie_baper_katsu_1793449602443.webp';
import kopiSusuImage from '../assets/images/beverage_kopi_susu_matcha_1793449602583.webp';

export interface Branch {
  id: string;
  name: string;
  place_id: string;
  address: string;
  district: string;
  rating: number;
  review_count: number;
  opening_hours: string;
  phone_number: string;
  whatsapp_number: string;
  google_maps: string;
  embed_map_query: string;
  highlight: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Rice and Main Course' | 'Noodles' | 'Snacks and Sharing' | 'Coffee' | 'Non-Coffee and Tea';
  price: number;
  description: string;
  image?: string;
  badge?: string;
  isAvailable: boolean;
  variants?: string[];
  isPromotion?: boolean;
}

export interface Promotion {
  promotion_id: string;
  promotion_name: string;
  subtitle: string;
  description: string;
  discount_tag: string;
  start_date: string;
  end_date: string;
  status: 'active' | 'upcoming' | 'ended';
  terms_and_conditions: string[];
}

export const BUSINESS_INFO = {
  name: "Dee Aksara",
  tagline: "Your Cozy Space to Study, Work, and Enjoy Every Moment",
  city: "Surabaya",
  province: "Jawa Timur, Indonesia",
  phone_number: "0851-5772-4747",
  whatsapp: "6285157724747",
  whatsapp_display: "+62 851-5772-4747",
  instagram: "@deeaksara.surabaya",
  opening_hours: {
    days: "Senin - Minggu (Setiap Hari)",
    open: "07:00",
    close: "22:00",
    display: "07:00 - 22:00 WIB"
  },
  facilities: [
    { title: "High-Speed Wi-Fi", desc: "Koneksi internet kencang dan stabil untuk zoom call, tugas kuliah, dan meeting kerja.", icon: "Wifi" },
    { title: "Power Outlets Melimpah", desc: "Stopkontak di hampir setiap meja, siap menemani laptop & gadget Anda tanpa takut kehabisan daya.", icon: "Zap" },
    { title: "Indoor AC Nyaman", desc: "Area indoor sejuk, tenang, bebas asap rokok, cocok untuk deep work dan fokus belajar.", icon: "Wind" },
    { title: "Outdoor Seating Asri", desc: "Area semi-outdoor yang teduh dengan sirkulasi udara alami dan tanaman hijau untuk ngobrol santai.", icon: "Trees" },
    { title: "Student-Friendly", desc: "Harga bersahabat di kantong mahasiswa, suasana ramah kelompok tugas, dan meja luas.", icon: "GraduationCap" },
    { title: "Work & Meeting Space", desc: "Tempat favorit freelancer dan pekerja jarak jauh (WFA) di kawasan Surabaya Selatan & Timur.", icon: "Laptop" },
    { title: "Musholla & Fasilitas Bersih", desc: "Musholla nyaman, toilet bersih terawat, serta area parkir yang tertata rapi.", icon: "Sparkles" }
  ],
  branches: [
    {
      id: "ketintang",
      name: "Dee Aksara - Ketintang",
      place_id: "ChIJX5vAH3371y0RRaIu5TTOY7Y",
      address: "Jl. Ketintang Sel. No.47, Karah, Kec. Jambangan, Surabaya, Jawa Timur 60232",
      district: "Surabaya Selatan (Dekat UNESA & Telkom University)",
      rating: 4.9,
      review_count: 614,
      opening_hours: "07:00 - 22:00 WIB",
      phone_number: "0851-5772-4747",
      whatsapp_number: "6285157724747",
      google_maps: "https://www.google.com/maps/search/?api=1&query=Dee+Aksara+Ketintang+Surabaya",
      embed_map_query: "Dee Aksara Ketintang Surabaya",
      highlight: "Cabang utama dekat pusat kampus dan perkantoran Ketintang."
    },
    {
      id: "pandugo",
      name: "Dee Aksara - Pandugo",
      place_id: "ChIJ1xmfNE771y0R_JAxmAV0rSc",
      address: "Jl. Raya Pandugo, Medokan Ayu, Kec. Rungkut, Surabaya, Jawa Timur 60296",
      district: "Surabaya Timur (Kawasan Rungkut & Medokan Ayu, dekat UPN)",
      rating: 4.9,
      review_count: 295,
      opening_hours: "07:00 - 22:00 WIB",
      phone_number: "0851-5772-4747",
      whatsapp_number: "6285157724747",
      google_maps: "https://www.google.com/maps/search/?api=1&query=Dee+Aksara+Pandugo+Surabaya",
      embed_map_query: "Dee Aksara Pandugo Surabaya",
      highlight: "Cabang kedua bernuansa lega dengan area outdoor & indoor yang sejuk di Rungkut."
    }
  ] as Branch[]
};

export const MENU_CATEGORIES = [
  "All",
  "Rice and Main Course",
  "Noodles",
  "Snacks and Sharing",
  "Coffee",
  "Non-Coffee and Tea"
] as const;

export type MenuCategoryType = typeof MENU_CATEGORIES[number];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m-01",
    name: "Nasi Ayam Bawang",
    category: "Rice and Main Course",
    price: 26000,
    description: "Potongan ayam goreng renyah yang dimasak dengan bawang putih gurih melimpah, disajikan bersama nasi putih pulen hangat, irisan mentimun segar, dan sambal pedas khas.",
    image: nasiAyamImage,
    badge: "Favorit Pelanggan",
    isAvailable: true,
    variants: ["Pedas Sedang", "Ekstra Pedas (+Rp 2.000)"]
  },
  {
    id: "m-02",
    name: "Nasi Ayam Mataholic",
    category: "Rice and Main Course",
    price: 28000,
    description: "Ayam crispy empuk berpadu dengan siraman Sambal Matah Bali otentik yang harum serai, daun jeruk, bawang merah segar, dan perasan jeruk limau segar.",
    badge: "Signature",
    isAvailable: true,
    variants: ["Normal", "Ekstra Sambal Matah (+Rp 3.000)"]
  },
  {
    id: "m-03",
    name: "Mie Baper",
    category: "Noodles",
    price: 22000,
    description: "Mie kenyal buatan dapur Aksara dengan racikan bumbu manis-gurih pedas, taburan ayam cincang berbumbu, kerupuk pangsit renyah, dan daun bawang wangi.",
    badge: "Best Value",
    isAvailable: true,
    variants: ["Level 1 (Manis Pedas)", "Level 2 (Pedas Nagih)", "Level 3 (Pedas Nampol)"]
  },
  {
    id: "m-04",
    name: "Mie Katsu Santuy",
    category: "Noodles",
    price: 27000,
    description: "Mie lezat gurih dengan topping chicken katsu renyah berbalut tepung roti emas, irisan nori, saus katsu gurih spesial, dan taburan biji wijen.",
    image: mieKatsuImage,
    badge: "Rekomendasi Chef",
    isAvailable: true,
    variants: ["Kuah Kaldu Gurih", "Goreng Bumbu Spesial"]
  },
  {
    id: "m-05",
    name: "Cireng Bumbu Rujak",
    category: "Snacks and Sharing",
    price: 18000,
    description: "Cireng goreng renyah di luar dan lembut kenyal di dalam, disajikan hangat dengan cocolan bumbu rujak gula merah pedas manis gurih.",
    badge: "Teman Belajar",
    isAvailable: true
  },
  {
    id: "m-06",
    name: "Dim Sum Mentai",
    category: "Snacks and Sharing",
    price: 24000,
    description: "4 potong siomay ayam udang kukus tebal dan juicy, disiram saus mentai gurih lembut beraroma smoky hasil torched dan taburan tobiko renyah.",
    badge: "Wajib Coba",
    isAvailable: true
  },
  {
    id: "m-07",
    name: "Platter Dee Aksara",
    category: "Snacks and Sharing",
    price: 32000,
    description: "Menu kombo sharing porsi puas: kentang goreng gurih (French fries), sosis bratwurst panggang lezat, nugget ayam crispy, dilengkapi duo saus cocolan keju & barbekyu.",
    badge: "Porsi Sharing",
    isAvailable: true
  },
  {
    id: "m-08",
    name: "Kopi Susu Gelas",
    category: "Coffee",
    price: 18000,
    description: "Signature house blend espresso Dee Aksara dipadukan dengan susu segar creamy dan gula aren organik. Rasa seimbang, tidak terlalu manis, cocok untuk nemenin kerja.",
    image: kopiSusuImage,
    badge: "Paling Laris",
    isAvailable: true,
    variants: ["Dingin (Ice)", "Hangat (Hot)", "Less Sugar", "Oatmilk (+Rp 6.000)"]
  },
  {
    id: "m-09",
    name: "Kopi Susu Literan (1L)",
    category: "Coffee",
    price: 75000,
    description: "Kemasan praktis botol 1 Liter Kopi Susu Aren Aksara. Bisa untuk 4-5 gelas, pas untuk stok rapat di kantor atau teman lembur skripsi di rumah.",
    badge: "Hemat 1 Liter",
    isAvailable: true,
    variants: ["Normal Aren", "Less Sweet"]
  },
  {
    id: "m-10",
    name: "Americano / Long Black",
    category: "Coffee",
    price: 16000,
    description: "Double shot espresso segar dengan crema halus berpadu air murni. Clean, bold dengan aroma roasted hazelnut yang membangkitkan fokus.",
    isAvailable: true,
    variants: ["Iced", "Hot"]
  },
  {
    id: "m-11",
    name: "Matcha Latte",
    category: "Non-Coffee and Tea",
    price: 22000,
    description: "Bubuk teh hijau matcha murni asal Uji Jepang dipadukan dengan fresh milk lembut. Perpaduan aroma earthy khas dan manis yang pas.",
    image: kopiSusuImage,
    badge: "Non-Coffee Favorit",
    isAvailable: true,
    variants: ["Iced", "Hot", "Ekstra Shot Matcha (+Rp 4.000)"]
  },
  {
    id: "m-12",
    name: "Assorted Artisan Tea",
    category: "Non-Coffee and Tea",
    price: 16000,
    description: "Seduhan daun teh berkualitas tinggi pilihan: Earl Grey wangi bergamot, Jasmine Green Tea yang menenangkan, atau Peach Lychee Iced Tea yang menyegarkan dahaga.",
    isAvailable: true,
    variants: ["Peach Lychee Iced Tea", "Earl Grey", "Jasmine Blossom", "Chamomile Mint"]
  }
];

export const PROMOTIONS: Promotion[] = [
  {
    promotion_id: "promo-01",
    promotion_name: "Paket Belajar Hemat (Combo Nasi + Kopi)",
    subtitle: "Pilihan Nasi Favorit + Kopi Susu Gelas Segar",
    description: "Nikmati kombinasi mengenyangkan Nasi Ayam Bawang / Nasi Ayam Mataholic plus Kopi Susu Gelas dingin dengan harga spesial hemat.",
    discount_tag: "Hemat Rp 6.000",
    start_date: "01 Nov 2026",
    end_date: "30 Nov 2026",
    status: "active",
    terms_and_conditions: [
      "Berlaku setiap hari dari jam 10:00 hingga 21:00 WIB.",
      "Berlaku untuk dine-in di cabang Ketintang maupun Pandugo.",
      "Tidak dapat digabungkan dengan promo potongan mahasiswa lainnya.",
      "Selama persediaan bahan harian masih tersedia."
    ]
  },
  {
    promotion_id: "promo-02",
    promotion_name: "Diskon 15% Student & WFA Day",
    subtitle: "Khusus Pelajar, Mahasiswa & Pekerja Remote",
    description: "Cukup tunjukkan Kartu Tanda Mahasiswa (KTM) atau kartu pelajar aktif Anda ke kasir saat memesan menu makanan dan minuman apa saja.",
    discount_tag: "Diskon 15%",
    start_date: "Setiap Senin - Kamis",
    end_date: "Berlaku Sepanjang Tahun",
    status: "active",
    terms_and_conditions: [
      "Wajib menunjukkan kartu mahasiswa/pelajar fisik atau digital yang masih berlaku.",
      "Berlaku untuk transaksi minimal Rp 30.000.",
      "Berlaku khusus pemesanan makan di tempat (dine-in).",
      "Berlaku di kedua cabang: Dee Aksara Ketintang & Pandugo."
    ]
  },
  {
    promotion_id: "promo-03",
    promotion_name: "Nongkrong Sharing Platter & 2 Iced Tea",
    subtitle: "Platter Lengkap + 2 Es Teh Buat Berdua",
    description: "Momen ngobrol bareng teman makin seru dengan Platter Dee Aksara (kentang, sosis, nugget) ditambah 2 gelas Iced Artisan Tea.",
    discount_tag: "Hemat Rp 10.000",
    start_date: "01 Nov 2026",
    end_date: "15 Des 2026",
    status: "active",
    terms_and_conditions: [
      "Berlaku setiap hari tanpa batasan jam kunjungan.",
      "Berlaku di cabang Ketintang dan Pandugo.",
      "Bisa upgrade minuman teh ke Kopi Susu dengan tambahan biaya penyesuaian."
    ]
  }
];

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount).replace(/\s/g, ' ');
};
