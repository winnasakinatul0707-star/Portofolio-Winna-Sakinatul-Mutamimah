import React from 'react';
import { Award, Check, ImagePlus, Trash2 } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CAPABILITY_ITEM_LOGOS,
  CAPABILITY_PILLARS,
  CERTIFICATIONS,
  PROFILE,
  SOFTWARE_SKILLS,
  TRAININGS,
} from '../data/winnaPortfolioData';
import { StoredMediaItem, withBaseUrl } from '../data/mediaStore';
import { LightboxPayload } from './LightboxModal';
import { ProtectedImage } from '../components/ProtectedImage';

interface CredentialsSectionProps {
  mediaItems: StoredMediaItem[];
  canEdit: boolean;
  isEditMode: boolean;
  onUploadSlotFiles: (slotKey: string, files: FileList, defaultCaption?: string) => Promise<void>;
  onReplaceSlotFile: (slotKey: string, file: File, defaultCaption?: string) => Promise<void>;
  onDeleteMedia: (id: string) => Promise<void>;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  mediaItems,
  canEdit,
  isEditMode: _isEditMode,
  onUploadSlotFiles,
  onReplaceSlotFile,
  onDeleteMedia,
  onOpenLightbox,
}) => {
  const getSlotMedia = (slotKey: string) => mediaItems.filter((m) => m.slotKey === slotKey);
  const uploadedTrainingCount = TRAININGS.filter((t) => getSlotMedia(t.slotKey).length > 0).length;

  return (
    <section id="sertifikasi" className="py-16 md:py-24 border-b border-[#F2C6D2] bg-[#FFF7F9]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        <div>
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115] text-balance leading-tight">
              03. Certifications, Training &amp;{' '}
              <em className="font-editorial italic font-semibold text-[#D42252]">
                Achievements
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => {
              const certPhotos = getSlotMedia(cert.slotKey);

              return (
                <div
                  key={cert.id}
                  className="bg-white border border-[#F2C6D2] border-t-4 border-t-[#C81E4B] rounded-2xl p-6 flex flex-col justify-between hover:border-[#D42252] shadow-[0_8px_24px_-16px_rgba(200,30,75,0.2)] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-display text-sm text-[#6B3B45]">
                        {cert.issuer} · <span className="font-mono-tabular">{cert.year}</span>
                      </span>
                      {cert.score && (
                        <span className="font-mono-tabular text-xs font-semibold text-[#B81440] bg-[#FDE8EE] border border-[#F4B6C7] px-2.5 py-0.5 rounded-md">
                          {cert.score}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-[#2B1115] leading-snug mb-3">
                      {cert.name}
                    </h3>

                    <p className="text-[15px] text-[#3B1F25] leading-relaxed">
                      {cert.credentialDetail}
                    </p>
                  </div>

                  {(canEdit || certPhotos.length > 0) && (
                    <div className="mt-5 pt-4 border-t border-[#F7DCE4] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-bold uppercase tracking-wider text-[#6B3B45]">
                          {certPhotos.length > 0
                            ? `Certificates (${certPhotos.length})`
                            : 'Certificate'}
                        </span>
                        {canEdit && (
                          <label className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[#C81E4B] hover:text-[#2B1115] cursor-pointer whitespace-nowrap">
                            <ImagePlus className="w-3.5 h-3.5" />
                            <span>{certPhotos.length > 0 ? 'Add' : 'Upload'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={async (e) => {
                                if (e.target.files?.length) {
                                  await onUploadSlotFiles(cert.slotKey, e.target.files, cert.name);
                                  e.target.value = '';
                                }
                              }}
                            />
                          </label>
                        )}
                      </div>

                      {certPhotos.length > 0 ? (
                        <div
                          className={`grid gap-2.5 ${
                            certPhotos.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                          }`}
                        >
                          {certPhotos.map((photo, idx) => (
                            <div
                              key={photo.id}
                              className="relative group rounded-xl overflow-hidden border border-[#F2C6D2] bg-[#FFF7F9] aspect-[16/10]"
                            >
                              <ProtectedImage
                                src={withBaseUrl(photo.dataUrl)}
                                alt={`Certificate ${cert.name} ${idx + 1}`}
                                clickable
                                onClick={() =>
                                  onOpenLightbox({
                                    title: cert.name,
                                    subtitle: `${cert.issuer} · ${cert.score || cert.year}`,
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
                                  className="absolute top-1.5 right-1.5 z-20 w-7 h-7 rounded bg-[#C81E4B] hover:bg-[#9E1437] text-white inline-flex items-center justify-center cursor-pointer shadow opacity-95 hover:opacity-100 transition-opacity"
                                  aria-label="Delete certificate image"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        canEdit && (
                          <label className="aspect-[16/10] w-full rounded-xl border border-dashed border-[#D98299] bg-[#FDE8EE]/75 hover:bg-[#FDE8EE] hover:border-[#C81E4B] p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                            <ImagePlus className="w-6 h-6 text-[#C81E4B] mb-1.5 group-hover:scale-110 transition-transform" />
                            <span className="font-display text-sm font-semibold text-[#2B1115]">
                              Upload Certificate Image
                            </span>
                            <span className="text-xs text-[#6B3B45] mt-0.5">
                              Click to select one or more images
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={async (e) => {
                                if (e.target.files?.length) {
                                  await onUploadSlotFiles(cert.slotKey, e.target.files, cert.name);
                                  e.target.value = '';
                                }
                              }}
                            />
                          </label>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#F2C6D2]">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115] mb-2">
                <em className="font-editorial italic font-semibold text-[#D42252]">Edu</em>cation &amp; Academics
              </h3>
              <p className="text-sm font-mono-tabular text-[#6B3B45] mb-4">
                {PROFILE.education.period}
              </p>
              <div className="bg-gradient-to-br from-[#9E1437] via-[#6F0F28] to-[#2A0B12] text-[#FFF7F9] border border-[#F47294]/30 rounded-2xl p-6 space-y-3 shadow-[0_16px_36px_-18px_rgba(158,20,55,0.45)]">
                <p className="font-display text-lg font-bold text-white">
                  {PROFILE.education.degree}
                </p>
                <p className="text-[15px] text-[#FFE4EC]">{PROFILE.education.university}</p>
                <p className="font-mono-tabular text-[15px] font-semibold text-[#FFB3C6]">
                  GPA {PROFILE.education.gpa} — {PROFILE.education.honors}
                </p>
                <p className="pt-3 border-t border-white/15 text-sm md:text-[15px] text-[#FFE4EC] leading-relaxed">
                  <strong className="font-semibold text-white">Undergraduate Thesis: </strong>
                  {PROFILE.education.thesis}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {CAPABILITY_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#9E1437] mb-3">
                    {pillar.title}
                  </h4>
                  <ul className="divide-y divide-[#F2C6D2] border-y border-[#F2C6D2] bg-white/75 rounded-lg px-3">
                    {pillar.items.map((skill) => {
                      const logos = CAPABILITY_ITEM_LOGOS[skill];
                      return (
                        <li
                          key={skill}
                          className="py-2.5 flex items-center justify-between gap-2.5 text-[15px] text-[#2B1115]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Check className="w-4 h-4 text-[#D42252] shrink-0" />
                            <span>{skill}</span>
                          </div>
                          {logos && logos.length > 0 && (
                            <div
                              className="flex items-center gap-1.5 shrink-0 select-none"
                              onContextMenu={(e) => e.preventDefault()}
                            >
                              {logos.map((logo) => (
                                <img
                                  key={logo.name}
                                  src={withBaseUrl(logo.logoSrc)}
                                  alt={`Logo ${logo.name}`}
                                  title={logo.name}
                                  draggable={false}
                                  className="w-5 h-5 rounded object-contain pointer-events-none select-none"
                                />
                              ))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#9E1437] mb-3">
                  Software &amp; Applications
                </h4>
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  {SOFTWARE_SKILLS.map((software) => (
                    <div
                      key={software.id}
                      className="flex items-center gap-2.5 bg-white border border-[#F2C6D2] rounded-xl px-3 py-2.5 shadow-[0_4px_14px_-10px_rgba(200,30,75,0.2)]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#FFF7F9] border border-[#F7DCE4] flex items-center justify-center shrink-0 p-1">
                        <img
                          src={withBaseUrl(software.logoSrc)}
                          alt={`Logo ${software.name}`}
                          draggable={false}
                          className="w-full h-full object-contain pointer-events-none select-none"
                        />
                      </div>
                      <span className="font-display text-xs sm:text-[13px] font-semibold text-[#2B1115] leading-snug">
                        {software.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#2B1115]">
                Competency Training
              </h3>
              {(canEdit || uploadedTrainingCount > 0) && (
                <span className="font-mono-tabular text-xs text-[#B81440] font-semibold bg-[#FDE8EE] border border-[#F4B6C7] px-3 py-1 rounded-md">
                  {uploadedTrainingCount}/{TRAININGS.length} Certificates Attached
                </span>
              )}
            </div>

            <div className="bg-white border border-[#F2C6D2] rounded-2xl divide-y divide-[#F2C6D2] shadow-[0_8px_24px_-16px_rgba(200,30,75,0.18)]">
              {TRAININGS.map((training) => {
                const certPhotos = getSlotMedia(training.slotKey);
                const maxSlots = training.certificateSlots ?? 1;
                const certPhoto = certPhotos[0];
                const showCertColumn = canEdit || certPhotos.length > 0;

                return (
                  <div
                    key={training.id}
                    className="p-5 md:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center hover:bg-[#FFF9FA] transition-colors"
                  >
                    <div className={`${showCertColumn ? 'sm:col-span-7' : 'sm:col-span-12'} space-y-2`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-display text-sm text-[#6B3B45]">
                        <span className="font-semibold text-[#C81E4B]">
                          {training.provider} · {training.category}
                        </span>
                        <span className="font-mono-tabular">{training.year}</span>
                      </div>

                      <h4 className="font-display text-[18px] font-bold text-[#2B1115] leading-snug">
                        {training.title}
                      </h4>

                      <p className="text-[15px] text-[#3B1F25] leading-relaxed">
                        {training.detail}
                      </p>
                    </div>

                    {showCertColumn && (
                      <div className="sm:col-span-5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold uppercase tracking-wider text-[#6B3B45]">
                            {maxSlots > 1
                              ? `Training Certificates (${certPhotos.length}/${maxSlots})`
                              : 'Training Certificate'}
                          </span>
                          {canEdit &&
                            (maxSlots === 1 ? (
                              <label className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[#C81E4B] hover:text-[#2B1115] cursor-pointer whitespace-nowrap">
                                <ImagePlus className="w-3.5 h-3.5" />
                                <span>{certPhoto ? 'Replace' : 'Upload'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      await onReplaceSlotFile(
                                        training.slotKey,
                                        file,
                                        `Certificate ${training.title} — ${training.provider}`
                                      );
                                      e.target.value = '';
                                    }
                                  }}
                                />
                              </label>
                            ) : (
                              <label className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[#B81D43] hover:text-[#2B1410] cursor-pointer whitespace-nowrap">
                                <ImagePlus className="w-3.5 h-3.5" />
                                <span>{certPhotos.length > 0 ? 'Add' : 'Upload'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  multiple
                                  className="hidden"
                                  onChange={async (e) => {
                                    if (e.target.files?.length) {
                                      await onUploadSlotFiles(
                                        training.slotKey,
                                        e.target.files,
                                        `Certificate ${training.title} — ${training.provider}`
                                      );
                                      e.target.value = '';
                                    }
                                  }}
                                />
                              </label>
                            ))}
                        </div>

                        {maxSlots === 1 ? (
                          certPhoto ? (
                            <div className="relative group rounded-xl overflow-hidden border border-[#E5C7CC] bg-[#FDF8F6] aspect-[16/10]">
                              <ProtectedImage
                                src={withBaseUrl(certPhoto.dataUrl)}
                                alt={`Certificate ${training.title}`}
                                clickable
                                onClick={() =>
                                  onOpenLightbox({
                                    title: training.title,
                                    subtitle: `${training.provider} · Training Certificate ${training.year}`,
                                    type: 'image',
                                    src: withBaseUrl(certPhoto.dataUrl),
                                  })
                                }
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              {canEdit && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteMedia(certPhoto.id)}
                                  className="absolute top-1.5 right-1.5 z-20 w-7 h-7 rounded bg-[#B81D43] hover:bg-[#9E1437] text-white inline-flex items-center justify-center cursor-pointer shadow opacity-95 hover:opacity-100 transition-opacity"
                                  aria-label="Delete training certificate"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ) : (
                            canEdit && (
                              <label className="aspect-[16/10] w-full rounded-xl border border-dashed border-[#BA7A88]/70 bg-[#F8E8EC]/65 hover:bg-[#F8E8EC] hover:border-[#B81D43] p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                                <ImagePlus className="w-5 h-5 text-[#B81D43] mb-1 group-hover:scale-110 transition-transform" />
                                <span className="font-display text-xs font-semibold text-[#2B1410]">
                                  Upload Certificate
                                </span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      await onReplaceSlotFile(
                                        training.slotKey,
                                        file,
                                        `Certificate ${training.title} — ${training.provider}`
                                      );
                                      e.target.value = '';
                                    }
                                  }}
                                />
                              </label>
                            )
                          )
                        ) : (
                          <div className="grid grid-cols-2 gap-2.5">
                            {certPhotos.slice(0, maxSlots).map((photo, idx) => (
                              <div
                                key={photo.id}
                                className="relative group rounded-xl overflow-hidden border border-[#E5C7CC] bg-[#FDF8F6] aspect-[16/10]"
                              >
                                <ProtectedImage
                                  src={withBaseUrl(photo.dataUrl)}
                                  alt={`Certificate ${training.title} ${idx + 1}`}
                                  clickable
                                  onClick={() =>
                                    onOpenLightbox({
                                      title: training.title,
                                      subtitle: `${training.provider} · Certificate #${idx + 1}`,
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
                                    className="absolute top-1.5 right-1.5 z-20 w-7 h-7 rounded bg-[#B81D43] hover:bg-[#9E1437] text-white inline-flex items-center justify-center cursor-pointer shadow opacity-95 hover:opacity-100 transition-opacity"
                                    aria-label="Delete training certificate"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            ))}

                            {canEdit &&
                              Array.from({ length: Math.max(0, maxSlots - certPhotos.length) }).map(
                                (_, emptyIdx) => {
                                  const slotNumber = certPhotos.length + emptyIdx + 1;
                                  return (
                                    <label
                                      key={`empty-${training.id}-${slotNumber}`}
                                      className="aspect-[16/10] w-full rounded-xl border border-dashed border-[#BA7A88]/70 bg-[#F8E8EC]/65 hover:bg-[#F8E8EC] hover:border-[#B81D43] p-2.5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group"
                                    >
                                      <ImagePlus className="w-5 h-5 text-[#B81D43] mb-1 group-hover:scale-110 transition-transform" />
                                      <span className="font-display text-xs font-semibold text-[#2B1410]">
                                        Certificate {slotNumber}
                                      </span>
                                      <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        className="hidden"
                                        onChange={async (e) => {
                                          if (e.target.files?.length) {
                                            await onUploadSlotFiles(
                                              training.slotKey,
                                              e.target.files,
                                              `Certificate ${training.title} — ${training.provider}`
                                            );
                                            e.target.value = '';
                                          }
                                        }}
                                      />
                                    </label>
                                  );
                                }
                              )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-[#F2C6D2]">
          <div className="max-w-2xl mb-8">
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#2B1115]">
              Achievements &amp;{' '}
              <em className="font-editorial italic font-semibold text-[#D42252]">
                Honors
              </em>
            </h3>
            <p className="text-[15px] text-[#6B3B45] mt-2 leading-relaxed">
              Track record of academic achievements, scientific publications, organizational leadership awards, and national competition honors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((achievement, index) => (
              <div
                key={achievement.id}
                className="bg-white border border-[#F2C6D2] border-l-4 border-l-[#C81E4B] rounded-2xl p-6 md:p-7 flex flex-col justify-between hover:border-[#D42252] shadow-[0_8px_24px_-16px_rgba(200,30,75,0.18)] transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="inline-flex items-center gap-2 font-mono-tabular text-sm font-semibold text-[#C81E4B]">
                    <Award className="w-4 h-4 shrink-0" />
                    <span>0{index + 1}.</span>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-[#2B1115]">
                    {achievement.year}
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-xl md:text-2xl font-bold tracking-[-0.01em] text-[#2B1115] leading-snug mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-[15px] text-[#6B3B45] leading-relaxed">
                    {achievement.organizer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
