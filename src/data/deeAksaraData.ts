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
  category: 'Makanan' | 'Camilan' | 'Minuman';
  subCategory: string;
  price?: number;
  priceOptions?: { label: string; price: number }[];
  description?: string;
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
  tagline: "Ruang Nyaman untuk Belajar, Bekerja, dan Menikmati Setiap Momen",
  city: "Surabaya",
  province: "Jawa Timur, Indonesia",
  phone_number: "0851-5772-4747",
  whatsapp: "6285157724747",
  whatsapp_display: "+62 851-5772-4747",
  instagram: "@deeaksara",
  instagram_url: "https://www.instagram.com/deeaksara/",
  opening_hours: {
    days: "Senin - Minggu (Setiap Hari)",
    open: "07:00",
    close: "22:00",
    display: "07:00 - 22:00 WIB"
  },
  facilities: [
    { title: "Wi-Fi Berkecepatan Tinggi", desc: "Koneksi internet kencang dan stabil untuk panggilan video, tugas kuliah, dan rapat kerja.", icon: "Wifi" },
    { title: "Banyak Stopkontak", desc: "Stopkontak tersedia di hampir setiap meja, siap menemani laptop dan gawai Anda tanpa takut kehabisan daya.", icon: "Zap" },
    { title: "Ruang Dalam Ber-AC", desc: "Area dalam ruangan yang sejuk, tenang, bebas asap rokok, cocok untuk bekerja dengan fokus dan belajar.", icon: "Wind" },
    { title: "Area Luar yang Asri", desc: "Area luar beratap yang teduh dengan sirkulasi udara alami dan tanaman hijau untuk mengobrol santai.", icon: "Trees" },
    { title: "Ramah Mahasiswa", desc: "Harga bersahabat untuk mahasiswa, suasana ramah untuk kelompok tugas, dan meja yang luas.", icon: "GraduationCap" },
    { title: "Ruang Kerja dan Rapat", desc: "Tempat favorit pekerja lepas dan pekerja jarak jauh di kawasan Surabaya Selatan dan Timur.", icon: "Laptop" },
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
      highlight: "Cabang kedua bernuansa lega dengan area luar dan dalam ruangan yang sejuk di Rungkut."
    }
  ] as Branch[]
};

export const MENU_CATEGORIES = [
  "Semua",
  "Makanan",
  "Camilan",
  "Minuman"
] as const;

