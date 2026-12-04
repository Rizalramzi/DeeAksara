import React from 'react';
import { ArrowUpRight, Instagram, LockKeyhole } from 'lucide-react';
import { BUSINESS_INFO } from '../data/deeAksaraData';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenWhatsApp: (branchName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWhatsApp }) => {
  return (
    <footer className="border-t border-[#263A3A]/10 bg-[#F2EFE9] text-[#263A3A] text-xs">
      <div className="max-w-4xl mx-auto px-8 sm:px-10 py-12 sm:py-16 space-y-10">
        
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
          
          {/* Identitas dan slogan */}
          <div className="sm:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/image_4f195820.webp"
                alt="Logo Dee Aksara"
                width="36"
                height="36"
                className="w-9 h-9 rounded-md object-contain"
              />
              <span className="font-heading font-semibold text-base text-[#263A3A] tracking-tight">
                dee aksara
              </span>
            </div>
            <p className="text-xs text-[#263A3A]/70 leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline}. Kafe dan ruang kerja tenang di Surabaya Selatan & Timur.
            </p>
            <div className="pt-2 text-[11px] text-[#263A3A]/60">
              Setiap Hari 07:00 – 22:00 WIB
            </div>
          </div>

          {/* Cabang */}
          <div className="sm:col-span-4 space-y-2 text-xs">
            <span className="font-heading font-semibold text-[#263A3A] uppercase tracking-wider text-[11px] block">
              Lokasi Cabang
            </span>
            <div className="space-y-1.5 text-[#263A3A]/75">
              <div>
                <strong>Ketintang:</strong> Jl. Ketintang Sel. No.47, Surabaya
              </div>
              <div>
                <strong>Pandugo:</strong> Jl. Raya Pandugo, Rungkut, Surabaya
              </div>
            </div>
          </div>

          {/* Tautan dan WhatsApp */}
          <div className="sm:col-span-3 space-y-2 text-xs">
            <span className="font-heading font-semibold text-[#263A3A] uppercase tracking-wider text-[11px] block">
              Navigasi
            </span>
            <div className="flex flex-col space-y-1.5 text-[#263A3A]/70">
              <button onClick={() => onNavigate('menu')} className="text-left hover:text-[#1F9998] transition-colors">
                Menu Digital
              </button>
              <button onClick={() => onNavigate('gallery')} className="text-left hover:text-[#1F9998] transition-colors">
                Galeri
              </button>
              <button onClick={() => onNavigate('promotions')} className="text-left hover:text-[#1F9998] transition-colors">
                Promo Aktif
              </button>
              <button onClick={() => onNavigate('branches')} className="text-left hover:text-[#1F9998] transition-colors">
                Cabang & Peta
              </button>
              <a
                href={BUSINESS_INFO.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-left hover:text-[#1F9998] transition-colors inline-flex items-center gap-1"
              >
                <Instagram className="w-3 h-3" />
                Instagram {BUSINESS_INFO.instagram}
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <button 
                onClick={() => onOpenWhatsApp()} 
                className="text-left text-[#1F9998] font-medium hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>WhatsApp Barista</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

        </div>

        {/* Hak cipta */}
        <div className="pt-8 border-t border-[#263A3A]/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#263A3A]/50">
          <p>© {new Date().getFullYear()} Dee Aksara. Hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <p>Situs web promosi dan menu digital resmi</p>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="inline-flex items-center gap-1 text-[#263A3A]/45 transition-colors hover:text-[#167271]"
            >
              <LockKeyhole className="h-3 w-3" />
              Login staf
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
