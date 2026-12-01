import React from 'react';
import { StoredMediaItem } from '../lib/evidenceStore';

interface EditorialPlateProps {
  slotId: string;
  title: string;
  subtitle?: string;
  meta?: string;
  mediaItems: StoredMediaItem[];
  variant?: 'portrait' | 'landscape' | 'square';
  className?: string;
}

export const EditorialPlate: React.FC<EditorialPlateProps> = ({
  slotId,
  title,
  subtitle,
  meta,
  mediaItems,
  variant = 'landscape',
  className = '',
}) => {
  const firstImage = mediaItems.find((item) => item.mimeType.startsWith('image/'));

  if (firstImage) {
    return (
      <div className={`relative overflow-hidden bg-zinc-100 ${className}`}>
        <img
          src={firstImage.dataUrl}
          alt={firstImage.caption || title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {mediaItems.length > 1 && (
          <div className="pointer-events-none absolute right-3 bottom-3 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm tabular-nums">
            +{mediaItems.length - 1} foto
          </div>
        )}
      </div>
    );
  }

  if (variant === 'portrait') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-[#121215] p-8 text-white ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 500"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="editorial-grid-portrait" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="500" fill="url(#editorial-grid-portrait)" />
          <circle cx="200" cy="210" r="110" fill="none" stroke="#E11D48" strokeWidth="0.9" />
          <circle cx="200" cy="210" r="145" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="3 5" />
        </svg>

        <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
          <span className="font-mono text-xs tracking-wide text-zinc-300 tabular-nums">
            PORTFOLIO MONOGRAPH · 2026
          </span>
          <span className="font-mono text-xs text-rose-300 tabular-nums">IPK 3.70</span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center py-8 text-center">
          <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full border border-white/25 bg-white/[0.04]">
            <span
              className="font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)', fontSize: '3.25rem', lineHeight: 1 }}
            >
              WS
            </span>
          </div>
          <p
            className="max-w-xs text-2xl font-medium italic leading-snug text-zinc-100"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            “Instructional clarity meets empathetic human development.”
          </p>
          <p className="mt-3 text-xs text-zinc-400">
            Bandung, Jawa Barat · PGSD Universitas Pendidikan Indonesia
          </p>
        </div>

        <div className="relative z-10 border-t border-white/15 pt-4">
          <div className="flex items-center justify-between text-xs text-zinc-300">
            <span>L&amp;D · R&amp;D · Curriculum</span>
            <span className="font-mono text-zinc-400">MCE 913 · IC3 753</span>
          </div>
        </div>
      </div>
    );
  }

  const plateTheme = getPlateDiagram(slotId);

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-6 transition-colors duration-200 ${plateTheme.bg} ${plateTheme.text} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-25">{plateTheme.svg}</div>

      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-current/15 pb-3">
        <span className="font-mono text-[11px] opacity-75 tabular-nums">{meta || 'ARSIP KARYA'}</span>
        <span className="font-mono text-[11px] opacity-75 tabular-nums">{plateTheme.code}</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {title}
        </p>
        {subtitle && <p className="mt-1.5 text-xs leading-relaxed opacity-75">{subtitle}</p>}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-current/15 pt-3 text-[11px] opacity-75">
        <span>{plateTheme.label}</span>
        <span className="font-medium">Lihat detail &amp; bukti →</span>
      </div>
    </div>
  );
};

function getPlateDiagram(slotId: string) {
  switch (slotId) {
    case 'slot-jepara':
      return {
        bg: 'bg-[#121215]',
        text: 'text-white',
        code: 'D&D · ARTICULATE',
        label: 'Media Pembelajaran Digital',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect x="28" y="34" width="344" height="192" fill="none" stroke="currentColor" strokeWidth="0.6" />
            <circle cx="90" cy="130" r="36" fill="none" stroke="#E11D48" strokeWidth="1" />
            <circle cx="170" cy="130" r="36" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <circle cx="250" cy="130" r="36" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <circle cx="330" cy="130" r="36" fill="none" stroke="#E11D48" strokeWidth="1" />
            <line x1="90" y1="130" x2="330" y2="130" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          </svg>
        ),
      };
    case 'slot-safetoon':
      return {
        bg: 'bg-[#1C1917]',
        text: 'text-zinc-100',
        code: 'AI · TOP 16 / 147',
        label: 'Inovasi Komik Edukatif',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect x="24" y="28" width="165" height="96" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <rect x="205" y="28" width="171" height="96" fill="none" stroke="#E11D48" strokeWidth="0.9" />
            <rect x="24" y="138" width="230" height="94" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <rect x="268" y="138" width="108" height="94" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </svg>
        ),
      };
    case 'slot-sukamenak':
      return {
        bg: 'bg-[#F2F3F6]',
        text: 'text-[#121215]',
        code: 'P3K · 120 SISWA',
        label: 'Pengajaran & Pembinaan OSN/FLS2N',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <line x1="0" y1="65" x2="400" y2="65" stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1="130" x2="400" y2="130" stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1="195" x2="400" y2="195" stroke="currentColor" strokeWidth="0.5" />
            <path d="M 40 220 L 140 160 L 240 120 L 350 55" fill="none" stroke="#9F1239" strokeWidth="1.4" />
          </svg>
        ),
      };
    case 'slot-pkm':
      return {
        bg: 'bg-[#F4F4F6]',
        text: 'text-[#121215]',
        code: 'PKM-PM · SIMBELMAWA',
        label: 'Permainan Edukatif Budaya',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <polygon points="200,32 340,130 200,228 60,130" fill="none" stroke="#9F1239" strokeWidth="0.9" />
            <polygon points="200,68 290,130 200,192 110,130" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </svg>
        ),
      };
    case 'slot-jurnal':
      return {
        bg: 'bg-[#FFFFFF]',
        text: 'text-[#121215]',
        code: 'VOL. 3 NO. 2 · 2024',
        label: 'Publikasi Jurnal Ilmiah',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <line x1="36" y1="48" x2="220" y2="48" stroke="#9F1239" strokeWidth="1.2" />
            <line x1="36" y1="74" x2="350" y2="74" stroke="currentColor" strokeWidth="0.5" />
            <line x1="36" y1="96" x2="320" y2="96" stroke="currentColor" strokeWidth="0.5" />
            <line x1="36" y1="168" x2="350" y2="168" stroke="currentColor" strokeWidth="0.5" />
            <line x1="36" y1="190" x2="280" y2="190" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        ),
      };
    default:
      return {
        bg: 'bg-[#18181B]',
        text: 'text-white',
        code: 'L&D · KADERISASI',
        label: 'Kepemimpinan & Pengembangan SDM',
        svg: (
          <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <circle cx="200" cy="130" r="88" fill="none" stroke="currentColor" strokeWidth="0.6" />
            <circle cx="200" cy="130" r="54" fill="none" stroke="#E11D48" strokeWidth="0.9" />
            <line x1="200" y1="20" x2="200" y2="240" stroke="currentColor" strokeWidth="0.4" />
            <line x1="60" y1="130" x2="340" y2="130" stroke="currentColor" strokeWidth="0.4" />
          </svg>
        ),
      };
  }
}
