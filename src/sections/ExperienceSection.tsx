import React, { useState } from 'react';
import { Check, ImagePlus, Trash2 } from 'lucide-react';
import { ORGANIZATIONS, WORK_EXPERIENCES, ExperienceItem } from '../data/winnaPortfolioData';
import { StoredMediaItem, withBaseUrl } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';
import { ProtectedImage } from '../components/ProtectedImage';

interface ExperienceSectionProps {
  mediaItems: StoredMediaItem[];
  canEdit: boolean;
  isEditMode: boolean;
  onUploadSlotFiles: (slotKey: string, files: FileList, defaultCaption?: string) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onDeleteSlotMedia: (slotKey: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

type ExperienceTab = 'all' | 'work' | 'organization';

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  mediaItems,
  canEdit,
  isEditMode: _isEditMode,
  onUploadSlotFiles,
  onDeleteMedia,
  onDeleteSlotMedia,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('all');

  const getSlotMedia = (slotKey: string) => mediaItems.filter((m) => m.slotKey === slotKey);

  const renderItem = (item: ExperienceItem) => {
    const photos = getSlotMedia(item.slotKey);

    return (
      <article
        key={item.id}
        className="py-8 border-t border-[#F2C6D2] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
      >
        <div className="lg:col-span-4 space-y-2 border-l-3 border-[#D42252] pl-4 self-start">
          <p className="font-mono-tabular text-sm text-[#6B3B45]">{item.period}</p>
          <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-[#2B1115] leading-snug">
            {item.organization}
          </h3>
          <p className="font-display text-[15px] font-semibold text-[#C81E4B]">{item.role}</p>
          <p className="text-sm text-[#6B3B45] leading-relaxed">
            {item.location}
            {item.impactMetric ? ` · ${item.impactMetric}` : ''}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {item.projectOverview && (
            <p className="text-[15px] md:text-base text-[#3B1F25] leading-relaxed">
              {item.projectOverview}
            </p>
          )}

          <ul className="space-y-2.5">
            {item.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-[15px] md:text-base text-[#3B1F25] leading-relaxed">
                <Check className="w-4 h-4 text-[#D42252] shrink-0 mt-1" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {(canEdit || photos.length > 0) && (
            <div className="rounded-xl border border-[#F2C6D2] bg-[#FFF5F7] p-4 md:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#2B1115]">
                    Activity Photo Documentation
                  </p>
                  <p className="text-sm text-[#6B3B45] mt-0.5">
                    {photos.length > 0
                      ? `${photos.length} activity photo(s) attached`
                      : 'No activity photos attached yet'}
                  </p>
                </div>

                {canEdit && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {photos.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onDeleteSlotMedia(item.slotKey)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 font-display text-xs font-semibold bg-[#C81E4B] hover:bg-[#9E1437] text-white rounded-md cursor-pointer transition-colors whitespace-nowrap"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete All</span>
                      </button>
                    )}
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-sm font-semibold bg-[#330D17] hover:bg-[#C81E4B] text-[#FFF7F9] rounded-md cursor-pointer transition-colors whitespace-nowrap">
                      <ImagePlus className="w-4 h-4" />
                      <span>{photos.length > 0 ? 'Add Activity Photos' : 'Upload Activity Photos'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={async (e) => {
                          if (e.target.files?.length) {
                            await onUploadSlotFiles(
                              item.slotKey,
                              e.target.files,
                              `${item.organization} — ${item.role}`
                            );
                            e.target.value = '';
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative group rounded-xl overflow-hidden border border-[#F2C6D2] bg-white aspect-[16/10]"
                  >
                    <ProtectedImage
                      src={withBaseUrl(photo.dataUrl)}
                      alt={photo.caption || item.organization}
                      clickable
                      onClick={() =>
                        onOpenLightbox({
                          title: item.organization,
                          subtitle: `${item.role} · ${item.period}`,
                          type: 'image',
                          src: withBaseUrl(photo.dataUrl),
                          caption: photo.caption,
                        })
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => onDeleteMedia(photo.id)}
                        className="absolute top-1.5 right-1.5 z-20 w-7 h-7 rounded bg-[#C81E4B] hover:bg-[#9E1437] text-white inline-flex items-center justify-center cursor-pointer shadow opacity-95 hover:opacity-100 transition-opacity"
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
                        key={`empty-${item.id}-${slotNumber}`}
                        className="aspect-[16/10] rounded-xl border border-dashed border-[#D98299] bg-[#FDE8EE]/75 hover:bg-[#FDE8EE] hover:border-[#C81E4B] p-2.5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"
                      >
                        <ImagePlus className="w-5 h-5 text-[#C81E4B] mb-1 group-hover:scale-110 transition-transform" />
                        <span className="font-display text-xs font-semibold text-[#2B1115]">
                          {photos.length >= 4 ? 'Add Photo' : `Activity Photo ${slotNumber}`}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={async (e) => {
                            if (e.target.files?.length) {
                              await onUploadSlotFiles(
                                item.slotKey,
                                e.target.files,
                                `${item.organization} — ${item.role}`
                              );
                              e.target.value = '';
                            }
                          }}
                        />
                      </label>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section id="pengalaman" className="py-16 md:py-24 bg-white border-b border-[#F2C6D2]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115] text-balance leading-tight">
              02. Experience &amp;{' '}
              <em className="font-editorial italic font-semibold text-[#D42252]">
                Leadership
              </em>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FDE8EE] border border-[#F2C6D2] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter experience"
          >
            {[
              { key: 'all' as ExperienceTab, label: 'All Track Records' },
              { key: 'work' as ExperienceTab, label: 'Work Experience' },
              { key: 'organization' as ExperienceTab, label: 'Organizations & Volunteering' },
            ].map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3.5 py-2 font-display text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C81E4B] text-white shadow-sm'
                      : 'text-[#6B3B45] hover:text-[#9E1437]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {(activeTab === 'all' || activeTab === 'work') && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#9E1437]">
                Teaching &amp; Professional Practice Experience
              </h3>
              <span className="font-mono-tabular text-sm text-[#6B3B45]">
                3 Key Roles
              </span>
            </div>
            <div>{WORK_EXPERIENCES.map(renderItem)}</div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'organization') && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#9E1437]">
                Organizational Leadership &amp; Community Service
              </h3>
              <span className="font-mono-tabular text-sm text-[#6B3B45]">
                4 Leadership Roles
              </span>
            </div>
            <div className="border-b border-[#F2C6D2]">
              {ORGANIZATIONS.map(renderItem)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
