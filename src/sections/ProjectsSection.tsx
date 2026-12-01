import React, { useState } from 'react';
import { Check, ImagePlus, Trash2 } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/winnaPortfolioData';
import { StoredMediaItem } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';

interface ProjectsSectionProps {
  mediaItems: StoredMediaItem[];
  isEditMode: boolean;
  onUploadSlotFiles: (slotKey: string, files: FileList, defaultCaption?: string) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const CATEGORIES: Array<'Semua Karya' | CaseStudy['category']> = [
  'Semua Karya',
  'Media & L&D',
  'Riset & Publikasi',
  'Kepemimpinan & Inovasi',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  mediaItems,
  isEditMode,
  onUploadSlotFiles,
  onDeleteMedia,
  onOpenLightbox,
}) => {
  const [activeCategory, setActiveCategory] = useState<'Semua Karya' | CaseStudy['category']>('Semua Karya');

  const filteredStudies =
    activeCategory === 'Semua Karya'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeCategory);

  const getMediaForSlot = (slotKey: string) =>
    mediaItems.filter((item) => item.slotKey === slotKey);

  return (
    <section id="karya" className="py-16 md:py-24 border-b border-[#E5C7CC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1410] text-balance leading-tight">
              01. Karya Unggulan &amp;{' '}
              <em className="font-editorial italic font-semibold text-[#B81D43]">
                Bukti Riset
              </em>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8E8EC] border border-[#E5C7CC] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter kategori karya"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 font-display text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2A120E] text-[#FDF8F6]'
                      : 'text-[#6B4842] hover:text-[#2B1410]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {filteredStudies.map((study) => {
            const photos = getMediaForSlot(study.slotKey);

            return (
              <article
                key={study.id}
                className="bg-white border border-[#E5C7CC] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200 hover:border-[#BA7A88]"
              >
                <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-display text-sm text-[#6B4842] mb-3">
                      <span className="font-bold text-[#B81D43]">{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{study.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.role}</span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1410] leading-snug text-balance mb-2">
                      {study.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#B81D43] mb-4">{study.subtitle}</p>

                    <p className="text-[15px] md:text-base text-[#3D241F] leading-relaxed mb-4">
                      {study.summary}
                    </p>

                    <div className="mb-5 pt-4 border-t border-[#F1DADF]">
                      <p className="font-display text-sm font-bold text-[#2B1410] mb-1.5">
                        Metodologi &amp; Proses Eksekusi
                      </p>
                      <p className="text-[15px] text-[#6B4842] leading-relaxed">
                        {study.methodology}
                      </p>
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {study.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-[15px] text-[#2B1410] leading-relaxed">
                          <Check className="w-4 h-4 text-[#B81D43] shrink-0 mt-1" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#F1DADF] font-display text-sm font-medium text-[#6B4842] leading-relaxed">
                    {study.tools.join(' · ')}
                  </div>
                </div>

                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#E5C7CC] bg-[#2A120E] text-[#FDF8F6] p-6 md:p-7 flex flex-col justify-between min-h-[280px]">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        Kotak Dokumentasi
                      </p>
                      <p className="text-sm text-[#F9A8BC] mt-0.5">
                        {photos.length > 0
                          ? `${photos.length} foto dokumentasi terlampir`
                          : study.evidenceLabel}
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-sm font-semibold text-[#2B1410] bg-white hover:bg-[#F8E8EC] rounded-md cursor-pointer transition-colors whitespace-nowrap shrink-0">
                      <ImagePlus className="w-4 h-4 text-[#B81D43]" />
                      <span>{photos.length > 0 ? 'Tambah Foto' : 'Unggah Foto'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={async (e) => {
                          if (e.target.files?.length) {
                            await onUploadSlotFiles(study.slotKey, e.target.files, study.title);
                            e.target.value = '';
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3 my-auto">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative group rounded-xl overflow-hidden border border-white/20 bg-[#23100D] aspect-[16/10]"
                      >
                        <img
                          src={photo.dataUrl}
                          alt={photo.caption || study.title}
                          referrerPolicy="no-referrer"
                          onClick={() =>
                            onOpenLightbox({
                              title: study.title,
                              subtitle: photo.caption || study.subtitle,
                              type: 'image',
                              src: photo.dataUrl,
                            })
                          }
                          className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <button
                          type="button"
                          onClick={() => onDeleteMedia(photo.id)}
                          className={`absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#B81D43] text-white hover:bg-[#9E1437] cursor-pointer shadow transition-opacity ${
                            isEditMode ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                          }`}
                          aria-label="Hapus foto bukti"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    {Array.from({ length: Math.max(1, 4 - photos.length) }).map((_, emptyIdx) => {
                      const slotNumber = photos.length + emptyIdx + 1;
                      return (
                        <label
                          key={`empty-${study.id}-${slotNumber}`}
                          className="aspect-[16/10] rounded-xl border border-dashed border-[#F9A8BC]/45 bg-[#23100D]/60 hover:bg-[#23100D] hover:border-[#F9A8BC] p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"
                        >
                          <ImagePlus className="w-5 h-5 text-[#F9A8BC] mb-1.5 group-hover:scale-110 transition-transform" />
                          <span className="font-display text-xs font-semibold text-[#FCE7EC]">
                            {photos.length >= 4 ? 'Tambah Foto' : `Unggah Foto ${slotNumber}`}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={async (e) => {
                              if (e.target.files?.length) {
                                await onUploadSlotFiles(study.slotKey, e.target.files, study.title);
                                e.target.value = '';
                              }
                            }}
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
