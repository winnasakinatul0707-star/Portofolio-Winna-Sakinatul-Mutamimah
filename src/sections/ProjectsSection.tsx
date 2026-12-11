import React, { useState } from 'react';
import { Check, ImagePlus, Trash2, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/winnaPortfolioData';
import { StoredMediaItem, withBaseUrl } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';
import { ProtectedImage } from '../components/ProtectedImage';

interface ProjectsSectionProps {
  mediaItems: StoredMediaItem[];
  canEdit: boolean;
  isEditMode: boolean;
  onUploadSlotFiles: (slotKey: string, files: FileList, defaultCaption?: string) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onDeleteSlotMedia: (slotKey: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const CATEGORIES: Array<'All Projects' | CaseStudy['category']> = [
  'All Projects',
  'Learning Design & L&D',
  'Leadership & Innovation',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  mediaItems,
  canEdit,
  isEditMode: _isEditMode,
  onUploadSlotFiles,
  onDeleteMedia,
  onDeleteSlotMedia,
  onOpenLightbox,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All Projects' | CaseStudy['category']>('All Projects');

  const filteredStudies =
    activeCategory === 'All Projects'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === activeCategory);

  const getMediaForSlot = (slotKey: string) =>
    mediaItems.filter((item) => item.slotKey === slotKey);

  return (
    <section id="karya" className="py-16 md:py-24 border-b border-[#F2C6D2] bg-[#FFF7F9]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115] text-balance leading-tight">
              01.{' '}
              <em className="font-editorial italic font-semibold text-[#D42252]">
                Learning Design
              </em>{' '}
              Projects &amp; Featured Works
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FDE8EE] border border-[#F2C6D2] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter project category"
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
                      ? 'bg-[#C81E4B] text-white shadow-sm'
                      : 'text-[#6B3B45] hover:text-[#9E1437]'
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
                className="bg-white border border-[#F2C6D2] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-200 hover:border-[#D42252] shadow-[0_10px_30px_-18px_rgba(200,30,75,0.22)]"
              >
                <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-display text-sm text-[#6B3B45] mb-3">
                      <span className="font-bold text-[#C81E4B]">{study.category}</span>
                      <span aria-hidden="true" className="text-[#D42252]">·</span>
                      <span className="font-mono-tabular">{study.year}</span>
                      <span aria-hidden="true" className="text-[#D42252]">·</span>
                      <span>{study.role}</span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115] leading-snug text-balance mb-2">
                      {study.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#C81E4B] mb-4">{study.subtitle}</p>

                    <p className="text-[15px] md:text-base text-[#3B1F25] leading-relaxed mb-4">
                      {study.summary}
                    </p>

                    {study.roleItems && study.roleItems.length > 0 && (
                      <div className="mb-6 pt-4 border-t border-[#F7DCE4]">
                        <p className="font-display text-sm font-bold text-[#2B1115] mb-3">
                          {study.roleTitle || 'Role'}
                        </p>
                        <ol className="space-y-2.5">
                          {study.roleItems.map((item, idx) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-[15px] text-[#2B1115] leading-relaxed"
                            >
                              <span className="font-mono-tabular text-xs font-bold text-[#B81440] bg-[#FDE8EE] border border-[#F4B6C7] w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {study.methodology && (
                      <div className="mb-5 pt-4 border-t border-[#F7DCE4]">
                        <p className="font-display text-sm font-bold text-[#2B1115] mb-1.5">
                          Methodology &amp; Execution Process
                        </p>
                        <p className="text-[15px] text-[#6B3B45] leading-relaxed">
                          {study.methodology}
                        </p>
                      </div>
                    )}

                    {study.outcomes.length > 0 && (
                      <ul className="space-y-2.5 mb-6">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2.5 text-[15px] text-[#2B1115] leading-relaxed">
                            <Check className="w-4 h-4 text-[#D42252] shrink-0 mt-1" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#F7DCE4] font-display text-sm font-medium text-[#6B3B45] leading-relaxed">
                    {study.tools.join(' · ')}
                  </div>
                </div>

                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#F2C6D2] bg-gradient-to-br from-[#471020] via-[#310B16] to-[#21070E] text-[#FFF7F9] p-6 md:p-7 flex flex-col justify-between min-h-[280px]">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        Documentation Box
                      </p>
                      <p className="text-sm text-[#FF9EB7] mt-0.5">
                        {photos.length > 0
                          ? `${photos.length} documentation photo(s) attached`
                          : 'No documentation photos attached yet'}
                      </p>
                    </div>

                    {canEdit && (
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {photos.length > 0 && (
                          <button
                            type="button"
                            onClick={() => onDeleteSlotMedia(study.slotKey)}
                            className="inline-flex items-center gap-1 px-2.5 py-2 font-display text-xs font-semibold text-white bg-[#C81E4B] hover:bg-[#9E1437] rounded-md cursor-pointer transition-colors whitespace-nowrap"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete All</span>
                          </button>
                        )}
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-sm font-semibold text-[#2B1115] bg-white hover:bg-[#FDE8EE] rounded-md cursor-pointer transition-colors whitespace-nowrap">
                          <ImagePlus className="w-4 h-4 text-[#C81E4B]" />
                          <span>{photos.length > 0 ? 'Add Photos' : 'Upload Photos'}</span>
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
                    )}
                  </div>

                  {!canEdit && photos.length === 0 ? (
                    <div className="my-auto rounded-xl border border-white/15 bg-[#21070E]/70 p-6 flex flex-col items-center justify-center text-center gap-2">
                      <ShieldCheck className="w-6 h-6 text-[#FF9EB7]" />
                      <p className="font-display text-sm font-semibold text-white">
                        Verified Documentation
                      </p>
                      <p className="text-xs text-[#FFE4EC]/80 max-w-[26ch] leading-relaxed">
                        Project documentation photos have not been attached to this portfolio yet.
                      </p>
                    </div>
                  ) : (
                    <div
                      className={`grid gap-3 my-auto ${
                        !canEdit && photos.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative group rounded-xl overflow-hidden border border-[#FF9EB7]/25 bg-[#21070E] aspect-[16/10]"
                        >
                          <ProtectedImage
                            src={withBaseUrl(photo.dataUrl)}
                            alt={photo.caption || study.title}
                            clickable
                            onClick={() =>
                              onOpenLightbox({
                                title: study.title,
                                subtitle: photo.caption || study.subtitle,
                                type: 'image',
                                src: withBaseUrl(photo.dataUrl),
                              })
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => onDeleteMedia(photo.id)}
                              className="absolute top-2 right-2 z-20 inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#C81E4B] text-white hover:bg-[#9E1437] cursor-pointer shadow opacity-95 hover:opacity-100 transition-opacity"
                              aria-label="Delete documentation photo"
                              title="Delete this photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}

                      {canEdit &&
                        Array.from({ length: Math.max(1, 4 - photos.length) }).map((_, emptyIdx) => {
                          const slotNumber = photos.length + emptyIdx + 1;
                          return (
                            <label
                              key={`empty-${study.id}-${slotNumber}`}
                              className="aspect-[16/10] rounded-xl border border-dashed border-[#FF9EB7]/50 bg-[#21070E]/60 hover:bg-[#310B16] hover:border-[#FF9EB7] p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"
                            >
                              <ImagePlus className="w-5 h-5 text-[#FF9EB7] mb-1.5 group-hover:scale-110 transition-transform" />
                              <span className="font-display text-xs font-semibold text-[#FFE4EC]">
                                {photos.length >= 4 ? 'Add Photo' : `Upload Photo ${slotNumber}`}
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
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
