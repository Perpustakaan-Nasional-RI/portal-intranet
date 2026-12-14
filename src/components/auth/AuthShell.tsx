'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, LayoutGrid, IdCard } from 'lucide-react';
import type { InfoPentingConfig } from '@/lib/info-penting';

interface AuthShellProps {
  initialInfoPenting?: InfoPentingConfig;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

const DEFAULT_SUBHEADLINE =
  'Portal Intranet terpadu untuk layanan internal, kolaborasi kinerja, dan sistem informasi pegawai Perpustakaan Nasional Republik Indonesia.';

/** Logo Bintang Perpusnas RI (2 kelopak hijau + 3 sudut biru) */
function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size * (116 / 120)} aria-label="Logo Perpustakaan Nasional RI">
      <use href="#logo-perpusnas-ri" />
    </svg>
  );
}

export default function AuthShell({ initialInfoPenting, title, subtitle, children }: AuthShellProps) {
  const [infoPenting, setInfoPenting] = useState<InfoPentingConfig | undefined>(initialInfoPenting);

  useEffect(() => {
    const loadInfoPenting = () =>
      fetch('/api/info-penting', { cache: 'no-store' })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.data) setInfoPenting(data.data);
        })
        .catch(() => {});

    loadInfoPenting();
    // Instant sync when tab gains focus (e.g. after editing in admin tab)
    window.addEventListener('focus', loadInfoPenting);
    return () => window.removeEventListener('focus', loadInfoPenting);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f4f7fb] text-[#0f172a]">
      {/* Simbol logo Perpusnas RI */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="perpusBlueMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1966bd" />
            <stop offset="55%" stopColor="#1255a1" />
            <stop offset="100%" stopColor="#0b3b7a" />
          </linearGradient>
          <linearGradient id="perpusBlueDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1255a1" />
            <stop offset="100%" stopColor="#082d61" />
          </linearGradient>
          <linearGradient id="perpusGreenTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1cb050" />
            <stop offset="100%" stopColor="#169b45" />
          </linearGradient>
          <linearGradient id="perpusGreenRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#13853c" />
            <stop offset="100%" stopColor="#0d6e32" />
          </linearGradient>

          <symbol id="logo-perpusnas-ri" viewBox="0 0 120 116">
            <path d="M59.5 3 C68.5 19, 75.5 31, 73.5 43.5 C66.5 40.5, 57.5 41.5, 49.5 44.5 C51.5 29, 54.5 16, 59.5 3 Z" fill="url(#perpusGreenTop)" />
            <path d="M74.5 44 C86 38.5, 101 39.5, 115 44.5 C102.5 55.5, 90.5 63.5, 81.5 68 C78 58.5, 76.5 51, 74.5 44 Z" fill="url(#perpusGreenRight)" />
            <path d="M5 44.5 L44.5 44.5 C51.5 44.5, 56 49.5, 55.5 55.5 C55 59.5, 52 62.5, 48 64.5 L38.5 68 L5 44.5 Z" fill="url(#perpusBlueMain)" />
            <path d="M38.5 68 L48 64.5 C51.5 63, 54.5 60.5, 56 58.5 L59.5 76.5 L25 110.5 L38.5 68 Z" fill="url(#perpusBlueMain)" />
            <path d="M56 58.5 C61.5 55.5, 69 57, 75 62 L81.5 68 L95 110.5 L59.5 76.5 L56 58.5 Z" fill="url(#perpusBlueDark)" />
          </symbol>
        </defs>
      </svg>

      <main className="flex min-h-screen w-full flex-col lg:flex-row">
        {/* ================= PANEL KIRI: Branding & Ilustrasi ================= */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(140deg,#04143a_0%,#061c4e_38%,#0a2565_62%,#006d38_88%,#008744_100%)] px-7 pb-9 pt-8 text-white sm:px-10 lg:flex-[1.08] lg:px-14 lg:pb-[38px] lg:pt-[44px]">
          {/* Floating Soft Glows */}
          <div className="login-glow pointer-events-none absolute -right-[60px] -top-20 z-0 h-[340px] w-[340px] rounded-full bg-[#14964c]/35 blur-[75px]" />
          <div className="login-glow pointer-events-none absolute -left-[90px] bottom-20 z-0 h-[300px] w-[300px] rounded-full bg-[#1255a1]/40 blur-[75px] [animation-delay:-5s]" />

          {/* Watermark Arsitektur Gedung Layanan */}
          <svg
            className="pointer-events-none absolute -right-3 top-4 z-0 h-[440px] w-[330px] opacity-[0.08]"
            viewBox="0 0 300 420"
            fill="none"
            aria-hidden="true"
          >
            <rect x="42" y="34" width="216" height="366" stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x="68" y="68" width="164" height="256" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="68" y1="108" x2="232" y2="108" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="68" y1="146" x2="232" y2="146" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="68" y1="184" x2="232" y2="184" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="68" y1="222" x2="232" y2="222" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="68" y1="260" x2="232" y2="260" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M150 10L154 20L165 21L156 28L159 38L150 32L141 38L144 28L135 21L146 20L150 10Z" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>

          {/* Logo & Judul */}
          <div className="login-fade-up relative z-[2]">
            <div className="flex items-center gap-4">
              <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-[15px] bg-white/[0.96] shadow-[0_10px_26px_rgba(0,0,0,0.22)]">
                {infoPenting?.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={infoPenting.imageUrl}
                    alt="Logo Perpustakaan Nasional RI"
                    className="h-[42px] w-[42px] object-contain"
                  />
                ) : (
                  <LogoMark size={42} />
                )}
              </div>
              <div className="flex flex-col gap-[5px]">
                <span className="font-headline text-[13.5px] font-extrabold uppercase leading-[1.3] tracking-[0.6px] text-white">
                  Perpustakaan Nasional
                  <br />
                  Republik Indonesia
                </span>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.22] bg-white/[0.13] px-2.5 py-1 font-headline text-[10.5px] font-bold uppercase tracking-[1.2px] text-[#86efac] backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                  Portal Intranet
                </span>
              </div>
            </div>

            <div className="login-fade-up mt-[34px] max-w-[500px]" style={{ animationDelay: '0.1s' }}>
              <h1 className="mb-3.5 font-headline text-[clamp(26px,2.5vw,35px)] font-extrabold leading-[1.22] tracking-[-0.4px]">
                CAKRAWALA
              </h1>
              {infoPenting?.headline && (
                <span className="mb-2 block font-headline text-[11px] font-bold uppercase tracking-[2px] text-[#6ee7b7]">
                  {infoPenting.headline}
                </span>
              )}
              <p className="text-[14.5px] font-normal leading-[1.7] text-white/85">
                {infoPenting?.subheadline || DEFAULT_SUBHEADLINE}
              </p>
            </div>
          </div>

          {/* Ilustrasi Gedung Layanan Perpusnas RI */}
          <div className="login-fade-up relative z-[2] my-[22px] hidden items-center justify-center lg:flex" style={{ animationDelay: '0.18s' }}>
            <svg width="390" height="230" viewBox="0 0 420 245" fill="none" role="img" aria-label="Ilustrasi Gedung Layanan Perpusnas RI">
              <circle cx="210" cy="135" r="95" fill="url(#loginHaloGrad)" opacity="0.22" />
              <defs>
                <radialGradient id="loginHaloGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="loginTowerGlass" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E40AF" />
                  <stop offset="100%" stopColor="#061C4E" />
                </linearGradient>
              </defs>

              <rect x="65" y="212" width="290" height="6" rx="3" fill="rgba(255,255,255,0.28)" />

              <rect x="115" y="156" width="52" height="56" rx="4" fill="#CBD5E1" />
              <rect x="123" y="166" width="36" height="36" rx="2" fill="#0F2C6B" />
              <rect x="253" y="156" width="52" height="56" rx="4" fill="#CBD5E1" />
              <rect x="261" y="166" width="36" height="36" rx="2" fill="#0F2C6B" />

              <path d="M162 42 L258 34 V212 H162 V42 Z" fill="#F8FAFC" />
              <path d="M258 34 L276 44 V212 H258 V34 Z" fill="#CBD5E1" />

              <rect x="176" y="64" width="68" height="114" rx="3" fill="url(#loginTowerGlass)" />
              <line x1="180" y1="84" x2="240" y2="84" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
              <line x1="180" y1="102" x2="240" y2="102" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
              <line x1="180" y1="120" x2="240" y2="120" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
              <line x1="180" y1="138" x2="240" y2="138" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />
              <line x1="180" y1="156" x2="240" y2="156" stroke="rgba(147,197,253,0.45)" strokeWidth="1.5" />

              <rect x="196" y="47" width="28" height="5" rx="2.5" fill="#008744" />
              <circle cx="210" cy="24" r="6" fill="#4ADE80" />

              <rect x="148" y="178" width="124" height="34" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
              <rect x="184" y="188" width="52" height="24" rx="2" fill="#061C4E" />
              <line x1="210" y1="188" x2="210" y2="212" stroke="#60A5FA" strokeWidth="1.5" />

              <g className="login-float">
                <rect x="44" y="76" width="94" height="56" rx="10" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                <circle cx="62" cy="94" r="7" fill="#4ADE80" />
                <rect x="76" y="89" width="48" height="5" rx="2.5" fill="#FFFFFF" opacity="0.9" />
                <rect x="76" y="99" width="34" height="4" rx="2" fill="#FFFFFF" opacity="0.6" />
                <rect x="55" y="114" width="72" height="6" rx="3" fill="#FFFFFF" opacity="0.25" />
                <rect x="55" y="114" width="46" height="6" rx="3" fill="#4ADE80" />
              </g>

              <g className="login-float-delay">
                <rect x="288" y="64" width="90" height="58" rx="10" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                <path d="M312 84 C312 81, 322 80, 333 85 C344 80, 354 81, 354 84 V106 C354 103, 344 102, 333 107 C322 102, 312 103, 312 106 Z" fill="#FFFFFF" opacity="0.92" />
                <line x1="333" y1="85" x2="333" y2="107" stroke="#008744" strokeWidth="2" />
              </g>
            </svg>
          </div>

          {/* 3 Chip Glassmorphism */}
          <div className="relative z-[2] mt-[22px] flex flex-wrap gap-2.5 lg:mt-0">
            {[
              { icon: LayoutGrid, label: 'Akses Terintegrasi' },
              { icon: ShieldCheck, label: 'Koneksi Terenkripsi' },
              { icon: IdCard, label: 'Layanan Pegawai' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.18] bg-white/[0.11] px-3.5 py-2 text-[12.5px] font-medium text-white/95 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/[0.18]"
              >
                <Icon className="h-3.5 w-3.5 text-[#6ee7b7]" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Gelombang Organik Berlapis */}
          <svg className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[210px] w-full" viewBox="0 0 600 210" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,115 C160,185 360,40 600,120 L600,210 L0,210 Z" fill="#061c4e" fillOpacity="0.45" />
            <path d="M0,155 C200,95 390,195 600,130 L600,210 L0,210 Z" fill="#008744" fillOpacity="0.5" />
          </svg>
        </section>

        {/* ================= PANEL KANAN: Kartu Form ================= */}
        <section className="relative flex flex-col items-center justify-center bg-[#f4f7fb] bg-[radial-gradient(rgba(6,28,78,0.085)_1.2px,transparent_1.2px)] bg-[length:22px_22px] px-5 py-9 sm:px-7 lg:flex-[0.92]">
          <div className="login-fade-up w-full max-w-[438px]" style={{ animationDelay: '0.12s' }}>
            <div className="relative overflow-hidden rounded-[20px] border border-[#061c4e]/[0.06] bg-white shadow-[0_4px_12px_rgba(6,28,78,0.04),0_20px_50px_rgba(6,28,78,0.09)]">
              <div className="h-[5px] w-full bg-[linear-gradient(90deg,#061c4e_0%,#1255a1_45%,#008744_100%)]" />

              <div className="px-6 pb-7 pt-8 sm:px-9 sm:pb-[34px] sm:pt-[38px]">
                {/* Header */}
                <div className="text-center">
                  <div className="mb-3.5 inline-flex items-center justify-center">
                    <LogoMark size={62} />
                  </div>
                  <h2 className="font-headline text-[26px] font-extrabold tracking-[-0.4px] text-[#061c4e]">CAKRAWALA</h2>
                  <div className="mt-1.5 font-headline text-[11.5px] font-bold uppercase tracking-[1.8px] text-[#64748b]">
                    Portal Intranet
                  </div>
                  {title && (
                    <h3 className="mt-5 font-headline text-[19px] font-extrabold tracking-[-0.3px] text-[#061c4e]">{title}</h3>
                  )}
                  {subtitle && <p className="mt-1 text-[13px] leading-[1.6] text-[#64748b]">{subtitle}</p>}
                </div>

                <div className="mt-7">{children}</div>
              </div>
            </div>

            {/* Footer Hak Cipta */}
            <div className="mt-[22px] text-center text-[12.5px] font-medium text-[#64748b]">
              &copy; 2026 Perpustakaan Nasional Republik Indonesia
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
