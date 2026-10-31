/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HomeView } from './views/HomeView';
import { MenuItem } from './data/deeAksaraData';
import { MessageCircle } from 'lucide-react';

const MenuView = lazy(() => import('./views/MenuView').then(({ MenuView }) => ({ default: MenuView })));
const PromotionsView = lazy(() => import('./views/PromotionsView').then(({ PromotionsView }) => ({ default: PromotionsView })));
const AboutView = lazy(() => import('./views/AboutView').then(({ AboutView }) => ({ default: AboutView })));
const BranchesView = lazy(() => import('./views/BranchesView').then(({ BranchesView }) => ({ default: BranchesView })));

const pageMetadata: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Dee Aksara Surabaya | Kafe, Menu, dan Promo',
    description: 'Temukan menu, promo, dan lokasi Dee Aksara, kafe nyaman untuk belajar dan bekerja di Ketintang dan Pandugo, Surabaya.'
  },
  menu: {
    title: 'Menu Dee Aksara | Makanan dan Minuman di Surabaya',
    description: 'Jelajahi menu makanan, kopi, dan minuman Dee Aksara di Ketintang dan Pandugo, Surabaya.'
  },
  promotions: {
    title: 'Promo Dee Aksara | Penawaran Kafe di Surabaya',
    description: 'Lihat promo dan penawaran terbaru Dee Aksara Cafe untuk cabang Ketintang dan Pandugo, Surabaya.'
  },
  about: {
    title: 'Cerita Dee Aksara | Kafe untuk Belajar dan Bekerja',
    description: 'Kenali cerita dan fasilitas Dee Aksara, ruang nyaman untuk belajar dan bekerja di Surabaya.'
  },
  branches: {
    title: 'Lokasi Dee Aksara | Ketintang dan Pandugo, Surabaya',
    description: 'Temukan alamat, jam buka, dan petunjuk arah ke cabang Dee Aksara Ketintang dan Pandugo di Surabaya.'
  }
};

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

  useEffect(() => {
    const metadata = pageMetadata[currentView] ?? pageMetadata.home;
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata.description);
  }, [currentView]);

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
        <Suspense
          fallback={
            <div
              className="max-w-4xl mx-auto px-8 sm:px-10 py-10 sm:py-16 space-y-12"
              role="status"
              aria-label="Memuat halaman"
              aria-busy="true"
            >
              <div aria-hidden="true" className="animate-pulse space-y-8">
                <div className="space-y-3 border-b border-[#263A3A]/10 pb-8">
                  <div className="h-9 w-3/4 max-w-md rounded-lg bg-[#263A3A]/10" />
                  <div className="h-4 w-full max-w-xl rounded bg-[#263A3A]/8" />
                  <div className="h-4 w-2/3 max-w-lg rounded bg-[#263A3A]/8" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="overflow-hidden rounded-xl border border-[#263A3A]/8 bg-white"
                    >
                      <div className="aspect-4/3 bg-[#263A3A]/8" />
                      <div className="space-y-3 p-5">
                        <div className="h-3 w-1/3 rounded bg-[#263A3A]/8" />
                        <div className="h-5 w-2/3 rounded bg-[#263A3A]/10" />
                        <div className="h-3 w-full rounded bg-[#263A3A]/8" />
                        <div className="h-3 w-4/5 rounded bg-[#263A3A]/8" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
        >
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
        </Suspense>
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
