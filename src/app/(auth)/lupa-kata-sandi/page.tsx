'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, ArrowLeft, Mail } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import AuthShell from '@/components/auth/AuthShell';

export default function LupaKataSandiPage() {
  const [email, setEmail] = useState('');
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [authUrl, setAuthUrl] = useState<string | null>(null);
  const [resetUrl, setResetUrl] = useState('');
  const [confirmationUrl, setConfirmationUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setAuthUrl(null);

    if (!email.trim()) {
      setErrorMessage('Silakan masukkan alamat email Anda.');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Format alamat email tidak valid.');
      return;
    }

    if (!recaptchaToken) {
      setErrorMessage('Silakan selesaikan verifikasi reCAPTCHA ("I\'m not a robot") terlebih dahulu.');
      return;
    }

    setIsLoading(true);

    try {
      // Store in session storage for autofill on ganti-kata-sandi
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('target_reset_identifier', email.trim());
      }

      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.message || 'Gagal mengirim tautan pemulihan kata sandi.');
        if (data.statusUrl || data.authorizeUrl) {
          setAuthUrl(data.statusUrl || data.authorizeUrl);
        } else {
          setAuthUrl(null);
        }
        setIsLoading(false);
        return;
      }

      if (data.data?.resetUrl) {
        setResetUrl(data.data.resetUrl);
      } else {
        setResetUrl(`/ganti-kata-sandi?email=${encodeURIComponent(email.trim())}`);
      }

      if (data.data?.confirmationUrl) {
        setConfirmationUrl(data.data.confirmationUrl);
      } else {
        setConfirmationUrl(`/email-konfirmasi?email=${encodeURIComponent(email.trim())}`);
      }

      setIsLoading(false);
      setIsSent(true);
    } catch (err) {
      console.error(err);
      setErrorMessage('Terjadi kendala jaringan saat menghubungkan ke server.');
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title="Lupa Kata Sandi"
      subtitle="Masukkan email dinas Anda untuk menerima tautan pemulihan kata sandi."
    >
      {/* Error Message */}
      {errorMessage && (
        <div
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#fecaca] bg-[#fef2f2] px-3.5 py-3 text-[13px] font-medium leading-[1.45] text-[#b91c1c] animate-fadeIn"
          role="alert"
        >
          <AlertCircle className="mt-px h-4 w-4 shrink-0" />
          <div className="flex-1">
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      {isSent ? (
        /* Success State */
        <div className="space-y-2.5 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] p-4 text-center animate-fadeIn sm:p-5">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-emerald-900">Tautan Pemulihan Terkirim!</h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-700">
              Instruksi pemulihan kata sandi telah dikirimkan ke <strong>{email}</strong>.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#008744] transition-colors hover:text-[#061c4e] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Halaman Login</span>
            </Link>
          </div>
        </div>
      ) : (
        /* Forgot Password Form */
        <form onSubmit={handleSubmit} noValidate>
          {/* Email Field */}
          <div className="mb-[18px]">
            <label htmlFor="email" className="mb-2 block text-[13px] font-semibold text-[#1e293b]">
              Email Dinas
            </label>
            <div className="relative flex items-center">
              <Mail className="pointer-events-none absolute left-[15px] h-[17px] w-[17px] text-[#94a3b8]" />
              <input
                id="email"
                name="email"
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="nama.pegawai@perpusnas.go.id"
                className="h-12 w-full rounded-xl border-[1.5px] border-[#dce3ee] bg-[#fcfdff] pl-11 pr-4 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition hover:border-[#b8c5d9] focus:border-[#008744] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#008744]/[0.12]"
              />
            </div>
          </div>

          {/* reCAPTCHA */}
          <div className="max-w-full overflow-hidden pt-0.5">
            <ReCAPTCHA
              sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
              onChange={(token) => {
                setRecaptchaToken(token);
                if (token && errorMessage.includes('reCAPTCHA')) {
                  setErrorMessage('');
                }
              }}
            />
          </div>

          {/* Kembali ke Halaman Login */}
          <div className="mb-6 mt-[18px] flex items-center justify-end text-[13px]">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 font-semibold text-[#008744] transition-colors hover:text-[#061c4e] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Halaman Login</span>
            </Link>
          </div>

          {/* Kirim Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border-0 bg-[linear-gradient(135deg,#14964c_0%,#008744_100%)] font-headline text-[15px] font-bold tracking-[0.4px] text-white shadow-[0_8px_20px_rgba(0,135,68,0.26)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,135,68,0.34)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
          >
            {isLoading ? (
              <>
                <div className="h-[17px] w-[17px] animate-spin rounded-full border-[2.5px] border-white/35 border-t-white" />
                <span>Mengirim...</span>
              </>
            ) : (
              <span>Kirim Tautan Pemulihan</span>
            )}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
