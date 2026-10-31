import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/deeAksaraData';
import heroImage from '../assets/images/hero_dee_aksara_cafe_1793449600635.webp';
import nasiAyamImage from '../assets/images/food_nasi_ayam_bawang_1793449600900.webp';
import mieKatsuImage from '../assets/images/food_mie_baper_katsu_1793449602443.webp';
import kopiSusuImage from '../assets/images/beverage_kopi_susu_matcha_1793449602583.webp';

interface AboutViewProps {
  onNavigate: (view: string) => void;
  onOpenWhatsApp: (branchName?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenWhatsApp }) => {
  return (
    <div className="max-w-4xl mx-auto px-8 sm:px-10 py-10 sm:py-16 space-y-16">
      
      {/* 1. Header */}
      <div className="space-y-3 border-b border-[#263A3A]/10 pb-8">
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl text-[#263A3A] tracking-tight">
          Cerita di Balik Dee Aksara
        </h1>
        <p className="text-sm sm:text-base text-[#263A3A]/75 max-w-xl leading-relaxed">
          {BUSINESS_INFO.tagline}.
        </p>
      </div>

      {/* 2. Photo & Narrative Spread */}
      <div className="space-y-8">
        <div className="rounded-2xl overflow-hidden border border-[#263A3A]/10 aspect-16/9 bg-[#EAE8E1]">
          <img
            src={heroImage}
            alt="Interior Dee Aksara Cafe Surabaya"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-sm text-[#263A3A]/80 leading-relaxed items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="font-heading font-semibold text-xl sm:text-2xl text-[#263A3A] leading-snug">
              Sebuah ruang ketiga di antara kesibukan kampus dan penatnya rutinitas harian.
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#263A3A]/8 flex items-center gap-4">
              <img
                src="/assets/aistudio/image_4f195820.webp"
                alt="Logo Resmi Dee Aksara"
                width="64"
                height="64"
                className="w-16 h-16 rounded-xl object-contain shadow-xs shrink-0"
              />
              <div className="text-xs space-y-0.5">
                <span className="font-heading font-semibold text-[#263A3A] block">Identitas Logo</span>
                <p className="text-[#263A3A]/70 text-[11px] leading-relaxed">
                  Siluet teko teh melambangkan kehangatan dan ketenangan, menaungi rangkaian aksara yang kokoh.
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 space-y-4">
            <p>
              Kata <strong>&quot;Aksara&quot;</strong> melambangkan huruf dan rangkaian kata. Di Dee Aksara, kami percaya bahwa setiap orang yang duduk di sudut meja kami sedang menuliskan bab penting dalam hidupnya—mulai dari skripsi mahasiswa, rencana bisnis perintis, hingga obrolan santai mempererat persahabatan.
            </p>
            <p>
              Dengan palet warna <strong>Ocean Teal (#1F9998)</strong> yang menghadirkan fokus serta <strong>Warm Cream (#F5F3ED)</strong> yang memberikan kenyamanan layaknya di rumah sendiri, Dee Aksara dirancang untuk menemani setiap detak proses Anda.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Facilities Minimalist List */}
      <div className="space-y-6 border-t border-[#263A3A]/10 pt-12">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
          Fasilitas Ruang
        </span>
        <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
          Kenyamanan Tanpa Kompromi
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#263A3A]/75">
          {BUSINESS_INFO.facilities.map((fac, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border border-[#263A3A]/8 space-y-1">
              <span className="font-heading font-semibold text-[#263A3A] block text-sm">
                {fac.title}
              </span>
              <p className="leading-relaxed">
                {fac.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Minimalist Photography Grid */}
      <div className="space-y-6 border-t border-[#263A3A]/10 pt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-heading font-semibold text-xl text-[#263A3A]">
            Kelezatan yang Menyertai Fokus Anda
          </h2>
          <button
            onClick={() => onNavigate('menu')}
            className="text-xs font-semibold text-[#1F9998] hover:underline flex items-center gap-1"
          >
            <span>Buka Menu</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl overflow-hidden aspect-square border border-[#263A3A]/10 bg-[#EAE8E1]">
            <img
              src={nasiAyamImage}
              alt="Nasi Ayam Bawang 4.0"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-square border border-[#263A3A]/10 bg-[#EAE8E1]">
            <img
              src={mieKatsuImage}
              alt="Mie Katsu Santuy"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden aspect-square border border-[#263A3A]/10 bg-[#EAE8E1]">
            <img
              src={kopiSusuImage}
              alt="Kopi Susu & Matcha"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

    </div>
  );
};
