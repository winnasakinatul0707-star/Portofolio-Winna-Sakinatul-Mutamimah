import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/winnaPortfolioData';

export const ContactSection: React.FC = () => {
  return (
    <footer id="kontak" className="bg-[#23100D] text-[#FDF8F6] py-12 md:py-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="pb-8 border-b border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[15px]">
          <div>
            <p className="font-display text-sm text-[#F9A8BC] mb-1.5">Nomor Telepon</p>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tabular text-white hover:text-[#F9A8BC] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#F9A8BC]" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#F9A8BC] mb-1.5">Alamat Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#F9A8BC] transition-colors break-all"
            >
              <Mail className="w-4 h-4 shrink-0 text-[#F9A8BC]" />
              <span>{PROFILE.email}</span>
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#F9A8BC] mb-1.5">LinkedIn</p>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#F9A8BC] transition-colors"
            >
              <span>Winna Sakinatul Mutamimah</span>
              <ArrowUpRight className="w-4 h-4 text-[#F9A8BC]" />
            </a>
          </div>

          <div>
            <p className="font-display text-sm text-[#F9A8BC] mb-1.5">Domisili</p>
            <p className="inline-flex items-center gap-1.5 text-[#FCE7EC]">
              <MapPin className="w-4 h-4 shrink-0 text-[#F9A8BC]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>
        </div>

        <div className="pt-8 text-sm text-[#FCE7EC]/80">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
