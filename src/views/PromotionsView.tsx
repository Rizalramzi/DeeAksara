import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import { PROMOTIONS, Promotion, BUSINESS_INFO } from '../data/deeAksaraData';

interface PromotionsViewProps {
  onOpenWhatsApp: (branchName?: string) => void;
  onNavigate: (view: string) => void;
}

export const PromotionsView: React.FC<PromotionsViewProps> = ({
  onOpenWhatsApp
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(PROMOTIONS[0]?.promotion_id || null);

  const toggleTerms = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleClaimPromo = (promo: Promotion) => {
    const msg = `Halo Dee Aksara!\nSaya tertarik dengan promo *${promo.promotion_name}* (${promo.discount_tag}). Apakah masih aktif di cabang Ketintang/Pandugo hari ini? Terima kasih!`;
    const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-16 space-y-12">
      
      {/* 1. Header */}
      <div className="space-y-3 border-b border-[#263A3A]/10 pb-8">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
          Penawaran Terbatas
        </span>
        <h1 className="font-heading font-semibold text-3xl sm:text-4xl text-[#263A3A] tracking-tight">
          Promo Aktif Dee Aksara
        </h1>
        <p className="text-xs sm:text-sm text-[#263A3A]/70 max-w-xl">
          Penawaran spesial untuk santap di tempat (Dine-in) di cabang Ketintang dan Pandugo Surabaya. Cukup sebutkan promo ini saat memesan di kasir.
        </p>
      </div>

      {/* 2. Promotions Stack */}
      <div className="space-y-6">
        {PROMOTIONS.map((promo) => {
          const isExpanded = expandedId === promo.promotion_id;

          return (
            <article
              key={promo.promotion_id}
              className="bg-white rounded-2xl border border-[#263A3A]/8 p-6 sm:p-8 space-y-5 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] text-[#1F9998] font-semibold tracking-wider uppercase font-heading">
                    <span>{promo.discount_tag}</span>
                    <span>·</span>
                    <span className="text-[#263A3A]/50 lowercase">berlaku di kedua cabang</span>
                  </div>
                  <h2 className="font-heading font-semibold text-xl text-[#263A3A]">
                    {promo.promotion_name}
                  </h2>
                  <p className="text-xs text-[#263A3A]/60">
                    {promo.subtitle}
                  </p>
                </div>

                <div className="text-left sm:text-right text-xs text-[#263A3A]/60 shrink-0 font-mono">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-sans">Periode</span>
                  <span>{promo.start_date} – {promo.end_date}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#263A3A]/75 leading-relaxed">
                {promo.description}
              </p>

              {/* Terms & Conditions Accordion */}
              <div className="pt-3 border-t border-[#263A3A]/6">
                <button
                  type="button"
                  onClick={() => toggleTerms(promo.promotion_id)}
                  className="flex items-center gap-1.5 text-xs text-[#1F9998] font-medium hover:underline focus:outline-none"
                >
                  <span>Syarat & Ketentuan ({promo.terms_and_conditions.length})</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {isExpanded && (
                  <ul className="mt-3 space-y-1.5 text-xs text-[#263A3A]/70 pl-4 list-disc marker:text-[#1F9998] animate-in fade-in duration-150">
                    {promo.terms_and_conditions.map((term, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {term}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-[#263A3A]/50">
                  Dikelola langsung oleh manajemen Dee Aksara
                </span>
                <button
                  onClick={() => handleClaimPromo(promo)}
                  className="text-xs font-semibold text-[#1F9998] hover:underline flex items-center gap-1"
                >
                  <span>Konfirmasi via WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

    </div>
  );
};
