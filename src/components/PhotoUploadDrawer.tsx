import React, { useEffect, useRef, useState } from 'react';
import { X, Upload, Trash2, Download, FolderUp, Check } from 'lucide-react';
import { EVIDENCE_SLOTS, EvidenceSlotMeta } from '../data/portfolioData';
import {
  StoredMediaItem,
  fileToOptimizedDataUrl,
  saveMediaItem,
  deleteMediaItem,
  replaceAllMedia,
} from '../lib/evidenceStore';

interface PhotoUploadDrawerProps {
  isOpen: boolean;
  initialSlotId?: string | null;
  onClose: () => void;
  mediaItems: StoredMediaItem[];
  onRefresh: () => Promise<void>;
}

export const PhotoUploadDrawer: React.FC<PhotoUploadDrawerProps> = ({
  isOpen,
  initialSlotId,
  onClose,
  mediaItems,
  onRefresh,
}) => {
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    initialSlotId || EVIDENCE_SLOTS[0].id
  );
  const [captionInput, setCaptionInput] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialSlotId) {
      setSelectedSlotId(initialSlotId);
    }
  }, [initialSlotId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSlot: EvidenceSlotMeta =
    EVIDENCE_SLOTS.find((s) => s.id === selectedSlotId) || EVIDENCE_SLOTS[0];

  const slotItems = mediaItems.filter((m) => m.slotId === activeSlot.id);

  const showNotice = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsBusy(true);
    try {
      let added = 0;
      for (const file of Array.from(files)) {
        const dataUrl = await fileToOptimizedDataUrl(file);
        const item: StoredMediaItem = {
          id: `${activeSlot.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          slotId: activeSlot.id,
          name: file.name,
          caption: captionInput.trim() || activeSlot.title,
          dataUrl,
          mimeType: file.type || 'image/jpeg',
          uploadedAt: Date.now() + added,
        };
        await saveMediaItem(item);
        added++;
      }
      setCaptionInput('');
      await onRefresh();
      showNotice(`${added} berkas berhasil disimpan ke "${activeSlot.title}".`);
    } catch {
      showNotice('Terjadi kendala saat membaca berkas. Pastikan format gambar atau PDF valid.');
    } finally {
      setIsBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (id: string) => {
    setIsBusy(true);
    try {
      await deleteMediaItem(id);
      await onRefresh();
      showNotice('Berkas dihapus dari slot bukti.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), items: mediaItems });
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bukti-portofolio-winna-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Cadangan foto & bukti berhasil diunduh (.json).');
  };

  const handleImportBackup = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsBusy(true);
    try {
      const text = await files[0].text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed.items)) {
        await replaceAllMedia(parsed.items);
        await onRefresh();
        showNotice(`Berhasil memulihkan ${parsed.items.length} berkas bukti.`);
      } else {
        showNotice('Format file cadangan tidak sesuai.');
      }
    } catch {
      showNotice('Gagal membaca file cadangan JSON.');
    } finally {
      setIsBusy(false);
      if (importInputRef.current) importInputRef.current.value = '';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kelola Foto dan Bukti Portofolio"
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-3xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <p className="text-xs text-zinc-500">Penyimpanan Lokal Browser (Otomatis Tersimpan)</p>
            <h2
              className="text-2xl font-semibold text-zinc-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Kelola Foto &amp; Dokumen Bukti CV
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel pengelola foto"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {feedback && (
          <div className="flex items-center gap-2 border-b border-zinc-200 bg-[#FFF1F2] px-6 py-2.5 text-xs font-medium text-[#881337]">
            <Check className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="grid flex-1 overflow-hidden md:grid-cols-12">
          <div className="overflow-y-auto border-b border-zinc-200 bg-[#F8F8FA] p-4 md:col-span-5 md:border-b-0 md:border-r">
            <p className="mb-3 px-2 text-xs font-semibold text-zinc-500">
              Pilih Bagian CV ({EVIDENCE_SLOTS.length} Slot)
            </p>
            <div className="space-y-1">
              {EVIDENCE_SLOTS.map((slot) => {
                const count = mediaItems.filter((m) => m.slotId === slot.id).length;
                const isSelected = slot.id === activeSlot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-white font-semibold text-[#9F1239] shadow-sm ring-1 ring-zinc-200'
                        : 'text-zinc-700 hover:bg-white/70'
                    }`}
                  >
                    <span className="line-clamp-2 leading-snug">{slot.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400 tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col overflow-y-auto p-6 md:col-span-7">
            <div className="border-b border-zinc-200 pb-4">
              <p className="text-xs text-zinc-500">
                {activeSlot.section} · {activeSlot.cvReference}
              </p>
              <h3 className="mt-1 text-base font-semibold text-zinc-900">{activeSlot.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{activeSlot.suggestion}</p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="evidence-caption"
                  className="block text-xs font-medium text-zinc-700"
                >
                  Keterangan Foto / Dokumen (Opsional)
                </label>
                <input
                  id="evidence-caption"
                  type="text"
                  value={captionInput}
                  onChange={(e) => setCaptionInput(e.target.value)}
                  placeholder="Contoh: Dokumentasi uji coba Media Jepara di Kelas V SDN..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#9F1239] focus:outline-none"
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                multiple
                onChange={(e) => handleFilesSelected(e.target.files)}
                className="hidden"
              />

              <button
                type="button"
                disabled={isBusy}
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#9F1239] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#881337] disabled:opacity-50"
              >
                <Upload className="h-4 w-4" />
                {isBusy ? 'Memproses berkas...' : 'Pilih Foto atau PDF dari Perangkat'}
              </button>
            </div>

            <div className="mt-6 flex-1">
              <p className="text-xs font-semibold text-zinc-500">
                Berkas Terpasang di Slot Ini ({slotItems.length})
              </p>

              {slotItems.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                  Belum ada foto yang diunggah di bagian ini. Sebelum foto diunggah, portofolio tetap
                  menampilkan pelat editorial resmi secara otomatis.
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {slotItems.map((item) => (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-lg border border-zinc-200 bg-[#F8F8FA]"
                    >
                      {item.mimeType.startsWith('image/') ? (
                        <img
                          src={item.dataUrl}
                          alt={item.caption}
                          referrerPolicy="no-referrer"
                          className="h-28 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-28 items-center justify-center bg-zinc-100 px-3 text-center text-xs text-zinc-600">
                          {item.name}
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-2 p-2.5">
                        <p className="truncate text-xs text-zinc-700" title={item.caption}>
                          {item.caption}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Hapus ${item.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-rose-50 hover:text-[#9F1239]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
              <p className="text-[11px] text-zinc-500">
                Total tersimpan: <span className="font-mono tabular-nums">{mediaItems.length}</span> berkas
              </p>
              <div className="flex items-center gap-2">
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={(e) => handleImportBackup(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
                >
                  <FolderUp className="h-3.5 w-3.5" />
                  Pulihkan JSON
                </button>
                <button
                  type="button"
                  disabled={mediaItems.length === 0}
                  onClick={handleExportBackup}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  Cadangkan JSON
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
