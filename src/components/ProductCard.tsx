import React, { useState } from 'react';
import { formatMenuPrice, MenuItem } from '../data/deeAksaraData';
import { Coffee, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: MenuItem;
  onSelect: (product: MenuItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article 
      onClick={() => onSelect(product)}
      className="group cursor-pointer bg-white rounded-xl border border-[#263A3A]/8 overflow-hidden shadow-2xs hover:border-[#1F9998]/40 hover:shadow-sm transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Visual Frame */}
        <div className="relative aspect-[3/2] w-full bg-[#EAE8E1] overflow-hidden">
          {product.image && !imageError ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F1EFE9]">
              <Coffee className="w-5 h-5 text-[#263A3A]/30 mb-1.5 stroke-[1.5]" />
              <span className="text-[10px] tracking-widest uppercase font-medium text-[#263A3A]/40 font-heading">
                Dee Aksara
              </span>
            </div>
          )}

          {/* Minimalist category indicator */}
          {product.badge && (
            <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[#263A3A] text-[9px] font-medium tracking-wide px-2 py-0.5 rounded shadow-2xs">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-3 sm:p-4 space-y-1">
          <span className="text-[10px] text-[#263A3A]/50 block">
            {product.category} · {product.subCategory}
          </span>

          <h3 className="font-heading font-semibold text-sm text-[#263A3A] group-hover:text-[#1F9998] transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-xs font-semibold text-[#1F9998] pt-0.5">
            {formatMenuPrice(product)}
          </p>
        </div>
      </div>

      {/* Card Action Hint */}
      <div className="px-3 sm:px-4 pb-3 pt-1 flex items-center justify-between text-[10px] text-[#263A3A]/50 border-t border-[#263A3A]/5 mt-1">
        <span>Lihat deskripsi lengkap</span>
        <span className="text-[#1F9998] flex items-center gap-0.5 font-medium group-hover:translate-x-0.5 transition-transform">
          <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </article>
  );
};
