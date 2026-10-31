import React, { useState } from 'react';
import { formatMenuPrice, formatRupiah, MenuItem, BUSINESS_INFO } from '../data/deeAksaraData';
import { X, ArrowUpRight, Check, Coffee } from 'lucide-react';

interface ProductDetailModalProps {
  product: MenuItem | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<'ketintang' | 'pandugo'>('ketintang');
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const handleAskWhatsApp = () => {
    let msg = `Halo Dee Aksara!\nSaya ingin tanya tentang menu *${product.name}*.\n`;
    if (selectedVariant) {
      msg += `Varian yang diminati: ${selectedVariant}\n`;
    }
    msg += `Apakah hari ini tersedia di cabang ${selectedBranch === 'ketintang' ? 'Ketintang' : 'Pandugo'}?`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-xl border border-[#263A3A]/10 relative flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 text-[#263A3A] hover:bg-white flex items-center justify-center shadow-xs transition-colors"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="overflow-y-auto">
          {/* Photo */}
          <div className="relative aspect-16/10 w-full bg-[#EAE8E1]">
            {product.image && !imgError ? (
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F1EFE9]">
                <Coffee className="w-8 h-8 text-[#263A3A]/30 mb-2 stroke-[1.5]" />
                <span className="text-xs text-[#263A3A]/50 font-heading">Dee Aksara</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-[#263A3A]/50">
                <span>{product.category} · {product.subCategory}</span>
                <span>{product.isAvailable ? 'Menu Tersedia' : 'Habis Sementara'}</span>
              </div>

              <div className="pt-1">
                <h2 className="font-heading font-semibold text-2xl text-[#263A3A]">
                  {product.name}
                </h2>
                <p className="text-sm font-semibold text-[#1F9998]">
                  {formatMenuPrice(product)}
                </p>
              </div>
            </div>

            {/* Complete Full Description */}
            {product.description && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#263A3A]/60 block font-heading">
                  Deskripsi Lengkap
                </span>
                <p className="text-xs sm:text-sm text-[#263A3A]/80 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Variants */}
            {((product.variants?.length ?? 0) > 0 || (product.priceOptions?.length ?? 0) > 0) && (
              <div className="space-y-2 pt-2 border-t border-[#263A3A]/8">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#263A3A]/60 block font-heading">
                  Pilihan Varian / Penyajian
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants?.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v === selectedVariant ? null : v)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                        selectedVariant === v
                          ? 'border-[#1F9998] bg-[#E3EDE9] text-[#1F9998] font-medium'
                          : 'border-[#263A3A]/15 text-[#263A3A]/80 hover:border-[#263A3A]/30'
                      }`}
                    >
                      {selectedVariant === v && <Check className="w-3 h-3" />}
                      <span>{v}</span>
                    </button>
                  ))}
                  {product.priceOptions?.map(({ label, price }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSelectedVariant(label === selectedVariant ? null : label)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                        selectedVariant === label
                          ? 'border-[#1F9998] bg-[#E3EDE9] text-[#1F9998] font-medium'
                          : 'border-[#263A3A]/15 text-[#263A3A]/80 hover:border-[#263A3A]/30'
                      }`}
                    >
                      {selectedVariant === label && <Check className="w-3 h-3" />}
                      <span>{label} · {formatRupiah(price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Branch selector */}
            <div className="space-y-2 pt-2 border-t border-[#263A3A]/8">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#263A3A]/60 block font-heading">
                Pilih Cabang untuk Konfirmasi Ketersediaan
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedBranch('ketintang')}
                  className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                    selectedBranch === 'ketintang'
                      ? 'border-[#1F9998] bg-[#E3EDE9] text-[#1F9998] font-semibold'
                      : 'border-[#263A3A]/15 text-[#263A3A]/70'
                  }`}
                >
                  Ketintang
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBranch('pandugo')}
                  className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                    selectedBranch === 'pandugo'
                      ? 'border-[#1F9998] bg-[#E3EDE9] text-[#1F9998] font-semibold'
                      : 'border-[#263A3A]/15 text-[#263A3A]/70'
                  }`}
                >
                  Pandugo
                </button>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleAskWhatsApp}
              className="w-full py-3 px-4 rounded-full bg-[#263A3A] hover:bg-[#1F9998] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Tanya Barista di WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
