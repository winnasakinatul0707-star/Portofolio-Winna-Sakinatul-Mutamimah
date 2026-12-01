import React, { useRef } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { StoredMediaItem } from '../data/mediaStore';

interface PhotoStudioBannerProps {
  mediaItems: StoredMediaItem[];
  onClose: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<void>;
  onClearAll: () => Promise<void>;
}

export const PhotoStudioBanner: React.FC<PhotoStudioBannerProps> = ({
  mediaItems,
  onClose,
  onExportBackup,
  onImportBackup,
  onClearAll,
}) => {
  const importInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-[#2A120E] text-[#FDF8F6] border-b border-white/15">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-semibold text-[#F9A8BC]">
            Mode Kelola &amp; Unggah Foto Aktif ({mediaItems.length} foto tersimpan di browser ini)
          </p>
          <p className="text-sm text-[#FCE7EC] mt-0.5 leading-relaxed">
            Klik tombol unggah di foto profil, kotak dokumentasi karya, pengalaman kerja &amp; organisasi, pelatihan, atau sertifikat. Semua foto tersimpan otomatis di perangkat Anda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onExportBackup}
            disabled={mediaItems.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Cadangan (.json)</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) {
                await onImportBackup(file);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            <span>Impor Cadangan</span>
          </button>

          {mediaItems.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-[#B81D43] hover:bg-[#9E1437] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Foto</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold bg-white text-[#2B1410] hover:bg-[#F8E8EC] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <X className="w-4 h-4" />
            <span>Selesai</span>
          </button>
        </div>
      </div>
    </div>
  );
};
