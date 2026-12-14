'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, AlertCircle, ShieldCheck } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import type { InfoPentingConfig } from '@/lib/info-penting';
import AuthShell from '@/components/auth/AuthShell';

interface LoginFormProps {
  initialInfoPenting: InfoPentingConfig;
}

export default function LoginForm({ initialInfoPenting }: LoginFormProps) {
  const router = useRouter();
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!nip.trim()) {
      setErrorMessage('Silakan masukkan Nomor Induk Pegawai (NIP).');
      return;
    }

    if (!password) {
      setErrorMessage('Silakan masukkan Kata sandi Anda.');
      return;
    }

    if (!recaptchaToken) {
      setErrorMessage('Silakan selesaikan verifikasi reCAPTCHA terlebih dahulu.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nip: nip.trim(), password, recaptchaToken }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.message || 'NIP atau sandi yang Anda masukkan tidak sesuai.');
        setIsLoading(false);
        // Token reCAPTCHA sekali pakai: reset agar percobaan berikutnya dapat diverifikasi ulang
        recaptchaRef.current?.reset();
        setRecaptchaToken(null);
        return;
      }

      setSuccessMessage('Login berhasil! Mengarahkan ke sistem...');
      setTimeout(() => {
        router.push('/beranda');
        router.refresh();
      }, 400);
    } catch (error) {
      console.error(error);
      setErrorMessage('Terjadi kendala jaringan saat menghubungkan ke server.');
      setIsLoading(false);
      recaptchaRef.current?.reset();
      setRecaptchaToken(null);
    }
  };

  return (
    <AuthShell initialInfoPenting={initialInfoPenting}>
      {/* Feedback Alerts */}
      {errorMessage && (
        <div
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-3.5 py-3 text-[13px] font-medium leading-[1.45] text-[#b91c1c] animate-fadeIn"
          role="alert"
        >
          <AlertCircle className="mt-px h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] px-3.5 py-3 text-[13px] font-medium leading-[1.45] text-[#065f46] animate-fadeIn"
          role="status"
        >
          <ShieldCheck className="mt-px h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleLogin} noValidate>
        {/* NIP */}
        <div className="mb-[18px]">
          <label htmlFor="nip" className="mb-2 block text-[13px] font-semibold text-[#1e293b]">
            Nomor Induk Pegawai (NIP)
          </label>
          <div className="relative flex items-center">
            <svg className="pointer-events-none absolute left-[15px] h-[17px] w-[17px] text-[#94a3b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              id="nip"
              name="nip"
              type="text"
              required
              autoFocus
              autoComplete="username"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              placeholder="Masukkan Nomor Induk Pegawai"
              className="h-12 w-full rounded-xl border-[1.5px] border-[#dce3ee] bg-[#fcfdff] pl-11 pr-4 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition hover:border-[#b8c5d9] focus:border-[#008744] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#008744]/[0.12]"
            />
          </div>
        </div>

        {/* Kata Sandi */}
        <div className="mb-[18px]">
          <label htmlFor="password" className="mb-2 block text-[13px] font-semibold text-[#1e293b]">
            Kata Sandi
          </label>
          <div className="relative flex items-center">
            <svg className="pointer-events-none absolute left-[15px] h-[17px] w-[17px] text-[#94a3b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="h-12 w-full rounded-xl border-[1.5px] border-[#dce3ee] bg-[#fcfdff] pl-11 pr-11 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition hover:border-[#b8c5d9] focus:border-[#008744] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#008744]/[0.12]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 flex h-[34px] w-[34px] items-center justify-center rounded-lg text-[#64748b] transition hover:bg-[#eef2f7] hover:text-[#061c4e] focus:outline-none"
              title={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
              aria-label="Lihat atau sembunyikan kata sandi"
            >
              {showPassword ? <EyeOff className="h-[17px] w-[17px]" /> : <Eye className="h-[17px] w-[17px]" />}
            </button>
          </div>
        </div>

        {/* reCAPTCHA */}
        <div className="max-w-full overflow-hidden pt-0.5">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
            onChange={(token) => setRecaptchaToken(token)}
            onExpired={() => setRecaptchaToken(null)}
          />
        </div>

        {/* Lupa Kata Sandi */}
        <div className="mb-6 mt-[18px] flex items-center justify-end text-[13px]">
          <Link
            href="/lupa-kata-sandi"
            className="font-semibold text-[#008744] transition-colors hover:text-[#061c4e] hover:underline"
          >
            Lupa Kata Sandi?
          </Link>
        </div>

        {/* Tombol Masuk */}
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border-0 bg-[linear-gradient(135deg,#14964c_0%,#008744_100%)] font-headline text-[15px] font-bold tracking-[0.4px] text-white shadow-[0_8px_20px_rgba(0,135,68,0.26)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,135,68,0.34)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
        >
          {isLoading ? (
            <>
              <div className="h-[17px] w-[17px] animate-spin rounded-full border-[2.5px] border-white/35 border-t-white" />
              <span>Memproses...</span>
            </>
          ) : (
            <span>Masuk</span>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
