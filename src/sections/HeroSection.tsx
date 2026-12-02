import React, { useRef } from 'react';
import { ArrowUpRight, Camera, Trash2, CheckCircle2, Eye, Pencil } from 'lucide-react';
import { KPI_METRICS, PROFILE } from '../data/winnaPortfolioData';
import { StoredMediaItem, withBaseUrl } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';
import { ProtectedImage } from '../components/ProtectedImage';

interface HeroSectionProps {
  portraitMedia?: StoredMediaItem;
  canEdit: boolean;
  isEditMode: boolean;
  isPublishedPreview: boolean;
  onTogglePublishedPreview: () => void;
  onToggleEditMode: () => void;
  onUploadPortrait: (file: File) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  portraitMedia,
  canEdit,
  isEditMode,
  isPublishedPreview,
  onTogglePublishedPreview,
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
    <section
      id="ringkasan"
      className="pt-10 pb-16 md:pt-16 md:pb-20 border-b border-[#F2C6D2] bg-[#FFF7F9] bg-[radial-gradient(ellipse_at_top_right,rgba(212,34,82,0.13),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(244,114,148,0.12),transparent_55%)]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="font-display text-sm md:text-[15px] font-semibold text-[#B81440] tracking-wide mb-4 pl-3.5 border-l-4 border-[#D42252]">
                {PROFILE.kicker}
              </p>

              <h1
                className="font-display font-bold text-[#2B1115] tracking-[-0.03em] leading-[1.05] text-balance mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4rem)' }}
              >
                Winna Sakinatul{' '}
                <em className="font-editorial italic font-semibold text-[#D42252]">
                  Mutamimah
                </em>
              </h1>

              <p className="text-base md:text-[17px] text-[#3B1F25] leading-[1.78] max-w-[66ch] mb-8">
                {PROFILE.lead}
              </p>
            </div>

            <div>
              {import.meta.env.DEV && (
                <div className="flex flex-wrap items-center gap-3.5 mb-6">
                  {canEdit && (
                    <button
                      type="button"
                      onClick={onToggleEditMode}
                      className={`inline-flex items-center gap-2 px-5 py-3 font-display text-sm font-semibold rounded-md border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isEditMode
                          ? 'bg-[#C81E4B] text-white border-[#C81E4B] shadow-sm'
                          : 'bg-white text-[#2B1115] border-[#F2C6D2] hover:border-[#C81E4B] hover:text-[#C81E4B]'
                      }`}
                    >
                      <Camera className="w-4 h-4" />
                      <span>{isEditMode ? 'Selesai Unggah Foto' : 'Kelola & Unggah Foto'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onTogglePublishedPreview}
                    className={`inline-flex items-center gap-2 px-4 py-3 font-display text-sm font-semibold rounded-md border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isPublishedPreview
                        ? 'bg-[#330D17] text-[#FFF7F9] border-[#330D17]'
                        : 'bg-[#FDE8EE] text-[#9E1437] border-[#F4B6C7] hover:border-[#C81E4B] hover:bg-[#FAD4DF]'
                    }`}
                  >
                    {isPublishedPreview ? (
                      <>
                        <Pencil className="w-4 h-4" />
                        <span>Kembali ke Mode Edit</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>Pratinjau Publish</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="pt-5 border-t border-[#F2C6D2] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#6B3B45]">
                <span>Target Peran: Learning &amp; Development (L&amp;D)</span>
                <span aria-hidden="true" className="text-[#D42252]">·</span>
                <span>Instructional Designer</span>
                <span aria-hidden="true" className="text-[#D42252]">·</span>
                <span>Design &amp; Development (D&amp;D) Researcher</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            {canEdit && (
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Unggah foto profil"
              />
            )}

            {portraitMedia ? (
              <div className="relative flex-1 min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden border-2 border-[#F2C6D2] bg-[#330D17] shadow-[0_20px_50px_-20px_rgba(200,30,75,0.38)] group">
                <ProtectedImage
                  src={withBaseUrl(portraitMedia.dataUrl)}
                  alt={PROFILE.name}
                  clickable
                  onClick={() =>
                    onOpenLightbox({
                      title: PROFILE.name,
                      subtitle: 'Foto Profil Profesional',
                      type: 'image',
                      src: withBaseUrl(portraitMedia.dataUrl),
                      caption: portraitMedia.caption,
                    })
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#2A0912]/92 via-[#2A0912]/30 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 text-[#FFF7F9]">
                  <p className="text-sm text-[#FFD6E2] mb-1">
                    {PROFILE.location}
                  </p>
                  <p className="font-display text-2xl md:text-[28px] font-bold leading-tight">
                    {PROFILE.name}
                  </p>
                  <p className="text-sm font-medium text-[#FF9EB7] mt-1">
                    S1 PGSD UPI · IPK 3,70 (Predikat Pujian)
                  </p>
                </div>

                {canEdit && isEditMode && (
                  <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-sm font-semibold bg-white text-[#2B1115] hover:bg-[#FDE8EE] rounded-md shadow-md cursor-pointer"
                    >
                      <Camera className="w-4 h-4 text-[#C81E4B]" />
                      <span>Ganti Foto</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMedia(portraitMedia.id)}
                      className="inline-flex items-center justify-center w-9 h-9 bg-[#C81E4B] text-white hover:bg-[#9E1437] rounded-md shadow-md cursor-pointer"
                      aria-label="Hapus foto profil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative flex-1 min-h-[420px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#8E1135] via-[#4B0D1D] to-[#260810] text-[#FFF7F9] p-8 flex flex-col justify-between border border-[#F47294]/30 shadow-[0_20px_50px_-20px_rgba(200,30,75,0.4)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-sm text-[#FFB3C6] tracking-wide">
                      Arsip Profil Terverifikasi
                    </p>
                    <p className="font-display text-3xl font-bold mt-1 tracking-tight text-white">
                      {PROFILE.monogram}
                    </p>
                  </div>

                  {canEdit && isEditMode ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 font-display text-sm font-semibold bg-[#D42252] text-white hover:bg-[#B81440] rounded-md transition-colors cursor-pointer"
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
                          src: withBaseUrl(PROFILE.siapKerjaImgPath),
                        })
                      }
                      className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-[#FFF7F9] hover:text-[#FFB3C6] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      <span>Lihat Profil SIAPkerja</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="my-auto py-8 border-y border-white/15 space-y-5">
                  <div>
                    <p className="text-sm text-[#FFB3C6] mb-1">Kandidat</p>
                    <p className="font-display text-3xl md:text-4xl font-bold leading-tight text-white">
                      {PROFILE.name}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <p className="text-sm text-[#FFB3C6]">Institusi</p>
                      <p className="text-[15px] font-medium text-white mt-0.5">
                        Universitas Pendidikan Indonesia
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#FFB3C6]">Skor Global</p>
                      <p className="text-[15px] font-mono-tabular font-medium text-white mt-0.5">
                        MCE 913 · IC3 753
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4">
                  <div className="flex items-center gap-2 text-sm text-[#FFE4EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#FFB3C6] shrink-0" />
                    <span>
                      {canEdit
                        ? 'Siap untuk foto profesional Anda di Mode Unggah'
                        : 'Profil terverifikasi SIAPkerja Kemnaker ProHub'}
                    </span>
                  </div>
                  {canEdit && !isEditMode && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="font-display text-sm font-semibold text-[#FFB3C6] hover:text-white underline underline-offset-4 shrink-0 cursor-pointer"
                    >
                      Pasang Foto
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 md:mt-14 pt-8 border-t border-[#F2C6D2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KPI_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-[#F2C6D2] border-t-[3px] border-t-[#D42252] rounded-xl p-5 space-y-1.5 shadow-[0_8px_24px_-14px_rgba(200,30,75,0.22)] hover:border-[#D42252] transition-colors"
            >
              <p className="font-mono-tabular text-2xl md:text-[28px] font-semibold tracking-tight text-[#C81E4B]">
                {metric.value}
              </p>
              <p className="font-display text-[15px] font-bold text-[#2B1115]">{metric.label}</p>
              <p className="text-sm text-[#6B3B45] leading-relaxed">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 border-y border-[#F47294]/40 bg-gradient-to-r from-[#8E1135] via-[#C81E4B] to-[#8E1135] py-3.5 overflow-hidden shadow-inner">
        <div className="animate-marquee font-display text-sm font-medium tracking-wide text-white">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 px-4 whitespace-nowrap">
              <span>Instructional Design (Articulate Storyline)</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>Design &amp; Development (D&amp;D) Research</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>Skill Gap Analysis &amp; People Development Plan</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>Microsoft Certified Educator (Skor 913)</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>IC3 Digital Literacy (Skor 753)</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>Finalis Edudaytrich 2026 IPB (16/147 Tim)</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
              <span>Staff Departemen Kaderisasi Terbaik</span>
              <span aria-hidden="true" className="text-[#FFD1DE]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
