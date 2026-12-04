import React, { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, KeyRound, LoaderCircle, LockKeyhole, UserRound } from 'lucide-react';
import {
  authenticatePosAccount, createPosAccount, hasPosAccounts, PosSession
} from '../data/posAuth';

type PosLoginViewProps = {
  onAuthenticated: (session: PosSession) => void;
  onNavigate: (view: string) => void;
};

export const PosLoginView: React.FC<PosLoginViewProps> = ({ onAuthenticated, onNavigate }) => {
  const [setupRequired, setSetupRequired] = useState<boolean | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      setSetupRequired(!hasPosAccounts());
    } catch (reason) {
      console.error('Gagal memuat akun POS.', reason);
      setSetupRequired(false);
      setError(reason instanceof Error ? reason.message : 'Data akun tidak dapat dibaca.');
    }
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      if (setupRequired) {
        if (password !== confirmPassword) throw new Error('Konfirmasi password tidak sama.');
        const owner = await createPosAccount(displayName, username, password, 'admin');
        onAuthenticated(owner);
      } else {
        const account = await authenticatePosAccount(username, password);
        if (!account) throw new Error('Username atau password tidak sesuai.');
        onAuthenticated(account);
      }
    } catch (reason) {
      console.error('Login POS gagal.', reason);
      setError(reason instanceof Error ? reason.message : 'Login gagal. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6F5] px-4 py-10 text-[#263A3A]">
      <div className="w-full max-w-[420px]">
        <button onClick={() => onNavigate('home')} className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#263A3A]/60 hover:text-[#167271]">
          <ArrowLeft className="h-3.5 w-3.5" />Kembali ke situs Dee Aksara
        </button>
        <section className="rounded-3xl border border-[#263A3A]/8 bg-white p-6 shadow-[0_12px_42px_rgba(38,58,58,0.08)] sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <img src="/assets/aistudio/image_4f195820.webp" alt="Logo Dee Aksara" width="44" height="44" className="h-11 w-11 rounded-xl object-cover" />
            <div><p className="font-heading text-lg font-semibold">Dee Aksara</p><p className="text-[11px] text-[#263A3A]/50">Sistem kasir & pemilik</p></div>
          </div>
          <h1 className="font-heading text-2xl font-semibold">{setupRequired ? 'Buat akun pemilik' : 'Masuk ke POS'}</h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#263A3A]/55">{setupRequired ? 'Buat akun pemilik pertama untuk mengatur akun karyawan dan melihat penjualan.' : 'Gunakan akun Anda. Setelah masuk, Anda akan diarahkan ke halaman sesuai peran.'}</p>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-[10px] leading-relaxed text-amber-900">
            Prototipe lokal: akun dan transaksi tersimpan hanya di browser/perangkat ini. Jangan gunakan password penting; sistem ini belum memiliki backend untuk keamanan produksi.
          </div>

          {error && <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800">{error}</div>}
          {setupRequired === null ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-[#263A3A]/50"><LoaderCircle className="h-4 w-4 animate-spin" />Memeriksa akun…</div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {setupRequired && (
                <label className="block text-xs font-medium">
                  Nama pemilik
                  <span className="relative mt-1.5 block"><UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263A3A]/35" /><input required autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="w-full rounded-lg border border-[#263A3A]/12 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#1F9998]" placeholder="Nama lengkap" /></span>
                </label>
              )}
              <label className="block text-xs font-medium">
                Username
                <span className="relative mt-1.5 block"><UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263A3A]/35" /><input required autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} className="w-full rounded-lg border border-[#263A3A]/12 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#1F9998]" placeholder="Masukkan username" /></span>
              </label>
              <label className="block text-xs font-medium">
                Password
                <span className="relative mt-1.5 block"><KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263A3A]/35" /><input required type="password" autoComplete={setupRequired ? 'new-password' : 'current-password'} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-lg border border-[#263A3A]/12 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#1F9998]" placeholder={setupRequired ? 'Minimal 8 karakter' : 'Masukkan password'} /></span>
              </label>
              {setupRequired && (
                <label className="block text-xs font-medium">
                  Konfirmasi password
                  <span className="relative mt-1.5 block"><LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263A3A]/35" /><input required type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="w-full rounded-lg border border-[#263A3A]/12 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#1F9998]" placeholder="Ulangi password" /></span>
                </label>
              )}
              <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F9998] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#167271] disabled:cursor-wait disabled:opacity-65">
                {isSubmitting && <LoaderCircle className="h-4 w-4 animate-spin" />}{setupRequired ? 'Buat akun & masuk ke admin' : 'Masuk'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};
