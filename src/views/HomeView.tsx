import React from 'react';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS_INFO, MENU_ITEMS, PROMOTIONS, MenuItem } from '../data/deeAksaraData';
import { ProductCard } from '../components/ProductCard';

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
  const featuredProducts = MENU_ITEMS.slice(0, 4);
  const activePromo = PROMOTIONS[0];

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-16 space-y-24">
      
      {/* 1. HERO SECTION (Editorial, Minimalist & Centered Elegance) */}
      <section className="space-y-10">
        
        {/* Editorial Kicker & Heading */}
        <div className="space-y-4 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#1F9998] font-heading">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1F9998]" />
            <span>Dee Aksara Surabaya · Est. 2023</span>
          </div>

          <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#263A3A] tracking-tight leading-[1.15] text-balance">
            Your cozy space to study, work, and enjoy every moment.
          </h1>

          <p className="text-sm sm:text-base text-[#263A3A]/75 leading-relaxed font-body">
            Kafe bernuansa tenang di Surabaya Selatan dan Timur. Dirancang dengan stopkontak di setiap sudut, koneksi internet berkecepatan tinggi, serta aneka hidangan hangat dan kopi susu khas gula aren.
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

        {/* Serene Framed Photograph */}
        <div className="relative rounded-2xl overflow-hidden border border-[#263A3A]/10 bg-[#EAE8E1] aspect-16/9 sm:aspect-21/10 shadow-xs">
          <img
            src="/src/assets/images/hero_dee_aksara_cafe_1793449600635.jpg"
            alt="Interior kafe Dee Aksara yang tenang dan hangat di Surabaya"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-md text-[11px] text-[#263A3A]/80 border border-black/5 flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
            <span className="font-semibold text-[#263A3A]">4.9</span>
            <span className="text-slate-400">·</span>
            <span>900+ ulasan Google Maps</span>
          </div>
        </div>

        {/* Quiet Minimalist Proof Strip */}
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

      {/* 2. REFINED PROMO NOTE */}
      {activePromo && (
        <section className="p-6 sm:p-8 rounded-2xl bg-white border border-[#263A3A]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-[#1F9998]">
              <span>Promo Aktif</span>
              <span>·</span>
              <span>{activePromo.discount_tag}</span>
            </div>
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

      {/* 3. FEATURED MENU PREVIEW (Display Only) */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#263A3A]/10 pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
              Pilihan Favorit
            </span>
            <h2 className="font-heading font-semibold text-2xl text-[#263A3A] mt-1">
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

        {/* 2x2 Grid Display Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

      {/* 4. PHILOSOPHY & CONVENIENCE */}
      <section className="space-y-8 border-t border-[#263A3A]/10 pt-16">
        <div className="max-w-xl space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
            Kenyamanan Bekerja & Belajar
          </span>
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
              Setiap meja dilengkapi akses colokan listrik yang mudah dijangkau. Jaringan internet stabil siap mendukung video conference, upload file besar, dan pengerjaan tugas kuliah.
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
              03. Area Indoor Sejuk & Semi-Outdoor Asri
            </div>
            <p>
              Pilihan ruang ber-AC yang nyaman serta area semi-outdoor dengan tanaman hijau alami untuk sirkulasi udara segar saat rehat diskusi santai.
            </p>
          </div>

          <div className="space-y-1.5 pb-4 border-b border-[#263A3A]/8">
            <div className="font-heading font-semibold text-sm text-[#263A3A]">
              04. Hidangan Nikmat & Aneka Minuman
            </div>
            <p>
              Kombinasi makanan gurih seperti Nasi Ayam Bawang, camilan renyah, dan racikan kopi susu aren khas yang menyegarkan.
            </p>
          </div>
        </div>
      </section>

      {/* 5. BRANCHES LOCATOR */}
      <section className="space-y-8 border-t border-[#263A3A]/10 pt-16">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
              Dua Titik di Surabaya
            </span>
            <h2 className="font-heading font-semibold text-2xl text-[#263A3A] mt-1">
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

    </div>
  );
};
