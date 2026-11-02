import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Star } from 'lucide-react';
import { BUSINESS_INFO, MENU_ITEMS, PROMOTIONS, MenuItem } from '../data/deeAksaraData';
import { ProductCard } from '../components/ProductCard';
import heroImage from '../assets/images/hero_dee_aksara_moments.jpg';
import outdoorImage from '../assets/images/gallery_dee_aksara_outdoor.webp';
import interiorImage from '../assets/images/gallery_dee_aksara_interior.webp';
import diningImage from '../assets/images/gallery_dee_aksara_dining.webp';
import barImage from '../assets/images/gallery_dee_aksara_bar.webp';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onSelectProduct: (product: MenuItem) => void;
  onOpenWhatsApp: (branchName?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenWhatsApp
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const featuredProducts = MENU_ITEMS.filter((product) =>
    ['m-02', 'm-06', 'm-15', 'm-28'].includes(product.id)
  );
  const activePromo = PROMOTIONS[0];

  return (
    <div className="max-w-4xl mx-auto px-8 sm:px-10 py-10 sm:py-16 space-y-24">
      
      {/* 1. BAGIAN UTAMA */}
      <section className="space-y-10">
        
        {/* Judul dan pengantar */}
        <div className="space-y-4 max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#1F9998]/20 bg-[#E3EDE9] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#167271]">
            #SpotProduktif
          </span>
          <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#263A3A] tracking-tight leading-[1.15] text-balance">
            Ruang nyaman untuk belajar, bekerja, dan menikmati setiap momen.
          </h1>

          <p className="text-sm sm:text-base text-[#263A3A]/75 leading-relaxed font-body">
            Tempat di mana setiap tegukan punya cerita. Racikan kopi terbaik, suasana hangat, dan momen yang tak terlupakan menunggumu di sini.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium">
            <button
              onClick={() => onNavigate('menu')}
              className="px-6 py-3 rounded-full bg-[#263A3A] hover:bg-[#1F9998] text-white transition-all duration-200 flex items-center gap-2"
            >
              <span>Lihat Menu Kami</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigate('branches')}
              className="px-5 py-3 rounded-full border border-[#263A3A]/20 hover:border-[#1F9998] text-[#263A3A] hover:text-[#1F9998] transition-colors flex items-center gap-1.5"
            >
              <span>Ketintang & Pandugo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Foto suasana */}
        <div className="relative rounded-2xl overflow-hidden border border-[#263A3A]/10 bg-[#EAE8E1] aspect-16/9 sm:aspect-21/10 shadow-xs">
          <img
            src={heroImage}
            alt="Pengunjung Dee Aksara menikmati minuman bersama"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-md text-[11px] text-[#263A3A]/80 border border-black/5 flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span className="font-semibold text-[#263A3A]">4.9</span>
            <span className="text-slate-400">·</span>
            <span>900+ ulasan Google Maps</span>
          </div>
        </div>

        {/* Ringkasan informasi */}
        <div className="grid grid-cols-3 divide-x divide-[#263A3A]/10 py-6 border-y border-[#263A3A]/10 text-center">
          <div className="px-2">
            <div className="font-heading font-semibold text-lg sm:text-xl text-[#263A3A]">4.9 ★</div>
            <div className="text-[11px] text-[#263A3A]/60 mt-0.5">Rating Konsisten</div>
          </div>
          <div className="px-2">
            <div className="font-heading font-semibold text-lg sm:text-xl text-[#263A3A]">2 Lokasi</div>
            <div className="text-[11px] text-[#263A3A]/60 mt-0.5">Ketintang & Pandugo</div>
          </div>
          <div className="px-2">
            <div className="font-heading font-semibold text-lg sm:text-xl text-[#263A3A]">07:00 – 22:00</div>
            <div className="text-[11px] text-[#263A3A]/60 mt-0.5">Buka Setiap Hari</div>
          </div>
        </div>

      </section>

      {/* 2. SOROTAN PROMO */}
      {activePromo && (
        <section className="p-6 sm:p-8 rounded-2xl bg-white border border-[#263A3A]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-heading font-semibold text-lg text-[#263A3A]">
              {activePromo.promotion_name}
            </h2>
            <p className="text-xs text-[#263A3A]/70 leading-relaxed">
              {activePromo.description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('promotions')}
              className="text-xs font-semibold text-[#1F9998] hover:underline flex items-center gap-1"
            >
              <span>Ketentuan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenWhatsApp()}
              className="px-4 py-2 rounded-lg bg-[#1F9998] hover:bg-[#167271] text-white text-xs font-medium transition-colors"
            >
              Tanya via WA
            </button>
          </div>
        </section>
      )}

      {/* 3. PRATINJAU MENU UNGGULAN */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#263A3A]/10 pb-4">
          <div>
            <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
              Sajian Unggulan Dee Aksara
            </h2>
          </div>
          <button
            onClick={() => onNavigate('menu')}
            className="text-xs font-medium text-[#1F9998] hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Semua Sajian</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Daftar menu unggulan */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={() => onNavigate('menu')}
            className="px-6 py-2.5 rounded-full border border-[#263A3A]/20 hover:border-[#1F9998] text-[#263A3A] hover:text-[#1F9998] text-xs font-medium transition-colors inline-flex items-center gap-2"
          >
            <span>Buka Seluruh Daftar Sajian</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 4. PRATINJAU GALERI */}
      <section className="space-y-6 border-t border-[#263A3A]/10 pt-16">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
              Sepintas Dee Aksara
            </h2>
            <p className="text-xs text-[#263A3A]/70">
              Suasana nyaman dan sajian untuk menemani harimu.
            </p>
          </div>
          <button
            onClick={() => onNavigate('gallery')}
            className="shrink-0 text-xs font-medium text-[#1F9998] hover:underline flex items-center gap-1"
          >
            <span>Lihat Galeri</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { src: outdoorImage, alt: 'Area luar Dee Aksara' },
            { src: barImage, alt: 'Area bar Dee Aksara' },
            { src: diningImage, alt: 'Area dining Dee Aksara' },
            { src: heroImage, alt: 'Suasana interior Dee Aksara' },
          ].map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => onNavigate('gallery')}
              className="overflow-hidden rounded-xl border border-[#263A3A]/10 bg-[#EAE8E1] aspect-square"
              aria-label={`Lihat galeri: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="gallery-image w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </section>

      {/* 5. PHILOSOPHY & CONVENIENCE */}
      <section className="space-y-8 border-t border-[#263A3A]/10 pt-16">
        <div className="max-w-xl space-y-2">
          <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
            Diciptakan untuk Produktivitas Tanpa Hambatan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs text-[#263A3A]/75 leading-relaxed">
          <div className="space-y-1.5 pb-4 border-b border-[#263A3A]/8">
            <div className="font-heading font-semibold text-sm text-[#263A3A]">
              01. Stopkontak & Wi-Fi Berkecepatan Tinggi
            </div>
            <p>
              Setiap meja dilengkapi colokan listrik yang mudah dijangkau. Jaringan internet stabil siap mendukung konferensi video, pengunggahan berkas besar, dan pengerjaan tugas kuliah.
            </p>
          </div>

          <div className="space-y-1.5 pb-4 border-b border-[#263A3A]/8">
            <div className="font-heading font-semibold text-sm text-[#263A3A]">
              02. Suasana Tenang & Ramah Mahasiswa
            </div>
            <p>
              Akustik ruang yang terjaga dan musik latar yang menenangkan. Pilihan tepat bagi Anda yang butuh fokus tinggi tanpa kebisingan yang mengganggu.
            </p>
          </div>

          <div className="space-y-1.5 pb-4 border-b border-[#263A3A]/8">
            <div className="font-heading font-semibold text-sm text-[#263A3A]">
              03. Ruang Dalam Sejuk & Area Luar Asri
            </div>
            <p>
              Pilihan ruang ber-AC yang nyaman serta area luar dengan tanaman hijau alami untuk sirkulasi udara segar saat beristirahat dan berdiskusi santai.
            </p>
          </div>

          <div className="space-y-1.5 pb-4 border-b border-[#263A3A]/8">
            <div className="font-heading font-semibold text-sm text-[#263A3A]">
              04. Hidangan Nikmat & Aneka Minuman
            </div>
            <p>
              Kombinasi makanan gurih seperti Nasi Ayam Bawang 4.0, camilan renyah, dan Kopi Aren khas yang menyegarkan.
            </p>
          </div>
        </div>
      </section>

      {/* 6. PRACTICAL VISIT INFORMATION */}
      <section className="space-y-6 border-t border-[#263A3A]/10 pt-16">
        <div className="max-w-xl space-y-2">
          <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
            Informasi Sebelum Berkunjung
          </h2>
          <p className="text-sm text-[#263A3A]/70">
            Hal praktis untuk membantu merencanakan kunjungan ke Dee Aksara.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-white border border-[#263A3A]/8 space-y-1">
            <h3 className="font-heading font-semibold text-sm text-[#263A3A]">Jam Operasional</h3>
            <p className="text-xs text-[#263A3A]/70">
              {BUSINESS_INFO.opening_hours.days}, {BUSINESS_INFO.opening_hours.display}.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white border border-[#263A3A]/8 space-y-1">
            <h3 className="font-heading font-semibold text-sm text-[#263A3A]">Fasilitas</h3>
            <p className="text-xs text-[#263A3A]/70">
              Wi-Fi, stopkontak, musholla, toilet, dan area parkir tersedia.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white border border-[#263A3A]/8 space-y-1">
            <h3 className="font-heading font-semibold text-sm text-[#263A3A]">Dua Lokasi di Surabaya</h3>
            <p className="text-xs text-[#263A3A]/70">
              Kunjungi cabang Ketintang atau Pandugo dan lihat petunjuk arah di halaman cabang.
            </p>
            <button
              onClick={() => onNavigate('branches')}
              className="pt-1 text-xs font-semibold text-[#1F9998] hover:underline inline-flex items-center gap-1"
            >
              Lihat alamat & peta
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 rounded-xl bg-[#E3EDE9]">
          <p className="text-xs text-[#263A3A]/80">
            Ingin menanyakan ketersediaan meja atau reservasi? Hubungi barista kami terlebih dahulu.
          </p>
          <button
            onClick={() => onOpenWhatsApp()}
            className="shrink-0 text-xs font-semibold text-[#1F9998] hover:underline inline-flex items-center gap-1"
          >
            Tanya via WhatsApp
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 7. BRANCHES LOCATOR */}
      <section className="space-y-8 border-t border-[#263A3A]/10 pt-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
              Kunjungi Cabang Dee Aksara
            </h2>
          </div>
          <button
            onClick={() => onNavigate('branches')}
            className="text-xs font-medium text-[#1F9998] hover:underline flex items-center gap-1"
          >
            <span>Detail & Peta</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BUSINESS_INFO.branches.map((b) => (
            <div 
              key={b.id} 
              className="p-6 rounded-2xl bg-white border border-[#263A3A]/8 hover:border-[#1F9998]/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[#1F9998] tracking-wider uppercase font-heading">
                    {b.id === 'ketintang' ? 'Surabaya Selatan' : 'Surabaya Timur'}
                  </span>
                  <span className="text-xs text-[#263A3A] font-semibold font-mono">
                    ★ {b.rating} ({b.review_count})
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#263A3A]">
                  {b.name}
                </h3>
                <p className="text-xs text-[#263A3A]/70 leading-relaxed">
                  {b.address}
                </p>
                <div className="text-[11px] text-[#263A3A]/60 pt-1">
                  Buka setiap hari: {b.opening_hours}
                </div>
              </div>

              <div className="pt-3 border-t border-[#263A3A]/6 flex items-center justify-between">
                <a
                  href={b.google_maps}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#1F9998] hover:underline flex items-center gap-1"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onOpenWhatsApp(b.id === 'ketintang' ? 'Ketintang' : 'Pandugo')}
                  className="text-xs text-[#263A3A]/70 hover:text-[#263A3A] font-medium"
                >
                  Chat Cabang
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="space-y-6 border-t border-[#263A3A]/10 pt-16">
        <div className="max-w-xl space-y-2">
          <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
            Pertanyaan yang Sering Ditanyakan
          </h2>
        </div>

        <div className="divide-y divide-[#263A3A]/10 border-y border-[#263A3A]/10">
          {[
            {
              question: 'Apakah bisa reservasi untuk rombongan?',
              answer: 'Hubungi barista melalui WhatsApp untuk menanyakan ketersediaan meja dan ketentuan reservasi rombongan.'
            },
            {
              question: 'Apakah tersedia layanan takeaway atau delivery?',
              answer: 'Pilihan layanan dapat berbeda. Silakan hubungi barista melalui WhatsApp untuk memastikan layanan yang tersedia.'
            },
            {
              question: 'Metode pembayaran apa saja yang diterima?',
              answer: 'Untuk informasi metode pembayaran terbaru, silakan konfirmasi langsung kepada barista melalui WhatsApp.'
            },
            {
              question: 'Bagaimana cara mengetahui kandungan alergen pada menu?',
              answer: 'Tanyakan bahan dan kemungkinan alergen kepada barista sebelum memesan agar informasinya dapat dikonfirmasi untuk menu yang dipilih.'
            }
          ].map(({ question, answer }, index) => {
            const isOpen = openFaq === index;

            return (
              <div key={question} className="py-4">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full cursor-pointer font-heading font-semibold text-sm text-[#263A3A] flex items-center justify-between gap-4 text-left"
                  >
                    {question}
                    <span
                      aria-hidden="true"
                      className={`text-[#1F9998] transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p
                    id={`faq-answer-${index}`}
                    className="pt-3 text-xs leading-relaxed text-[#263A3A]/70"
                  >
                    {answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <a
          href={BUSINESS_INFO.instagram_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F9998] hover:underline"
        >
          <Instagram className="w-4 h-4" />
          Ikuti Dee Aksara di Instagram {BUSINESS_INFO.instagram}
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </section>

    </div>
  );
};