export type MenuCategoryType = typeof MENU_CATEGORIES[number];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m-01",
    name: "Nasi Ayam Katsu BBQ",
    category: "Makanan",
    subCategory: "Nasi",
    price: 28000,
    description: "Ayam katsu dengan saus barbeku, nasi, dan salad kol serta wortel dengan mayones.",
    isAvailable: true
  },
  {
    id: "m-02",
    name: "Nasi Ayam Bawang 4.0",
    category: "Makanan",
    subCategory: "Nasi",
    price: 25000,
    description: "Ayam popcorn, nasi, timun, dan pelengkap sambal bawang.",
    image: nasiAyamImage,
    badge: "Favorit Pelanggan",
    isAvailable: true
  },
  {
    id: "m-03",
    name: "Nasi Ayam Mataholic",
    category: "Makanan",
    subCategory: "Nasi",
    price: 25000,
    description: "Ayam popcorn, nasi, timun, dan pelengkap sambal matah.",
    isAvailable: true
  },
  {
    id: "m-04",
    name: "Nasi Sarden",
    category: "Makanan",
    subCategory: "Nasi",
    price: 20000,
    description: "Nasi dan telur dadar dengan pelengkap sarden.",
    isAvailable: true
  },
  {
    id: "m-05",
    name: "Nasi Telur",
    category: "Makanan",
    subCategory: "Nasi",
    price: 15000,
    description: "Nasi dan telur dengan bumbu spesial, disajikan bersama kerupuk terasi.",
    isAvailable: true
  },
  {
    id: "m-06",
    name: "Mie Ayam Baper",
    category: "Makanan",
    subCategory: "Mie",
    price: 25000,
    description: "Mi goreng dengan bumbu spesial, pakcoy, kerupuk terasi, ayam popcorn, dan sambal bawang.",
    isAvailable: true
  },
  {
    id: "m-07",
    name: "Mie Katsu Santuy",
    category: "Makanan",
    subCategory: "Mie",
    price: 28000,
    description: "Mi goreng dengan bumbu spesial, pakcoy, kerupuk terasi, ayam katsu, dan sambal bawang.",
    image: mieKatsuImage,
    isAvailable: true
  },
  {
    id: "m-08",
    name: "Mie Kare Susu",
    category: "Makanan",
    subCategory: "Mie",
    price: 20000,
    description: "Mi kuah susu dengan cita rasa kare, telur rebus, pakcoy, rumput laut, dan bawang goreng.",
    isAvailable: true
  },
  {
    id: "m-09",
    name: "Mie Pas Di Kantong",
    category: "Makanan",
    subCategory: "Mie",
    price: 16000,
    description: "Mie dengan bumbu spesial, pakcoy, dan kerupuk terasi.",
    isAvailable: true
  },
  {
    id: "m-10",
    name: "Nasi",
    category: "Makanan",
    subCategory: "Tambahan Makanan",
    price: 5000,
    isAvailable: true
  },
  {
    id: "m-11",
    name: "Telur",
    category: "Makanan",
    subCategory: "Tambahan Makanan",
    price: 5000,
    isAvailable: true
  },
  {
    id: "m-12",
    name: "Sosis",
    category: "Makanan",
    subCategory: "Tambahan Makanan",
    price: 5000,
    isAvailable: true
  },
  {
    id: "m-13",
    name: "Sambal",
    category: "Makanan",
    subCategory: "Tambahan Makanan",
    price: 3000,
    isAvailable: true
  },
  {
    id: "m-14",
    name: "Kerupuk",
    category: "Makanan",
    subCategory: "Tambahan Makanan",
    price: 3000,
    isAvailable: true
  },
  {
    id: "m-15",
    name: "Platter Laris",
    category: "Camilan",
    subCategory: "Camilan",
    price: 28000,
    description: "Kentang goreng, gyoza, lumpia, dan bawang bombai goreng.",
    badge: "Favorit",
    isAvailable: true
  },
  {
    id: "m-16",
    name: "Roti Panggang Bae",
    category: "Camilan",
    subCategory: "Camilan",
    price: 28000,
    description: "Roti panggang klasik, sosis, selada, timun, tomat, jagung, dan telur dadar.",
    isAvailable: true
  },
  {
    id: "m-17",
    name: "Roti Panggang",
    category: "Camilan",
    subCategory: "Camilan",
    price: 16000,
    description: "Roti panggang klasik dengan pilihan rasa vanila, cokelat, dan keju.",
    isAvailable: true,
    variants: ["Vanila", "Cokelat", "Keju"]
  },
  {
    id: "m-18",
    name: "Usus Kriyuk",
    category: "Camilan",
    subCategory: "Camilan",
    price: 10000,
    isAvailable: true
  },
  {
    id: "m-19",
    name: "Basreng Pedaz",
    category: "Camilan",
    subCategory: "Camilan",
    price: 8000,
    isAvailable: true
  },
  {
    id: "m-20",
    name: "Keripik Kaca Pedaz",
    category: "Camilan",
    subCategory: "Camilan",
    price: 5000,
    isAvailable: true
  },
  {
    id: "m-21",
    name: "Kentang Goreng",
    category: "Camilan",
    subCategory: "Camilan",
    price: 18000,
    isAvailable: true
  },
  {
    id: "m-22",
    name: "Cireng",
    category: "Camilan",
    subCategory: "Camilan",
    price: 16000,
    isAvailable: true
  },
  {
    id: "m-23",
    name: "Otak-Otak",
    category: "Camilan",
    subCategory: "Camilan",
    price: 16000,
    isAvailable: true
  },
  {
    id: "m-24",
    name: "Salad Lab",
    category: "Camilan",
    subCategory: "Camilan",
    price: 28000,
    isAvailable: true
  },
  {
    id: "m-25",
    name: "Donat",
    category: "Camilan",
    subCategory: "Camilan",
    price: 8000,
    description: "Pilihan taburan: keju, gula bubuk, atau cokelat meses.",
    isAvailable: true,
    variants: ["Keju", "Gula Bubuk", "Cokelat Meses"]
  },
  {
    id: "m-26",
    name: "Cheese Cake",
    category: "Camilan",
    subCategory: "Camilan",
    price: 25000,
    isAvailable: true
  },
  {
    id: "m-27",
    name: "Dimsay",
    category: "Camilan",
    subCategory: "Camilan",
    price: 16000,
    description: "Dimsum dengan saus mentai.",
    isAvailable: true
  },
  {
    id: "m-28",
    name: "Kopi Aren",
    category: "Minuman",
    subCategory: "Kopi",
    price: 20000,
    image: kopiSusuImage,
    isAvailable: true,
    variants: ["Es"]
  },
  {
    id: "m-29",
    name: "Kopi Hazelnut",
    category: "Minuman",
    subCategory: "Kopi",
    price: 20000,
    isAvailable: true,
    variants: ["Es"]
  },
  {
    id: "m-30",
    name: "Kopi Matcha",
    category: "Minuman",
    subCategory: "Kopi",
    price: 20000,
    isAvailable: true,
    variants: ["Es"]
  },
  {
    id: "m-31",
    name: "Spanish Latte",
    category: "Minuman",
    subCategory: "Kopi",
    price: 16000,
    isAvailable: true,
    variants: ["Es"]
  },
  {
    id: "m-32",
    name: "Es Kopi / Americano",
    category: "Minuman",
    subCategory: "Kopi",
    price: 13000,
    isAvailable: true,
    variants: ["Es"]
  },
  {
    id: "m-33",
    name: "Kopi Butter",
    category: "Minuman",
    subCategory: "Kopi",
    price: 16000,
    isAvailable: true,
    variants: ["Panas"]
  },
  {
    id: "m-34",
    name: "Kopi Susu Tubruk",
    category: "Minuman",
    subCategory: "Kopi",
    price: 12000,
    isAvailable: true,
    variants: ["Panas"]
  },
  {
    id: "m-35",
    name: "Kopi Tubruk",
    category: "Minuman",
    subCategory: "Kopi",
    price: 8000,
    isAvailable: true,
    variants: ["Panas"]
  },
  {
    id: "m-36",
    name: "Extra Shoot",
    category: "Minuman",
    subCategory: "Tambahan Kopi",
    price: 5000,
    isAvailable: true
  },
  {
    id: "m-37",
    name: "Extra Aren",
    category: "Minuman",
    subCategory: "Tambahan Kopi",
    price: 3000,
    isAvailable: true
  },
  {
    id: "m-38",
    name: "Matcha",
    category: "Minuman",
    subCategory: "Non Kopi",
    priceOptions: [
      { label: "Es", price: 18000 },
      { label: "Panas", price: 18000 }
    ],
    image: kopiSusuImage,
    isAvailable: true
  },
  {
    id: "m-39",
    name: "Soklat",
    category: "Minuman",
    subCategory: "Non Kopi",
    priceOptions: [
      { label: "Es", price: 15000 },
      { label: "Panas", price: 18000 }
    ],
    isAvailable: true
  },
  {
    id: "m-40",
    name: "Soklat Hazelnut",
    category: "Minuman",
    subCategory: "Non Kopi",
    priceOptions: [
      { label: "Es", price: 18000 },
      { label: "Panas", price: 20000 }
    ],
    isAvailable: true
  },
  {
    id: "m-41",
    name: "Mochacino",
    category: "Minuman",
    subCategory: "Non Kopi",
    priceOptions: [
      { label: "Es", price: 18000 },
      { label: "Panas", price: 20000 }
    ],
    isAvailable: true
  },
  {
    id: "m-42",
    name: "Leci Yakult",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 18000,
    isAvailable: true
  },
  {
    id: "m-43",
    name: "Cocopandan Yakult",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 18000,
    isAvailable: true
  },
  {
    id: "m-44",
    name: "Es Setrup",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 12000,
    isAvailable: true
  },
  {
    id: "m-45",
    name: "Joshua",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 12000,
    isAvailable: true
  },
  {
    id: "m-46",
    name: "Soda Gembira",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 15000,
    isAvailable: true
  },
  {
    id: "m-47",
    name: "Coffee Beer",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 15000,
    isAvailable: true
  },
  {
    id: "m-48",
    name: "Air Mineral",
    category: "Minuman",
    subCategory: "Non Kopi",
    price: 8000,
    isAvailable: true
  },
  {
    id: "m-49",
    name: "Teh Kayu Manis",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    priceOptions: [
      { label: "Es", price: 12000 },
      { label: "Panas", price: 12000 }
    ],
    isAvailable: true
  },
  {
    id: "m-50",
    name: "Teh Lemon",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    priceOptions: [
      { label: "Es", price: 15000 },
      { label: "Panas", price: 15000 }
    ],
    isAvailable: true
  },
  {
    id: "m-51",
    name: "Teh Susu",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    priceOptions: [
      { label: "Es", price: 15000 },
      { label: "Panas", price: 15000 }
    ],
    isAvailable: true
  },
  {
    id: "m-52",
    name: "Teh",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    priceOptions: [
      { label: "Es", price: 8000 },
      { label: "Panas", price: 8000 }
    ],
    isAvailable: true
  },
  {
    id: "m-53",
    name: "Teh Thailand (Thai Tea)",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    price: 18000,
    isAvailable: true
  },
  {
    id: "m-54",
    name: "Teh Leci",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    price: 15000,
    isAvailable: true
  },
  {
    id: "m-55",
    name: "Sekoteng",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    price: 15000,
    isAvailable: true
  },
  {
    id: "m-56",
    name: "Wedang Uwuh",
    category: "Minuman",
    subCategory: "Teh & Tradisional",
    price: 15000,
    isAvailable: true
  }
];

