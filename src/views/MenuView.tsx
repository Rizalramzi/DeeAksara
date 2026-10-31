import React, { useState, useMemo } from 'react';
import { Search, LayoutGrid, List, ArrowUpRight } from 'lucide-react';
import { 
  MENU_ITEMS, 
  MENU_CATEGORIES, 
  MenuCategoryType, 
  MenuItem,
  formatMenuPrice
} from '../data/deeAksaraData';
import { ProductCard } from '../components/ProductCard';

interface MenuViewProps {
  onSelectProduct: (product: MenuItem) => void;
  onOpenWhatsApp: (branchName?: string) => void;
}

export const MenuView: React.FC<MenuViewProps> = ({
  onSelectProduct,
  onOpenWhatsApp
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchQuery = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-4xl mx-auto px-8 sm:px-10 py-10 sm:py-16 space-y-12">
      
      {/* 1. Header (Minimalist & Pure Display) */}
      <div className="space-y-3 border-b border-[#263A3A]/10 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-heading font-semibold text-3xl sm:text-4xl text-[#263A3A] tracking-tight">
              Daftar Sajian Dee Aksara
            </h1>
            <p className="text-xs sm:text-sm text-[#263A3A]/70 mt-1 max-w-xl">
              Aneka sajian makanan dan minuman segar yang siap menemani waktu belajar, bekerja, dan berdiskusi di cabang Ketintang & Pandugo. Klik menu untuk membaca deskripsi lengkap.
            </p>
          </div>

          {/* Toggle between Grid & List View */}
          <div className="flex items-center gap-1 p-1 rounded-lg border border-[#263A3A]/15 bg-white self-start sm:self-auto shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-[#263A3A] text-white' : 'text-[#263A3A]/60 hover:text-[#263A3A]'
              }`}
              title="Tampilan Kartu Foto"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list' ? 'bg-[#263A3A] text-white' : 'text-[#263A3A]/60 hover:text-[#263A3A]'
              }`}
              title="Tampilan Daftar Ringkas"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Controls & Search Bar */}
      <div className="space-y-6">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#263A3A]/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari sajian (misal: Nasi Ayam, Mie Ayam Baper, Kopi Aren)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#263A3A]/15 bg-white text-xs text-[#263A3A] placeholder:text-[#263A3A]/40 focus:outline-none focus:border-[#1F9998]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#263A3A]/50 hover:text-[#263A3A]"
            >
              Hapus
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-6 overflow-x-auto pb-2 border-b border-[#263A3A]/8 text-xs font-medium scrollbar-none">
          {MENU_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 whitespace-nowrap transition-colors relative shrink-0 ${
                  isSelected ? 'text-[#1F9998] font-semibold' : 'text-[#263A3A]/60 hover:text-[#263A3A]'
                }`}
              >
                <span>{cat === 'All' ? 'Semua Sajian' : cat}</span>
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1F9998]" />
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* 3. Products Representation (Display Only with Modal Detail Trigger) */}
      {filteredItems.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View with max 2 rows clamp */
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          /* Classic Editorial List View with max 2 rows clamp and click to open modal */
          <div className="space-y-6 divide-y divide-[#263A3A]/8 bg-white p-6 sm:p-8 rounded-2xl border border-[#263A3A]/8">
            {filteredItems.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="pt-6 first:pt-0 space-y-1.5 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-heading font-semibold text-base text-[#263A3A] group-hover:text-[#1F9998] transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#1F9998] text-right shrink-0">
                    {formatMenuPrice(product)}
                  </span>
                  {product.badge && (
                    <span className="text-[10px] text-[#1F9998] bg-[#E3EDE9] px-2 py-0.5 rounded font-medium">
                      {product.badge}
                    </span>
                  )}
                </div>
                {product.description && (
                  <p className="text-xs text-[#263A3A]/70 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                )}
                <div className="flex items-center justify-between text-[11px] text-[#263A3A]/50 pt-0.5">
                  <span>{product.category} · {product.subCategory}</span>
                  <span className="flex items-center gap-0.5 text-[#1F9998] font-medium group-hover:underline">
                    <span>Lihat deskripsi lengkap</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="py-16 text-center space-y-3">
          <p className="text-sm text-[#263A3A]/60">
            Tidak ada sajian yang sesuai dengan pencarian &quot;{searchQuery}&quot;.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-[#1F9998] hover:underline"
          >
            Tampilkan Semua Sajian
          </button>
        </div>
      )}

      {/* 4. Minimalist WhatsApp assistance */}
      <div className="pt-8 border-t border-[#263A3A]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#263A3A]/70">
        <div>
          <span className="font-semibold text-[#263A3A] block">Ingin tanya menu hari ini atau pesanan rombongan?</span>
          <span>Hubungi barista kami langsung melalui WhatsApp untuk konfirmasi cepat di cabang Ketintang maupun Pandugo.</span>
        </div>
        <button
          onClick={() => onOpenWhatsApp()}
          className="text-xs font-semibold text-[#1F9998] hover:underline whitespace-nowrap shrink-0"
        >
          Hubungi via WhatsApp
        </button>
      </div>

    </div>
  );
};
