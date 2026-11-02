import React, { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/deeAksaraData';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBranch?: string;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  defaultBranch
}) => {
  const [selectedBranch, setSelectedBranch] = useState<string>(
    defaultBranch?.toLowerCase().includes('pandugo') ? 'pandugo' : 'ketintang'
  );
  const [inquiryType, setInquiryType] = useState<string>('meja');
  const [customNote, setCustomNote] = useState<string>('');

  if (!isOpen) return null;

  const branchData = BUSINESS_INFO.branches.find(b => b.id === selectedBranch) || BUSINESS_INFO.branches[0];

  const handleOpenWhatsApp = () => {
    let purposeText = "Mau tanya ketersediaan meja & colokan untuk nugas/bekerja";
    if (inquiryType === 'menu') purposeText = "Mau tanya rekomendasi menu & harga untuk hari ini";
    if (inquiryType === 'promo') purposeText = "Mau tanya info promo yang sedang aktif di Dee Aksara";
    if (inquiryType === 'acara') purposeText = "Mau tanya info reservasi tempat untuk berkumpul atau rapat";

    let message = `Halo Dee Aksara (${branchData.name})!\nSaya melihat info dari website resmi.\n${purposeText}.`;
    if (customNote.trim()) {
      message += `\nCatatan tambahan: "${customNote.trim()}"`;
    }

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-xl border border-[#263A3A]/10 space-y-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-modal-title"
      >
        <div className="flex items-start justify-between pb-3 border-b border-[#263A3A]/8">
          <div>
            <h3 id="whatsapp-modal-title" className="font-heading font-semibold text-lg text-[#263A3A]">
              Kontak WhatsApp
            </h3>
            <p className="text-xs text-[#263A3A]/60">Terhubung langsung dengan tim Dee Aksara</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#263A3A]/40 hover:text-[#263A3A] transition-colors"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pilih Cabang */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-[#263A3A]/60 uppercase tracking-wider block font-heading">
            Pilih Cabang
          </label>
          <div className="grid grid-cols-2 gap-2">
            {BUSINESS_INFO.branches.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBranch(b.id)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  selectedBranch === b.id
                    ? 'border-[#1F9998] bg-[#E3EDE9] text-[#1F9998] font-semibold'
                    : 'border-[#263A3A]/15 text-[#263A3A]/70 hover:border-[#263A3A]/30'
                }`}
              >
                <div className="text-xs font-heading font-semibold text-[#263A3A]">
                  {b.id === 'ketintang' ? 'Ketintang' : 'Pandugo'}
                </div>
                <div className="text-[10px] text-[#263A3A]/50 mt-0.5">
                  {b.id === 'ketintang' ? 'Surabaya Selatan' : 'Surabaya Timur'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Topik Pertanyaan */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-[#263A3A]/60 uppercase tracking-wider block font-heading">
            Topik Diskusi
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { id: 'meja', label: 'Cek Meja & Wi-Fi' },
              { id: 'menu', label: 'Tanya Menu & Stok' },
              { id: 'promo', label: 'Info Promo Aktif' },
              { id: 'acara', label: 'Reservasi / Acara' }
            ].map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setInquiryType(item.id)}
                className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                  inquiryType === item.id
                    ? 'border-[#263A3A] bg-[#263A3A] text-white font-medium'
                    : 'border-[#263A3A]/15 text-[#263A3A]/70 hover:border-[#263A3A]/30'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pesan Tambahan */}
        <div className="space-y-1.5">
          <label htmlFor="custom-note-input" className="text-[11px] font-semibold text-[#263A3A]/60 uppercase tracking-wider block font-heading">
            Pesan Tambahan (Opsional)
          </label>
          <input
            id="custom-note-input"
            type="text"
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            maxLength={500}
            placeholder="Tuliskan catatan singkat..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#263A3A]/15 text-[#263A3A] placeholder:text-[#263A3A]/40 focus:outline-none focus:border-[#1F9998]"
          />
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={handleOpenWhatsApp}
            className="w-full py-3 px-4 rounded-full bg-[#1F9998] hover:bg-[#167271] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Mulai Percakapan WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