export const formatMenuPrice = (item: MenuItem): string => {
  if (item.priceOptions?.length) {
    return item.priceOptions
      .map(({ label, price }) => `${label} ${formatRupiah(price)}`)
      .join(' / ');
  }

  return item.price === undefined ? '' : formatRupiah(item.price);
};

export const PROMOTIONS: Promotion[] = [
  {
    promotion_id: "promo-01",
    promotion_name: "Paket Belajar Hemat (Paket Nasi + Kopi)",
    subtitle: "Pilihan Nasi Favorit + Kopi Aren Segar",
    description: "Nikmati paduan mengenyangkan Nasi Ayam Bawang 4.0 atau Nasi Ayam Mataholic dengan Kopi Aren dingin dengan harga spesial hemat.",
    discount_tag: "Hemat Rp 6.000",
    start_date: "01 November 2026",
    end_date: "30 November 2026",
    status: "active",
    terms_and_conditions: [
      "Berlaku setiap hari dari jam 10:00 hingga 21:00 WIB.",
      "Berlaku untuk makan di tempat di cabang Ketintang maupun Pandugo.",
      "Tidak dapat digabungkan dengan promo potongan mahasiswa lainnya.",
      "Selama persediaan bahan harian masih tersedia."
    ]
  },
  {
    promotion_id: "promo-02",
    promotion_name: "Diskon 15% Hari Pelajar, Mahasiswa & Pekerja Jarak Jauh",
    subtitle: "Khusus pelajar, mahasiswa, dan pekerja jarak jauh",
    description: "Cukup tunjukkan Kartu Tanda Mahasiswa (KTM) atau kartu pelajar aktif Anda ke kasir saat memesan menu makanan dan minuman apa saja.",
    discount_tag: "Diskon 15%",
    start_date: "Setiap Senin - Kamis",
    end_date: "Berlaku Sepanjang Tahun",
    status: "active",
    terms_and_conditions: [
      "Wajib menunjukkan kartu mahasiswa/pelajar fisik atau digital yang masih berlaku.",
      "Berlaku untuk transaksi minimal Rp 30.000.",
      "Berlaku khusus untuk pemesanan makan di tempat.",
      "Berlaku di kedua cabang: Dee Aksara Ketintang & Pandugo."
    ]
  },
  {
    promotion_id: "promo-03",
    promotion_name: "Paket Nongkrong Berbagi dan 2 Es Teh",
    subtitle: "Paket lengkap dan 2 es teh untuk berdua",
    description: "Momen ngobrol bareng teman makin seru dengan Paket Laris (kentang, gyoza, lumpia, dan bawang bombai goreng) ditambah 2 gelas es teh.",
    discount_tag: "Hemat Rp 10.000",
    start_date: "01 November 2026",
    end_date: "15 Des 2026",
    status: "active",
    terms_and_conditions: [
      "Berlaku setiap hari tanpa batasan jam kunjungan.",
      "Berlaku di cabang Ketintang dan Pandugo.",
      "Bisa upgrade minuman teh ke Kopi Aren dengan tambahan biaya penyesuaian."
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
