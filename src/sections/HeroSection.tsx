import React, { useRef } from 'react';
import { ArrowUpRight, Camera, Trash2, CheckCircle2 } from 'lucide-react';
import { KPI_METRICS, PROFILE } from '../data/winnaPortfolioData';
import { StoredMediaItem } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';

interface HeroSectionProps {
  portraitMedia?: StoredMediaItem;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onUploadPortrait: (file: File) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  portraitMedia,
  isEditMode,
  onToggleEditMode,
  onUploadPortrait,
  onDeleteMedia,
  onOpenLightbox,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onUploadPortrait(file);
      e.target.value = '';
    }
  };

  return (
    <section id="ringkasan" className="pt-10 pb-16 md:pt-16 md:pb-20 border-b border-[#E5C7CC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="font-display text-sm md:text-[15px] font-semibold text-[#B81D43] tracking-wide mb-4">
                {PROFILE.kicker}
              </p>

              <h1
                className="font-display font-bold text-[#2B1410] tracking-[-0.03em] leading-[1.05] text-balance mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4rem)' }}
              >
                Winna Sakinatul{' '}
                <em className="font-editorial italic font-semibold text-[#B81D43]">
                  Mutamimah
                </em>
              </h1>

              <p className="text-base md:text-[17px] text-[#3D241F] leading-[1.78] max-w-[66ch] mb-8">
                {PROFILE.lead}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <button
                  type="button"
                  onClick={onToggleEditMode}
                  className={`inline-flex items-center gap-2 px-5 py-3 font-display text-sm font-semibold rounded-md border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isEditMode
                      ? 'bg-[#B81D43] text-[#FDF8F6] border-[#B81D43]'
                      : 'bg-white text-[#2B1410] border-[#D9B4BC] hover:border-[#B81D43] hover:text-[#B81D43]'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  <span>{isEditMode ? 'Selesai Unggah Foto' : 'Kelola & Unggah Foto'}</span>
                </button>
              </div>

              <div className="pt-5 border-t border-[#E5C7CC] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#6B4842]">
                <span>Target Peran: Learning &amp; Development (L&amp;D)</span>
                <span aria-hidden="true">·</span>
                <span>Instructional Designer</span>
                <span aria-hidden="true">·</span>
                <span>Design &amp; Development (D&amp;D) Researcher</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Unggah foto profil"
            />

            {portraitMedia ? (
              <div className="relative flex-1 min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden border border-[#E5C7CC] bg-[#2A120E] group">
                <img
                  src={portraitMedia.dataUrl}
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  onClick={() =>
                    onOpenLightbox({
                      title: PROFILE.name,
                      subtitle: 'Foto Profil Profesional',
                      type: 'image',
                      src: portraitMedia.dataUrl,
                      caption: portraitMedia.caption,
                    })
                  }
                  className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#23100D]/90 via-[#23100D]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FDF8F6]">
                  <p className="text-sm text-[#FCE7EC]/90 mb-1">
                    {PROFILE.location}
                  </p>
                  <p className="font-display text-2xl md:text-[28px] font-bold leading-tight">
                    {PROFILE.name}
                  </p>
                  <p className="text-sm text-[#F9A8BC] mt-1">
                    S1 PGSD UPI · IPK 3,70 (Predikat Pujian)
                  </p>
                </div>

                {isEditMode && (
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-sm font-semibold bg-white text-[#2B1410] hover:bg-[#FDF8F6] rounded-md shadow-md cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Ganti Foto</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMedia(portraitMedia.id)}
                      className="inline-flex items-center justify-center w-9 h-9 bg-[#B81D43] text-white hover:bg-[#9E1437] rounded-md shadow-md cursor-pointer"
                      aria-label="Hapus foto profil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative flex-1 min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#2A120E] text-[#FDF8F6] p-8 flex flex-col justify-between border border-[#4A231C]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-sm text-[#F9A8BC] tracking-wide">
                      Arsip Profil Terverifikasi
                    </p>
                    <p className="font-display text-3xl font-bold mt-1 tracking-tight text-white">
                      {PROFILE.monogram}
                    </p>
                  </div>

                  {isEditMode ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 font-display text-sm font-semibold bg-[#B81D43] text-white hover:bg-[#9E1437] rounded-md transition-colors cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Unggah Foto Profil</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          title: 'Profil Terverifikasi SIAPkerja Kemnaker ProHub',
                          subtitle: 'Bukti Rekam Jejak Resmi & Skor Sertifikasi',
                          type: 'image',
                          src: PROFILE.siapKerjaImgPath,
                        })
                      }
                      className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#FDF8F6] hover:text-[#F9A8BC] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      <span>Lihat Profil SIAPkerja</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="my-auto py-8 border-y border-white/15 space-y-5">
                  <div>
                    <p className="text-sm text-[#F9A8BC] mb-1">Kandidat</p>
                    <p className="font-display text-3xl md:text-4xl font-bold leading-tight text-white">
                      {PROFILE.name}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <p className="text-sm text-[#F9A8BC]">Institusi</p>
                      <p className="text-[15px] font-medium text-white mt-0.5">
                        Universitas Pendidikan Indonesia
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#F9A8BC]">Skor Global</p>
                      <p className="text-[15px] font-mono-tabular font-medium text-white mt-0.5">
                        MCE 913 · IC3 753
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4">
                  <div className="flex items-center gap-2 text-sm text-[#FCE7EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#F9A8BC] shrink-0" />
                    <span>Siap untuk foto profesional Anda di Mode Unggah</span>
                  </div>
                  {!isEditMode && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="font-display text-sm font-semibold text-[#F9A8BC] hover:text-white underline underline-offset-4 shrink-0 cursor-pointer"
                    >
                      Pasang Foto
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 md:mt-14 pt-8 border-t border-[#E5C7CC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KPI_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono-tabular text-2xl md:text-[28px] font-medium tracking-tight text-[#B81D43]">
                {metric.value}
              </p>
              <p className="font-display text-[15px] font-bold text-[#2B1410]">{metric.label}</p>
              <p className="text-sm text-[#6B4842] leading-relaxed">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 border-y border-[#4A231C] bg-[#2A120E] py-3.5 overflow-hidden">
        <div className="animate-marquee font-display text-sm font-medium tracking-wide text-[#FCE7EC]">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 px-4 whitespace-nowrap">
              <span>Instructional Design (Articulate Storyline)</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>Design &amp; Development (D&amp;D) Research</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>Skill Gap Analysis &amp; People Development Plan</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>Microsoft Certified Educator (Skor 913)</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>IC3 Digital Literacy (Skor 753)</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>Finalis Edudaytrich 2026 IPB (16/147 Tim)</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
              <span>Staff Departemen Kaderisasi Terbaik</span>
              <span aria-hidden="true" className="text-[#F9A8BC]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
