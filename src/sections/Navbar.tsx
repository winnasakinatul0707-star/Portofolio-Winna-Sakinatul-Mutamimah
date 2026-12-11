import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { label: 'Overview', href: '#ringkasan' },
  { label: 'Projects & Works', href: '#karya' },
  { label: 'Experience', href: '#pengalaman' },
  { label: 'Certifications', href: '#sertifikasi' },
  { label: 'Contact', href: '#kontak' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 bg-[#FFF7F9]/95 backdrop-blur-md border-b border-[#F2C6D2]"
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 md:h-[74px] flex items-center justify-between gap-6">
        <a
          href="#ringkasan"
          className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#2B1115] whitespace-nowrap shrink-0 hover:text-[#C81E4B] transition-colors"
        >
          Winna Sakinatul <em className="font-editorial italic font-semibold text-[#D42252]">Mutamimah</em>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          <nav className="flex items-center gap-7 font-display text-[15px] font-medium text-[#6B3B45]" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#C81E4B] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#D42252] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#kontak"
            className="inline-flex items-center px-4 py-2 font-display text-sm font-semibold bg-[#C81E4B] hover:bg-[#9E1437] text-white rounded-md shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            Contact Me
          </a>
        </div>

        <div className="flex items-center lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 text-[#2B1115] hover:text-[#C81E4B] rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E4B]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t border-[#F2C6D2] bg-[#FFF7F9]"
          >
            <nav className="flex flex-col gap-3 px-6 py-4 font-display text-[15px] font-medium text-[#2B1115]" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[#F6D6DF] hover:text-[#C81E4B] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
