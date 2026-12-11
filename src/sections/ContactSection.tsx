import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/winnaPortfolioData';

export const ContactSection: React.FC = () => {
  return (
    <footer id="kontak" className="bg-gradient-to-b from-[#330D17] to-[#1F070D] text-[#FFF7F9] border-t-4 border-[#D42252] py-12 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1200px] mx-auto px-6"
      >
        <div className="pb-8 border-b border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[15px]">
          <div>
            <p className="font-display text-sm text-[#FF9EB7] mb-1.5">Phone Number</p>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tabular text-white hover:text-[#FF9EB7] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#FF9EB7]" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#FF9EB7] mb-1.5">Email Address</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#FF9EB7] transition-colors break-all"
            >
              <Mail className="w-4 h-4 shrink-0 text-[#FF9EB7]" />
              <span>{PROFILE.email}</span>
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#FF9EB7] mb-1.5">LinkedIn</p>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#FF9EB7] transition-colors"
            >
              <span>Winna Sakinatul Mutamimah</span>
              <ArrowUpRight className="w-4 h-4 text-[#FF9EB7]" />
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#FF9EB7] mb-1.5">Location</p>
            <p className="inline-flex items-center gap-1.5 text-[#FFE4EC]">
              <MapPin className="w-4 h-4 shrink-0 text-[#FF9EB7]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>
        </div>

        <div className="pt-8 text-sm text-[#FFD6E2]/80">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
};
