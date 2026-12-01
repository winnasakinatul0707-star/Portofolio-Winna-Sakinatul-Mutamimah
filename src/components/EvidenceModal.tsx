import React, { useEffect, useState } from 'react';
import { X, Upload, ChevronLeft, ChevronRight, FileText, ExternalLink } from 'lucide-react';
import { CaseStudy, EVIDENCE_SLOTS } from '../data/portfolioData';
import { StoredMediaItem } from '../lib/evidenceStore';

export type ModalState =
  | { type: 'closed' }
  | { type: 'case'; study: CaseStudy }
  | { type: 'slot'; slotId: string; title: string; subtitle?: string }
  | { type: 'siapkerja'; url: string }
  | { type: 'cv'; url: string };

interface EvidenceModalProps {
  state: ModalState;
  onClose: () => void;
  mediaBySlot: Record<string, StoredMediaItem[]>;
  onOpenUploaderForSlot: (slotId: string) => void;
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({
  state,
  onClose,
  mediaBySlot,
  onOpenUploaderForSlot,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [state]);

  useEffect(() => {
    if (state.type === 'closed') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state, onClose]);

  if (state.type === 'closed') return null;

  if (state.type === 'cv') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pratinjau CV Winna Sakinatul Mutamimah"
        className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm sm:p-6"
        onClick={onClose}
      >
        <div
          className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4">
            <div className="min-w-0">
              <p className="text-xs text-zinc-500">Dokumen Resmi · Curriculum Vitae</p>
              <h3 className="truncate text-base font-semibold text-zinc-900">
                CV Winna Sakinatul Mutamimah (PDF)
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <a
                href={state.url}
                download="CV_Winna_Sakinatul_Mutamimah.pdf"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#881337]"
              >
                <FileText className="h-3.5 w-3.5" />
                Unduh PDF
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau CV"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 bg-zinc-100">
            <iframe
              src={state.url}
              title="Curriculum Vitae Winna Sakinatul Mutamimah"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    );
  }

  if (state.type === 'siapkerja') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Verifikasi Profil SiapKerja Kemnaker"
        className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm sm:p-6"
        onClick={onClose}
      >
        <div
          className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4">
            <div>
              <p className="text-xs text-zinc-500">Bukti Kredensial Eksternal · Portal Resmi Kemnaker RI</p>
              <h3 className="text-base font-semibold text-zinc-900">
                Profil Terverifikasi SiapKerja — Skor MCE 913 · IC3 753 · Pencapaian Nasional
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup bukti SiapKerja"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-6">
            <img
              src={state.url}
              alt="Tangkapan layar profil resmi SiapKerja Kemnaker Winna Sakinatul Mutamimah"
              referrerPolicy="no-referrer"
              className="mx-auto w-full max-w-2xl rounded-lg border border-zinc-200 bg-white shadow-sm"
            />
          </div>
        </div>
      </div>
    );
  }

  const slotId = state.type === 'case' ? state.study.evidenceSlotId : state.slotId;
  const slotMeta = EVIDENCE_SLOTS.find((s) => s.id === slotId);
  const items = mediaBySlot[slotId] || [];
  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const currentItem = items[safeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={state.type === 'case' ? state.study.title : state.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500">
              {state.type === 'case'
                ? `${state.study.categoryLabel} · ${state.study.institution} · ${state.study.year}`
                : `${slotMeta?.section || 'Bukti Portofolio'} · ${slotMeta?.cvReference || ''}`}
            </p>
            <h3
              className="mt-1 text-2xl font-semibold leading-snug text-zinc-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {state.type === 'case' ? state.study.title : state.title}
            </h3>
            {state.type === 'case' && (
              <p className="mt-0.5 text-sm text-zinc-600">{state.study.subtitle}</p>
            )}
            {state.type === 'slot' && state.subtitle && (
              <p className="mt-0.5 text-sm text-zinc-600">{state.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail bukti"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {items.length > 0 ? (
            <div className="mb-6">
              <div className="relative overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950">
                {currentItem.mimeType.startsWith('image/') ? (
                  <img
                    src={currentItem.dataUrl}
                    alt={currentItem.caption || currentItem.name}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[420px] w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 py-16 text-white">
                    <FileText className="h-10 w-10 text-zinc-300" />
                    <p className="text-sm font-medium">{currentItem.name}</p>
                    <a
                      href={currentItem.dataUrl}
                      download={currentItem.name}
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-100"
                    >
                      Unduh Berkas Bukti <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-950/70 text-white transition-colors hover:bg-zinc-950"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-950/70 text-white transition-colors hover:bg-zinc-950"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-zinc-600">
                  {currentItem.caption || currentItem.name}{' '}
                  <span className="font-mono text-zinc-400 tabular-nums">
                    ({safeIndex + 1}/{items.length})
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenUploaderForSlot(slotId);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9F1239] hover:underline"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Tambah atau kelola foto bukti
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-lg border border-zinc-200 bg-[#F8F8FA] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-zinc-900">Belum ada foto bukti terlampir pada slot ini</p>
                <p className="mt-0.5 text-xs text-zinc-600">
                  {slotMeta?.suggestion || 'Unggah dokumentasi foto, sertifikat, atau tangkapan layar proyek Anda.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenUploaderForSlot(slotId);
                }}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#881337]"
              >
                <Upload className="h-3.5 w-3.5" />
                Unggah Foto Bukti
              </button>
            </div>
          )}

          {state.type === 'case' && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-zinc-200 p-4">
                  <p className="text-xs font-semibold text-zinc-500">Konteks &amp; Tantangan</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">{state.study.challenge}</p>
                </div>
                <div className="rounded-lg border border-zinc-200 bg-[#F8F8FA] p-4">
                  <p className="text-xs font-semibold text-[#9F1239]">Relevansi untuk HR (L&amp;D / R&amp;D)</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-800">{state.study.hrTakeaway}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-500">Langkah Kerja &amp; Metodologi</p>
                <ul className="mt-3 space-y-2.5">
                  {state.study.approach.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700">
                      <span className="mt-0.5 font-mono text-xs font-medium text-[#9F1239] tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-zinc-200 pt-4">
                <p className="text-xs font-semibold text-zinc-500">Hasil &amp; Dampak Terukur</p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-900">{state.study.outcome}</p>
                <p className="mt-3 font-mono text-xs text-zinc-500">{state.study.methods}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
