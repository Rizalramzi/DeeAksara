/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HomeView } from './views/HomeView';
import { MenuView } from './views/MenuView';
import { PromotionsView } from './views/PromotionsView';
import { AboutView } from './views/AboutView';
import { BranchesView } from './views/BranchesView';
import { MenuItem } from './data/deeAksaraData';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [whatsAppBranch, setWhatsAppBranch] = useState<string | undefined>(undefined);

  // Sync with URL Hash for seamless back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'menu', 'promotions', 'about', 'branches'].includes(hash)) {
        setCurrentView(hash);
      } else if (!hash) {
        setCurrentView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.location.hash = view === 'home' ? '' : view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWhatsApp = (branchName?: string) => {
    setWhatsAppBranch(branchName);
    setIsWhatsAppOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#263A3A] font-body selection:bg-[#1F9998] selection:text-white">
      
      {/* Minimalist Top Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Main View Router with Centered Editorial Layout */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProduct={setSelectedProduct}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentView === 'menu' && (
          <MenuView
            onSelectProduct={setSelectedProduct}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentView === 'promotions' && (
          <PromotionsView
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentView === 'branches' && (
          <BranchesView
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}
      </main>

      {/* Minimalist Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Minimalist Floating WhatsApp Trigger */}
      <aside aria-label="Bantuan WhatsApp" className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => handleOpenWhatsApp()}
          className="flex items-center gap-2 p-3 sm:px-4 sm:py-2.5 rounded-full bg-[#1F9998] hover:bg-[#167271] text-white shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 focus:outline-none"
          aria-label="Hubungi WhatsApp Dee Aksara"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span className="text-xs font-medium tracking-wide hidden sm:inline whitespace-nowrap">
            Tanya Barista
          </span>
        </button>
      </aside>

      {/* Modal Detail Deskripsi Menu (Tanpa Harga) */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* WhatsApp Modal */}
      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        defaultBranch={whatsAppBranch}
      />

    </div>
  );
}
