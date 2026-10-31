import React, { useState } from 'react';
import { Clock, ExternalLink, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, Branch } from '../data/deeAksaraData';

interface BranchesViewProps {
  onOpenWhatsApp: (branchName?: string) => void;
}

export const BranchesView: React.FC<BranchesViewProps> = ({ onOpenWhatsApp }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeMapId, setActiveMapId] = useState<string>('ketintang');

  const handleCopyAddress = (branch: Branch) => {
    navigator.clipboard.writeText(branch.address);
    setCopiedId(branch.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-16 space-y-12">
      
      {/* 1. Header */}
      <div className="space-y-3 border-b border-[#263A3A]/10 pb-8">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F9998] font-heading block">
          Lokasi & Arah
        </span>
        <h1 className="font-heading font-semibold text-3xl sm:text-4xl text-[#263A3A] tracking-tight">
          Cabang Dee Aksara Surabaya
        </h1>
        <p className="text-xs sm:text-sm text-[#263A3A]/70 max-w-xl">
          Tersedia di dua lokasi strategis: Ketintang (Surabaya Selatan) dan Pandugo (Surabaya Timur).
        </p>
      </div>

      {/* 2. Branch Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {BUSINESS_INFO.branches.map((branch) => {
          const isCopied = copiedId === branch.id;
          const isSelected = activeMapId === branch.id;

          return (
            <div
              key={branch.id}
              className={`p-6 sm:p-7 rounded-2xl bg-white border transition-all flex flex-col justify-between space-y-6 ${
                isSelected ? 'border-[#1F9998] ring-1 ring-[#1F9998]/30 shadow-xs' : 'border-[#263A3A]/8'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#1F9998] uppercase tracking-wider font-heading">
                    {branch.district}
                  </span>
                  <span className="text-xs font-semibold text-[#263A3A] font-mono">
                    ★ {branch.rating} ({branch.review_count})
                  </span>
                </div>

                <h2 className="font-heading font-semibold text-xl text-[#263A3A]">
                  {branch.name}
                </h2>

                <p className="text-xs text-[#263A3A]/70 leading-relaxed">
                  {branch.address}
                </p>

                <div className="flex items-center justify-between text-xs text-[#263A3A]/60 pt-2 border-t border-[#263A3A]/6">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1F9998]" />
                    <span>{branch.opening_hours}</span>
                  </div>
                  <button
                    onClick={() => handleCopyAddress(branch)}
                    className="text-[11px] text-[#1F9998] hover:underline flex items-center gap-1 font-medium"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-700">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-[#263A3A]/6">
                <a
                  href={branch.google_maps}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#1F9998] hover:underline flex items-center gap-1"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveMapId(branch.id)}
                    className={`text-xs px-2.5 py-1 rounded transition-colors ${
                      isSelected ? 'bg-[#263A3A] text-white' : 'text-[#263A3A]/70 hover:bg-[#263A3A]/5'
                    }`}
                  >
                    Peta
                  </button>
                  <button
                    onClick={() => onOpenWhatsApp(branch.id === 'ketintang' ? 'Ketintang' : 'Pandugo')}
                    className="text-xs text-[#263A3A]/70 hover:text-[#263A3A] font-medium"
                  >
                    Chat
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Interactive Embedded Google Maps Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#263A3A]">
            Peta Lokasi: <strong>{activeMapId === 'ketintang' ? 'Dee Aksara Ketintang' : 'Dee Aksara Pandugo'}</strong>
          </span>
          <a
            href={activeMapId === 'ketintang' ? BUSINESS_INFO.branches[0].google_maps : BUSINESS_INFO.branches[1].google_maps}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#1F9998] hover:underline flex items-center gap-1 font-medium"
          >
            <span>Buka di Aplikasi Google Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-[#263A3A]/10 bg-[#EAE8E1]">
          <iframe
            title={`Peta Lokasi ${activeMapId === 'ketintang' ? 'Ketintang' : 'Pandugo'}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              activeMapId === 'ketintang' 
                ? 'Jl. Ketintang Sel. No.47, Karah, Kec. Jambangan, Surabaya' 
                : 'Jl. Raya Pandugo, Medokan Ayu, Kec. Rungkut, Surabaya'
            )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

    </div>
  );
};
