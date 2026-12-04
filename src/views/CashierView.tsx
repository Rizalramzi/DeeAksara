import React, { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, BarChart3, ChevronDown, CircleDollarSign, Clock3, LogOut,
  Minus, Plus, Printer, ReceiptText, Search, ShoppingBag,
  TrendingUp, Wallet
} from 'lucide-react';
import { BUSINESS_INFO, MENU_CATEGORIES, MENU_ITEMS, MenuItem, formatRupiah } from '../data/deeAksaraData';
import { createPosAccount, getPosAccounts, PosSession } from '../data/posAuth';
import foodImage from '../assets/images/food_nasi_ayam_bawang_1793449600900.webp';
import snackImage from '../assets/images/food_mie_baper_katsu_1793449602443.webp';
import beverageImage from '../assets/images/beverage_kopi_susu_matcha_1793449602583.webp';

type PaymentMethod = 'Tunai' | 'QRIS' | 'Transfer';
type Period = 'Hari ini' | '7 hari' | '1 bulan' | 'Semua';
type OrderLine = {
  key: string;
  menuId: string;
  name: string;
  option?: string;
  variant?: string;
  price: number;
  quantity: number;
};
type Sale = {
  id: string;
  createdAt: string;
  branch: string;
  cashierName?: string;
  customerName?: string;
  items: OrderLine[];
  total: number;
  paymentMethod: PaymentMethod;
  paid: number;
  change: number;
};

const SALES_STORAGE_KEY = 'dee-aksara-sales-v1';
const periods: Period[] = ['Hari ini', '7 hari', '1 bulan', 'Semua'];

const isSale = (value: unknown): value is Sale => {
  if (!value || typeof value !== 'object') return false;
  const sale = value as Partial<Sale>;
  return typeof sale.id === 'string'
    && typeof sale.createdAt === 'string'
    && typeof sale.branch === 'string'
    && typeof sale.total === 'number'
    && Array.isArray(sale.items)
    && sale.items.every((item) => item && typeof item.name === 'string' && typeof item.price === 'number' && typeof item.quantity === 'number');
};

const currency = (amount: number) => formatRupiah(amount);
const parseAmount = (value: string) => Number(value.replace(/\D/g, '')) || 0;
const formatAmountInput = (value: string) => {
  const digits = value.replace(/\D/g, '');
  return digits ? new Intl.NumberFormat('id-ID').format(Number(digits)) : '';
};

const getPrice = (item: MenuItem, option?: string) =>
  item.priceOptions?.find((priceOption) => priceOption.label === option)?.price ?? item.price ?? 0;

