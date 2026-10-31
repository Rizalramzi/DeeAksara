import React, { useState } from 'react';
import { MenuItem } from '../data/deeAksaraData';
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
        <div className="relative aspect-4/3 w-full bg-[#EAE8E1] overflow-hidden">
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
              <Coffee className="w-6 h-6 text-[#263A3A]/30 mb-2 stroke-[1.5]" />
              <span className="text-[10px] tracking-widest uppercase font-medium text-[#263A3A]/40 font-heading">
                Dee Aksara
              </span>
            </div>
          )}

          {/* Minimalist category indicator */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#263A3A] text-[10px] font-medium tracking-wide px-2.5 py-0.5 rounded shadow-2xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Content: Truncated to max 2 rows */}
        <div className="p-4 sm:p-5 space-y-1.5">
          <span className="text-[11px] text-[#263A3A]/50 block">
            {product.category}
          </span>

          <h3 className="font-heading font-semibold text-base text-[#263A3A] group-hover:text-[#1F9998] transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-xs text-[#263A3A]/70 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Card Action Hint */}
      <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between text-[11px] text-[#263A3A]/50 border-t border-[#263A3A]/5 mt-1">
        <span>Lihat deskripsi lengkap</span>
        <span className="text-[#1F9998] flex items-center gap-0.5 font-medium group-hover:translate-x-0.5 transition-transform">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
