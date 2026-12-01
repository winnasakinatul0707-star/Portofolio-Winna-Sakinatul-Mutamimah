import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Ringkasan', href: '#ringkasan' },
  { label: 'Karya & Riset', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Sertifikasi', href: '#sertifikasi' },
  { label: 'Kontak', href: '#kontak' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F6]/95 backdrop-blur-md border-b border-[#E5C7CC]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 md:h-[74px] flex items-center justify-between gap-6">
        <a
          href="#ringkasan"
          className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#2B1410] whitespace-nowrap shrink-0 hover:text-[#B81D43] transition-colors"
        >
          Winna Sakinatul <em className="font-editorial italic font-semibold text-[#B81D43]">Mutamimah</em>
        </a>

        <nav className="hidden lg:flex items-center gap-7 font-display text-[15px] font-medium text-[#6B4842]" aria-label="Navigasi Utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#2B1410] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#B81D43] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 text-[#2B1410] hover:text-[#B81D43] rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B81D43]"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5C7CC] bg-[#FDF8F6] px-6 py-4">
          <nav className="flex flex-col gap-3 font-display text-[15px] font-medium text-[#2B1410]" aria-label="Navigasi Seluler">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 border-b border-[#F1DADF] hover:text-[#B81D43] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