const formatDate = (date: Date, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', ...options }).format(date);

function isInPeriod(sale: Sale, period: Period, now: Date) {
  if (period === 'Semua') return true;
  const date = new Date(sale.createdAt);
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (period === 'Hari ini') return date >= start && date <= now;
  if (period === '7 hari') start.setDate(start.getDate() - 6);
  if (period === '1 bulan') start.setMonth(start.getMonth() - 1);
  return date >= start && date <= now;
}

export const CashierView: React.FC<{
  page: 'cashier' | 'admin';
  currentUser: PosSession;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}> = ({ page, currentUser, onNavigate, onLogout }) => {
  const mode = page === 'cashier' ? 'Kasir' : 'Admin';
  const [sales, setSales] = useState<Sale[]>([]);
  const [storageError, setStorageError] = useState('');
  const [branch, setBranch] = useState(BUSINESS_INFO.branches[0].name);
  const [category, setCategory] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [options, setOptions] = useState<Record<string, string>>({});
  const [variants, setVariants] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<OrderLine[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Tunai');
  const [amountPaid, setAmountPaid] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [period, setPeriod] = useState<Period>('Hari ini');
  const [adminSection, setAdminSection] = useState<'overview' | 'transactions' | 'items' | 'accounts'>('overview');
  const [adminBranch, setAdminBranch] = useState('Semua cabang');
  const [lastReceipt, setLastReceipt] = useState<Sale | null>(null);
  const [printMode, setPrintMode] = useState<'receipt' | 'invoice'>('receipt');
  const [staffAccounts, setStaffAccounts] = useState<PosSession[]>([]);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffUsername, setNewStaffUsername] = useState('');
  const [newStaffPassword, setNewStaffPassword] = useState('');
  const [accountMessage, setAccountMessage] = useState('');
  const [accountError, setAccountError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SALES_STORAGE_KEY);
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(isSale)) throw new Error('Data transaksi bukan daftar yang valid.');
      setSales(parsed as Sale[]);
    } catch (error) {
      console.error('Gagal membaca data penjualan.', error);
      setStorageError('Data transaksi lokal tidak dapat dibaca. Transaksi baru mungkin tidak tampil di statistik.');
    }
  }, []);

  useEffect(() => {
    if (page !== 'admin') return;
    try {
      setStaffAccounts(getPosAccounts().filter((account) => account.role === 'cashier'));
    } catch (error) {
      console.error('Gagal membaca akun karyawan.', error);
      setAccountError(error instanceof Error ? error.message : 'Daftar akun tidak dapat dibaca.');
    }
  }, [page]);

  const handleCreateStaffAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAccountMessage('');
    setAccountError('');
    try {
      await createPosAccount(newStaffName, newStaffUsername, newStaffPassword, 'cashier');
      setStaffAccounts(getPosAccounts().filter((account) => account.role === 'cashier'));
      setNewStaffName('');
      setNewStaffUsername('');
      setNewStaffPassword('');
      setAccountMessage('Akun karyawan berhasil dibuat. Karyawan dapat masuk menggunakan username dan password tersebut.');
    } catch (error) {
      console.error('Gagal membuat akun karyawan.', error);
      setAccountError(error instanceof Error ? error.message : 'Akun karyawan gagal dibuat.');
    }
  };

  const filteredMenu = useMemo(() => MENU_ITEMS.filter((item) => {
    const matchesCategory = category === 'Semua' || item.category === category;
    const searchText = `${item.name} ${item.subCategory}`.toLowerCase();
    return item.isAvailable && matchesCategory && searchText.includes(query.toLowerCase());
  }), [category, query]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const paid = paymentMethod === 'Tunai' ? parseAmount(amountPaid) : total;
  const change = Math.max(0, paid - total);

  const addToCart = (item: MenuItem) => {
    const option = item.priceOptions?.length ? (options[item.id] ?? item.priceOptions[0].label) : undefined;
    const variant = item.variants?.length ? (variants[item.id] ?? item.variants[0]) : undefined;
    const key = [item.id, option, variant].filter(Boolean).join(':');
    const line: OrderLine = {
      key, menuId: item.id, name: item.name, option, variant,
      price: getPrice(item, option), quantity: 1
    };
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.key === key);
      return existing
        ? current.map((cartItem) => cartItem.key === key ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
        : [...current, line];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((current) => current
      .map((item) => item.key === key ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  };

  const finishSale = () => {
    if (!cart.length || paid < total) return;
    const sale: Sale = {
      id: `DA-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      branch,
      cashierName: currentUser.displayName,
      customerName: customerName.trim() || undefined,
      items: cart,
      total,
      paymentMethod,
      paid,
      change,
    };
    const updatedSales = [sale, ...sales];
    try {
      localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(updatedSales));
    } catch (error) {
      console.error('Gagal menyimpan transaksi.', error);
      setStorageError('Transaksi tidak tersimpan. Periksa ruang penyimpanan browser Anda, lalu coba lagi.');
      return;
    }
    setStorageError('');
    setSales(updatedSales);
    setLastReceipt(sale);
    setPrintMode('receipt');
    setCart([]);
    setAmountPaid('');
    setCustomerName('');
    window.requestAnimationFrame(() => window.print());
  };

  const now = new Date();
  const periodSales = sales.filter((sale) =>
    isInPeriod(sale, period, now) && (adminBranch === 'Semua cabang' || sale.branch === adminBranch)
  );
  const revenue = periodSales.reduce((sum, sale) => sum + sale.total, 0);
  const soldItems = periodSales.reduce((sum, sale) => sum + sale.items.reduce((count, item) => count + item.quantity, 0), 0);
  const averageOrder = periodSales.length ? Math.round(revenue / periodSales.length) : 0;
  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const dayRevenue = sales
      .filter((sale) => new Date(sale.createdAt).toDateString() === date.toDateString())
      .filter((sale) => adminBranch === 'Semua cabang' || sale.branch === adminBranch)
      .reduce((sum, sale) => sum + sale.total, 0);
    return { date, revenue: dayRevenue };
  });
  const maxChartRevenue = Math.max(...chartDays.map((day) => day.revenue), 1);
  const itemSalesMap = new Map<string, { name: string; quantity: number; revenue: number }>();
  for (const sale of periodSales) {
    for (const item of sale.items) {
      const variation = item.option ?? item.variant;
      const key = `${item.menuId}:${variation ?? ''}`;
      const current = itemSalesMap.get(key) ?? {
        name: variation ? `${item.name} · ${variation}` : item.name,
        quantity: 0,
        revenue: 0,
      };
      current.quantity += item.quantity;
      current.revenue += item.price * item.quantity;
      itemSalesMap.set(key, current);
    }
  }
  const itemSales = Array.from(itemSalesMap.values()).sort((left, right) =>
    right.quantity - left.quantity || right.revenue - left.revenue
  );
  const topItemSales = itemSales.slice(0, 10);
  const maxItemQuantity = Math.max(...topItemSales.map((item) => item.quantity), 1);

  const printInvoice = (sale: Sale) => {
    setLastReceipt(sale);
    setPrintMode('invoice');
    window.requestAnimationFrame(() => window.print());
  };

  const reprintReceipt = () => {
    setPrintMode('receipt');
    window.requestAnimationFrame(() => window.print());
  };

  return (
    <div className="pos-shell min-h-screen bg-[#F4F6F5] text-[#263A3A]">
      <header className="pos-header flex items-center justify-between border-b border-[#263A3A]/10 bg-white px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <img src="/assets/aistudio/image_4f195820.webp" alt="Logo Dee Aksara" width="40" height="40" className="h-10 w-10 rounded-xl object-cover" />
          <div>
            <div className="font-heading text-base font-semibold">Dee Aksara <span className="font-body text-xs font-medium text-[#1F9998]">POS</span></div>
            <div className="text-[11px] text-[#263A3A]/55">Sistem kasir & penjualan</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden text-right sm:block">
            <div className="text-xs font-semibold">{formatDate(now, { weekday: 'long', year: 'numeric' })}</div>
            <div className="text-[11px] text-[#263A3A]/55">{now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</div>
          </div>
          <button onClick={() => onNavigate('home')} className="inline-flex items-center gap-1.5 rounded-lg border border-[#263A3A]/10 px-3 py-2 text-xs font-medium hover:bg-[#F4F6F5]">
            <ArrowLeft className="h-3.5 w-3.5" /><span className="hidden sm:inline">Kembali ke situs</span><span className="sm:hidden">Situs</span>
          </button>
          <div className="min-w-0 max-w-[100px] text-right sm:max-w-none">
            <div className="truncate text-[11px] font-semibold sm:text-xs">{currentUser.displayName}</div>
            <div className="text-[9px] text-[#263A3A]/50 sm:text-[10px]">{currentUser.role === 'admin' ? 'Pemilik' : 'Karyawan / kasir'}</div>
          </div>
          <button onClick={onLogout} aria-label="Keluar dari akun" className="inline-flex items-center gap-1.5 rounded-lg border border-[#263A3A]/10 px-3 py-2 text-xs font-medium hover:bg-[#F4F6F5]">
            <LogOut className="h-3.5 w-3.5" /><span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-5 sm:px-7 sm:py-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F9998]">Dee Aksara · Surabaya</p>
            <h1 className="font-heading text-2xl font-semibold sm:text-[28px]">{mode === 'Kasir' ? 'Kasir' : 'Ringkasan penjualan'}</h1>
            <p className="mt-1 text-xs text-[#263A3A]/55">{mode === 'Kasir' ? 'Catat pesanan dan selesaikan pembayaran.' : 'Pantau performa penjualan seluruh cabang.'}</p>
          </div>
          <span className="rounded-full bg-[#E3EDE9] px-3 py-2 text-[10px] font-semibold text-[#167271]">{page === 'admin' ? 'Pemilik' : 'Karyawan / kasir'}</span>
        </div>

        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[10px] leading-relaxed text-amber-900">
          Prototipe lokal: akun dan transaksi hanya tersimpan di browser ini, belum tersinkron antar perangkat. Jangan gunakan password penting atau mengandalkan halaman ini sebagai pengamanan produksi.
        </div>
        {storageError && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">{storageError}</div>}
        {mode === 'Kasir' && printMode === 'receipt' && lastReceipt && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-emerald-900"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100"><ReceiptText className="h-3.5 w-3.5" /></span>Transaksi {lastReceipt.id} berhasil disimpan.</div>
          <button onClick={reprintReceipt} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 px-3 py-1.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-100"><Printer className="h-3.5 w-3.5" />Cetak ulang struk</button>
        </div>}

        {mode === 'Kasir' ? (
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">
            <section className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-[#263A3A]/8 bg-white p-4">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-[#263A3A]/55" htmlFor="branch-select">Cabang</label>
                <div className="relative min-w-[210px] flex-1 sm:flex-none">
                  <select id="branch-select" value={branch} onChange={(event) => setBranch(event.target.value)} className="w-full appearance-none rounded-lg border border-[#263A3A]/10 bg-[#F8FAF9] py-2 pl-3 pr-9 text-xs font-medium outline-none focus:border-[#1F9998]">
                    {BUSINESS_INFO.branches.map((item) => <option key={item.id}>{item.name}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-2.5 h-3.5 w-3.5 text-[#263A3A]/50" />
                </div>
                <div className="relative ml-auto w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263A3A]/35" />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari menu..." className="w-full rounded-lg border border-[#263A3A]/10 bg-[#F8FAF9] py-2 pl-9 pr-3 text-xs outline-none focus:border-[#1F9998]" />
                </div>
              </div>
              <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                {MENU_CATEGORIES.map((item) => <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold transition-colors ${category === item ? 'bg-[#1F9998] text-white' : 'border border-[#263A3A]/10 bg-white text-[#263A3A]/65 hover:border-[#1F9998]/40'}`}>{item}</button>)}
              </div>
              {filteredMenu.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4">
                  {filteredMenu.map((item) => {
                    const selectedOption = options[item.id] ?? item.priceOptions?.[0]?.label;
                    const image = item.image ?? (item.category === 'Makanan' ? foodImage : item.category === 'Camilan' ? snackImage : beverageImage);
                    return (
                      <article key={item.id} className="flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#263A3A]/8 bg-white shadow-[0_2px_8px_rgba(38,58,58,0.025)]">
                        <img src={image} alt={item.name} loading="lazy" className="h-28 w-full bg-[#E3EDE9] object-cover sm:h-32" />
                        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#1F9998]">{item.subCategory}</span>
                            <h2 className="mt-1 text-xs font-semibold leading-snug sm:text-[13px]">{item.name}</h2>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#E3EDE9] px-2 py-1 text-[9px] text-[#167271]">{item.category}</span>
                        </div>
                        <div className="mt-auto">
                          {item.priceOptions?.length ? (
                            <select aria-label={`Pilihan ${item.name}`} value={selectedOption} onChange={(event) => setOptions((current) => ({ ...current, [item.id]: event.target.value }))} className="mb-2 w-full rounded-md border border-[#263A3A]/10 bg-[#F8FAF9] px-2 py-1.5 text-[10px] outline-none">
                              {item.priceOptions.map((option) => <option key={option.label} value={option.label}>{option.label} · {currency(option.price)}</option>)}
                            </select>
                          ) : item.variants?.length ? (
                            <select aria-label={`Pilihan ${item.name}`} value={variants[item.id] ?? item.variants[0]} onChange={(event) => setVariants((current) => ({ ...current, [item.id]: event.target.value }))} className="mb-2 w-full rounded-md border border-[#263A3A]/10 bg-[#F8FAF9] px-2 py-1.5 text-[10px] outline-none">
                              {item.variants.map((variant) => <option key={variant}>{variant}</option>)}
                            </select>
                          ) : null}
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#263A3A]">{currency(getPrice(item, selectedOption))}</span>
                            <button onClick={() => addToCart(item)} aria-label={`Tambah ${item.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E3EDE9] text-[#167271] transition-colors hover:bg-[#1F9998] hover:text-white"><Plus className="h-4 w-4" /></button>
                          </div>
                        </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : <div className="rounded-2xl border border-dashed border-[#263A3A]/15 bg-white p-10 text-center text-xs text-[#263A3A]/55">Menu tidak ditemukan.</div>}
            </section>

            <aside className="rounded-2xl border border-[#263A3A]/8 bg-white shadow-sm xl:sticky xl:top-5">
              <div className="flex items-center justify-between border-b border-[#263A3A]/8 px-5 py-4">
                <div className="flex items-center gap-2"><ShoppingBag className="h-4 w-4 text-[#1F9998]" /><h2 className="font-heading text-sm font-semibold">Pesanan</h2></div>
                <span className="rounded-full bg-[#E3EDE9] px-2.5 py-1 text-[10px] font-semibold text-[#167271]">{itemCount} item</span>
              </div>
              <div className="max-h-[340px] min-h-[120px] space-y-3 overflow-y-auto px-5 py-4">
                {cart.length ? cart.map((item) => (
                  <div key={item.key} className="flex items-start gap-2 border-b border-[#263A3A]/6 pb-3 last:border-0">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold leading-snug">{item.name}</div>
                      {(item.option || item.variant) && <div className="mt-0.5 text-[10px] text-[#263A3A]/50">{item.option ?? item.variant}</div>}
                      <div className="mt-1 text-[10px] text-[#263A3A]/60">{currency(item.price * item.quantity)}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => updateQuantity(item.key, -1)} aria-label={`Kurangi ${item.name}`} className="flex h-6 w-6 items-center justify-center rounded-md border border-[#263A3A]/10 hover:bg-[#F4F6F5]"><Minus className="h-3 w-3" /></button>
                      <span className="w-5 text-center text-[11px] font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, 1)} aria-label={`Tambah ${item.name}`} className="flex h-6 w-6 items-center justify-center rounded-md border border-[#263A3A]/10 hover:bg-[#F4F6F5]"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                )) : <div className="flex h-[110px] flex-col items-center justify-center gap-2 text-[#263A3A]/35"><ShoppingBag className="h-6 w-6" /><span className="text-[11px]">Belum ada menu dipilih</span></div>}
              </div>
              <div className="space-y-3 border-t border-[#263A3A]/8 px-5 py-4">
                <label className="block text-[10px] font-semibold text-[#263A3A]/60" htmlFor="customer-name">Nama pelanggan <span className="font-normal">(opsional)</span></label>
                <input id="customer-name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Contoh: Meja 4 / nama pelanggan" className="w-full rounded-lg border border-[#263A3A]/10 px-3 py-2 text-xs outline-none focus:border-[#1F9998]" />
                <div className="flex items-center justify-between pt-1"><span className="text-xs text-[#263A3A]/60">Total pembayaran</span><strong className="font-heading text-lg">{currency(total)}</strong></div>
                <div className="grid grid-cols-3 gap-2">
                  {(['Tunai', 'QRIS', 'Transfer'] as const).map((method) => <button key={method} onClick={() => setPaymentMethod(method)} className={`rounded-lg border py-2 text-[10px] font-semibold ${paymentMethod === method ? 'border-[#1F9998] bg-[#E3EDE9] text-[#167271]' : 'border-[#263A3A]/10 text-[#263A3A]/55'}`}>{method}</button>)}
                </div>
                {paymentMethod === 'Tunai' && (
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold text-[#263A3A]/60" htmlFor="amount-paid">Uang diterima</label>
                    <div className="flex items-center rounded-lg border border-[#263A3A]/10 px-3 focus-within:border-[#1F9998]"><span className="mr-2 text-xs text-[#263A3A]/45">Rp</span><input id="amount-paid" type="text" inputMode="numeric" value={amountPaid} onChange={(event) => setAmountPaid(formatAmountInput(event.target.value))} placeholder="0" className="w-full py-2 text-xs outline-none" /></div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[50000, 100000, 200000, 500000, 1000000].map((amount) => <button key={amount} type="button" onClick={() => setAmountPaid(formatAmountInput(String(amount)))} className="rounded-md border border-[#263A3A]/10 px-2 py-1 text-[9px] font-medium text-[#263A3A]/60 hover:border-[#1F9998]/50 hover:text-[#167271]">{currency(amount)}</button>)}
                    </div>
                    {paid >= total && total > 0 && <div className="mt-2 flex justify-between text-[10px]"><span className="text-[#263A3A]/55">Kembalian</span><strong className="text-[#167271]">{currency(change)}</strong></div>}
                  </div>
                )}
                <button disabled={!cart.length || paid < total} onClick={finishSale} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F9998] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#167271] disabled:cursor-not-allowed disabled:bg-[#263A3A]/15 disabled:text-[#263A3A]/40">
                  <Printer className="h-4 w-4" />Bayar & cetak struk
                </button>
                <p className="text-center text-[9px] text-[#263A3A]/40">Struk akan dibuka melalui dialog cetak browser.</p>
              </div>
            </aside>
          </div>
        ) : (
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {periods.map((item) => <button key={item} onClick={() => setPeriod(item)} className={`rounded-lg px-3.5 py-2 text-[11px] font-semibold ${period === item ? 'bg-[#263A3A] text-white' : 'border border-[#263A3A]/10 bg-white text-[#263A3A]/60'}`}>{item}</button>)}
              </div>
              <select aria-label="Filter cabang" value={adminBranch} onChange={(event) => setAdminBranch(event.target.value)} className="rounded-lg border border-[#263A3A]/10 bg-white px-3 py-2 text-xs outline-none focus:border-[#1F9998]">
                <option>Semua cabang</option>{BUSINESS_INFO.branches.map((item) => <option key={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div role="tablist" aria-label="Bagian dashboard admin" className="mb-5 flex gap-2 overflow-x-auto border-b border-[#263A3A]/10">
              {([
                { id: 'overview', label: 'Ringkasan' },
                { id: 'transactions', label: 'Data transaksi' },
                { id: 'items', label: 'Penjualan per item' },
                { id: 'accounts', label: 'Akun karyawan' },
              ] as const).map((tab) => <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={adminSection === tab.id}
                onClick={() => setAdminSection(tab.id)}
                className={`shrink-0 border-b-2 px-3 py-3 text-[11px] font-semibold transition-colors ${adminSection === tab.id ? 'border-[#1F9998] text-[#167271]' : 'border-transparent text-[#263A3A]/55 hover:text-[#263A3A]'}`}
              >{tab.label}{tab.id === 'transactions' ? ` (${periodSales.length})` : ''}</button>)}
            </div>
            {adminSection === 'overview' && (
              <>
            <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Total penjualan', value: currency(revenue), icon: Wallet, detail: period },
                { label: 'Transaksi', value: periodSales.length.toLocaleString('id-ID'), icon: ReceiptText, detail: 'pesanan selesai' },
                { label: 'Rata-rata transaksi', value: currency(averageOrder), icon: TrendingUp, detail: 'per pesanan' },
                { label: 'Menu terjual', value: soldItems.toLocaleString('id-ID'), icon: ShoppingBag, detail: 'item dalam periode' },
              ].map((card) => <article key={card.label} className="rounded-2xl border border-[#263A3A]/8 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between"><span className="text-[11px] font-medium text-[#263A3A]/55">{card.label}</span><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E3EDE9] text-[#167271]"><card.icon className="h-4 w-4" /></span></div>
                <div className="mt-4 font-heading text-xl font-semibold">{card.value}</div><div className="mt-1 text-[10px] text-[#263A3A]/45">{card.detail}</div>
              </article>)}
            </div>
            <article className="mt-5 rounded-2xl border border-[#263A3A]/8 bg-white p-5 sm:p-6">
              <div className="mb-6 flex items-start justify-between"><div><h2 className="font-heading text-sm font-semibold">Tren penjualan</h2><p className="mt-1 text-[10px] text-[#263A3A]/50">Pendapatan harian · 7 hari terakhir</p></div><BarChart3 className="h-4 w-4 text-[#1F9998]" /></div>
              <div className="flex h-44 items-end gap-2 sm:gap-4">
                {chartDays.map((day) => <div key={day.date.toISOString()} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-center text-[9px] text-[#263A3A]/45">{day.revenue ? currency(day.revenue) : ''}</span>
                  <div className="flex h-32 w-full items-end"><div title={currency(day.revenue)} className={`w-full rounded-t-md ${day.revenue ? 'bg-[#1F9998]' : 'bg-[#E3EDE9]'}`} style={{ height: `${Math.max(day.revenue ? 8 : 3, (day.revenue / maxChartRevenue) * 100)}%` }} /></div>
                  <span className="text-[9px] text-[#263A3A]/50">{formatDate(day.date)}</span>
                </div>)}
              </div>
            </article>
              </>
            )}
            {adminSection === 'transactions' && (
            <article className="mt-5 overflow-hidden rounded-2xl border border-[#263A3A]/8 bg-white">
              <div className="flex items-center justify-between border-b border-[#263A3A]/8 px-5 py-4">
                <div><h2 className="font-heading text-sm font-semibold">Data transaksi</h2><p className="mt-1 text-[10px] text-[#263A3A]/50">{periodSales.length} transaksi pada periode terpilih</p></div>
                <Clock3 className="h-4 w-4 text-[#1F9998]" />
              </div>
              {periodSales.length ? <div className="max-h-[520px] overflow-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="sticky top-0 bg-[#F8FAF9] text-[9px] uppercase tracking-wide text-[#263A3A]/50">
                    <tr><th className="px-5 py-3 font-semibold">Transaksi</th><th className="px-4 py-3 font-semibold">Cabang / kasir</th><th className="px-4 py-3 font-semibold">Pembayaran</th><th className="px-4 py-3 text-right font-semibold">Total</th><th className="px-5 py-3 text-right font-semibold">Invoice</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#263A3A]/6">
                    {periodSales.map((sale) => <tr key={sale.id} className="text-[10px] hover:bg-[#F8FAF9]">
                      <td className="px-5 py-3"><div className="font-semibold">{sale.id}</div><div className="mt-1 text-[9px] text-[#263A3A]/50">{new Date(sale.createdAt).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}{sale.customerName ? ` · ${sale.customerName}` : ''}</div></td>
                      <td className="px-4 py-3"><div>{sale.branch.replace('Dee Aksara - ', '')}</div><div className="mt-1 text-[9px] text-[#263A3A]/50">{sale.cashierName ?? 'Kasir tidak tercatat'}</div></td>
                      <td className="px-4 py-3">{sale.paymentMethod}</td>
                      <td className="px-4 py-3 text-right font-semibold">{currency(sale.total)}</td>
                      <td className="px-5 py-3 text-right"><button onClick={() => printInvoice(sale)} className="inline-flex items-center gap-1 rounded-lg border border-[#263A3A]/10 px-2.5 py-1.5 font-semibold text-[#167271] hover:border-[#1F9998]/40 hover:bg-[#E3EDE9]"><Printer className="h-3 w-3" />Cetak</button></td>
                    </tr>)}
                  </tbody>
                </table>
              </div> : <div className="px-5 py-10 text-center"><CircleDollarSign className="mx-auto h-7 w-7 text-[#263A3A]/20" /><p className="mt-2 text-xs font-medium">Belum ada transaksi</p><p className="mt-1 text-[10px] text-[#263A3A]/45">Transaksi pada periode ini akan muncul di sini.</p></div>}
            </article>
            )}
            {adminSection === 'items' && (
            <article className="mt-5 overflow-hidden rounded-2xl border border-[#263A3A]/8 bg-white">
              <div className="flex items-center justify-between border-b border-[#263A3A]/8 px-5 py-4">
                <div><h2 className="font-heading text-sm font-semibold">10 menu terlaris</h2><p className="mt-1 text-[10px] text-[#263A3A]/50">Dari {itemSales.length} variasi menu · berdasarkan jumlah terjual</p></div>
                <ShoppingBag className="h-4 w-4 text-[#1F9998]" />
              </div>
              {topItemSales.length ? <div className="grid gap-x-8 gap-y-5 p-5 sm:grid-cols-2 sm:p-6">
                {topItemSales.map((item, index) => (
                  <div key={item.name} className="min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E3EDE9] text-[9px] font-bold text-[#167271]">{index + 1}</span>
                      <span className="min-w-0 flex-1 truncate text-[11px] font-semibold" title={item.name}>{item.name}</span>
                      <span className="shrink-0 text-[10px] font-semibold">{item.quantity.toLocaleString('id-ID')} item</span>
                    </div>
                    <div className="ml-8 h-2 overflow-hidden rounded-full bg-[#E3EDE9]" role="img" aria-label={`${item.name}: ${item.quantity} item terjual`}>
                      <div className="h-full rounded-full bg-[#1F9998] transition-all" style={{ width: `${(item.quantity / maxItemQuantity) * 100}%` }} />
                    </div>
                    <div className="ml-8 mt-1.5 text-right text-[9px] text-[#263A3A]/55">Omzet {currency(item.revenue)}</div>
                  </div>
                ))}
              </div> : <div className="px-5 py-8 text-center text-[10px] text-[#263A3A]/50">Belum ada penjualan item pada periode ini.</div>}
            </article>
            )}
          </section>
        )}
        {mode === 'Admin' && adminSection === 'accounts' && (
          <section className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <article className="rounded-2xl border border-[#263A3A]/8 bg-white p-5 sm:p-6">
              <div className="mb-4"><h2 className="font-heading text-sm font-semibold">Buat akun karyawan</h2><p className="mt-1 text-[10px] text-[#263A3A]/50">Akun yang dibuat di sini diarahkan langsung ke halaman kasir saat login.</p></div>
              {accountError && <p role="alert" className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-[10px] text-red-800">{accountError}</p>}
              {accountMessage && <p role="status" className="mb-3 rounded-lg bg-emerald-50 px-3 py-2 text-[10px] text-emerald-800">{accountMessage}</p>}
              <form onSubmit={handleCreateStaffAccount} className="grid gap-3 sm:grid-cols-2">
                <label className="text-[10px] font-medium">Nama karyawan<input required value={newStaffName} onChange={(event) => setNewStaffName(event.target.value)} placeholder="Nama lengkap" className="mt-1.5 w-full rounded-lg border border-[#263A3A]/10 px-3 py-2.5 text-xs outline-none focus:border-[#1F9998]" /></label>
                <label className="text-[10px] font-medium">Username<input required autoComplete="off" value={newStaffUsername} onChange={(event) => setNewStaffUsername(event.target.value)} placeholder="Contoh: barista01" className="mt-1.5 w-full rounded-lg border border-[#263A3A]/10 px-3 py-2.5 text-xs outline-none focus:border-[#1F9998]" /></label>
                <label className="text-[10px] font-medium sm:col-span-2">Password sementara<input required type="password" autoComplete="new-password" minLength={8} value={newStaffPassword} onChange={(event) => setNewStaffPassword(event.target.value)} placeholder="Minimal 8 karakter" className="mt-1.5 w-full rounded-lg border border-[#263A3A]/10 px-3 py-2.5 text-xs outline-none focus:border-[#1F9998]" /></label>
                <button className="rounded-lg bg-[#263A3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#167271] sm:col-span-2">Buat akun kasir</button>
              </form>
            </article>
            <article className="rounded-2xl border border-[#263A3A]/8 bg-white p-5 sm:p-6">
              <div className="mb-4"><h2 className="font-heading text-sm font-semibold">Akun karyawan</h2><p className="mt-1 text-[10px] text-[#263A3A]/50">{staffAccounts.length} akun terdaftar di browser ini</p></div>
              {staffAccounts.length ? <div className="divide-y divide-[#263A3A]/8">
                {staffAccounts.map((account) => <div key={account.username} className="flex items-center justify-between gap-3 py-3 first:pt-0">
                  <div><p className="text-xs font-semibold">{account.displayName}</p><p className="mt-1 text-[10px] text-[#263A3A]/50">@{account.username}</p></div>
                  <span className="rounded-full bg-[#E3EDE9] px-2.5 py-1 text-[9px] font-semibold text-[#167271]">Kasir</span>
                </div>)}
              </div> : <p className="rounded-lg bg-[#F4F6F5] px-3 py-4 text-center text-[10px] text-[#263A3A]/50">Belum ada akun karyawan.</p>}
            </article>
          </section>
        )}
      </div>

      {lastReceipt && printMode === 'receipt' && (
        <div className="receipt-print">
          <img src="/assets/aistudio/image_4f195820.webp" alt="Logo Dee Aksara" className="receipt-logo" />
          <div className="receipt-brand">{BUSINESS_INFO.name}</div>
          <div className="receipt-subtitle">{BUSINESS_INFO.tagline}</div>
          <div className="receipt-rule" />
          <div>{lastReceipt.branch}</div>
          <div>{new Date(lastReceipt.createdAt).toLocaleString('id-ID')}</div>
          <div>No: {lastReceipt.id}</div>
          {lastReceipt.cashierName && <div>Kasir: {lastReceipt.cashierName}</div>}
          {lastReceipt.customerName && <div>Pelanggan: {lastReceipt.customerName}</div>}
          <div className="receipt-rule" />
          {lastReceipt.items.map((item) => <div key={item.key} className="receipt-item">
            <div>{item.name}{item.option || item.variant ? ` (${item.option ?? item.variant})` : ''}</div>
            <div className="receipt-item-line"><span>{item.quantity} x {currency(item.price)}</span><span>{currency(item.price * item.quantity)}</span></div>
          </div>)}
          <div className="receipt-rule" />
          <div className="receipt-item-line receipt-total"><span>TOTAL</span><span>{currency(lastReceipt.total)}</span></div>
          <div className="receipt-item-line"><span>{lastReceipt.paymentMethod}</span><span>{currency(lastReceipt.paid)}</span></div>
          {lastReceipt.paymentMethod === 'Tunai' && <div className="receipt-item-line"><span>Kembalian</span><span>{currency(lastReceipt.change)}</span></div>}
          <div className="receipt-rule" />
          <div className="receipt-thanks">Terima kasih atas kunjungan Anda!</div>
          <div className="receipt-thanks">Sampai jumpa kembali ☕</div>
        </div>
      )}
      {lastReceipt && printMode === 'invoice' && (
        <div className="invoice-print">
          <header className="invoice-header">
            <div>
              <div className="invoice-brand">{BUSINESS_INFO.name}</div>
              <div>{BUSINESS_INFO.city} · {BUSINESS_INFO.phone_number}</div>
            </div>
            <div className="invoice-title">INVOICE</div>
          </header>
          <div className="invoice-rule" />
          <section className="invoice-details">
            <div><span>Nomor transaksi</span><strong>{lastReceipt.id}</strong></div>
            <div><span>Tanggal</span><strong>{new Date(lastReceipt.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</strong></div>
            <div><span>Cabang</span><strong>{lastReceipt.branch}</strong></div>
            <div><span>Kasir</span><strong>{lastReceipt.cashierName ?? '—'}</strong></div>
            <div><span>Pelanggan</span><strong>{lastReceipt.customerName ?? 'Umum'}</strong></div>
          </section>
          <table className="invoice-table">
            <thead><tr><th>Item</th><th>Qty</th><th>Harga</th><th>Jumlah</th></tr></thead>
            <tbody>{lastReceipt.items.map((item) => <tr key={item.key}>
              <td>{item.name}{item.option || item.variant ? ` · ${item.option ?? item.variant}` : ''}</td>
              <td>{item.quantity}</td>
              <td>{currency(item.price)}</td>
              <td>{currency(item.price * item.quantity)}</td>
            </tr>)}</tbody>
          </table>
          <section className="invoice-totals">
            <div><span>Total</span><strong>{currency(lastReceipt.total)}</strong></div>
            <div><span>Pembayaran ({lastReceipt.paymentMethod})</span><span>{currency(lastReceipt.paid)}</span></div>
            {lastReceipt.paymentMethod === 'Tunai' && <div><span>Kembalian</span><span>{currency(lastReceipt.change)}</span></div>}
          </section>
          <footer className="invoice-footer">Terima kasih telah berkunjung ke Dee Aksara.</footer>
        </div>
      )}
    </div>
  );
};
