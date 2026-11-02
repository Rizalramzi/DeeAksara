import React, { useState } from 'react';
import { MessageCircle, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenWhatsApp: (branchName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, onOpenWhatsApp }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Beranda' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'promotions', label: 'Promo' },
    { id: 'about', label: 'Cerita' },
    { id: 'branches', label: 'Cabang' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0]/90 backdrop-blur-md border-b border-[#263A3A]/8 transition-colors">
      <div className="max-w-5xl mx-auto px-8 sm:px-10">
        <div className="flex items-center justify-between h-20 gap-8">
          
          {/* Official Dee Aksara Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            aria-label="Dee Aksara"
          >
            <img
              src="/assets/aistudio/image_4f195820.webp"
              alt="Dee Aksara Logo"
              width="40"
              height="40"
              className="w-10 h-10 rounded-lg object-contain shadow-2xs group-hover:opacity-90 transition-opacity"
            />
            <span className="font-heading font-semibold text-base sm:text-lg tracking-tight text-[#263A3A]">
              dee aksara
            </span>
          </button>

          {/* Desktop Nav Links (Quiet editorial typography) */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-wide">
            {navLinks.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? 'text-[#1F9998] font-semibold'
                      : 'text-[#263A3A]/70 hover:text-[#263A3A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#1F9998]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Clean WhatsApp CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              onClick={() => onOpenWhatsApp()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#263A3A] hover:text-[#1F9998] transition-colors py-1.5 px-3 rounded-full border border-[#263A3A]/15 hover:border-[#1F9998]/40"
            >
              <span>Hubungi Kami</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => onOpenWhatsApp()}
              className="text-xs text-[#1F9998] font-medium"
            >
              WhatsApp
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#263A3A] hover:text-[#1F9998] focus:outline-none"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#263A3A]/8 bg-[#F7F5F0] px-6 py-6 space-y-4 animate-in slide-in-from-top-1 duration-150">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-sm py-1.5 transition-colors ${
                    isActive
                      ? 'text-[#1F9998] font-semibold pl-2 border-l-2 border-[#1F9998]'
                      : 'text-[#263A3A]/70 hover:text-[#263A3A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#263A3A]/8 flex items-center justify-between text-xs text-[#263A3A]/60">
            <span>Buka Setiap Hari 07:00 – 22:00</span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="text-[#1F9998] font-medium flex items-center gap-1"
            >
              <span>Hubungi melalui WhatsApp</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
