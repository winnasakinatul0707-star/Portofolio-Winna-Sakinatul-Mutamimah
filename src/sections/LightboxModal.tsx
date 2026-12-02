import React, { useEffect } from 'react';
import { X, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { ProtectedImage } from '../components/ProtectedImage';
import { withBaseUrl } from '../data/mediaStore';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  type: 'image' | 'pdf';
  src: string;
  caption?: string;
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#21070E]/85 backdrop-blur-sm p-4 md:p-8 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#FFF7F9] text-[#2B1115] rounded-xl overflow-hidden border border-[#F2C6D2] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#F2C6D2] bg-white">
          <div className="min-w-0">
            <h3 className="font-display text-xl md:text-2xl font-bold text-[#2B1115] truncate">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-sm text-[#6B3B45] truncate mt-0.5">{item.subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {item.type === 'pdf' ? (
              <>
                <a
                  href={withBaseUrl(item.src)}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#2B1115] border border-[#F2C6D2] hover:border-[#C81E4B] hover:text-[#C81E4B] rounded-md transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh</span>
                </a>
                <a
                  href={withBaseUrl(item.src)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#2B1115] border border-[#F2C6D2] hover:border-[#C81E4B] hover:text-[#C81E4B] rounded-md transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Tab Baru</span>
                </a>
              </>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-xs font-medium text-[#9E1437] bg-[#FDE8EE] border border-[#F4B6C7] rounded-md whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C81E4B]" />
                <span>Pratinjau Terproteksi</span>
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 text-[#2B1115] hover:text-[#C81E4B] rounded-md transition-colors cursor-pointer"
              aria-label="Tutup pratinjau"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          className="flex-1 overflow-auto bg-[#FDE8EE]/60 flex items-center justify-center p-4 md:p-6"
          onContextMenu={(e) => e.preventDefault()}
        >
          {item.type === 'pdf' ? (
            <iframe
              src={withBaseUrl(item.src)}
              title={item.title}
              className="w-full h-[70vh] rounded-lg border border-[#E5C7CC] bg-white"
            />
          ) : (
            <ProtectedImage
              src={withBaseUrl(item.src)}
              alt={item.title}
              wrapperClassName="relative inline-flex items-center justify-center max-w-full max-h-[72vh] select-none"
              className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-lg shadow-sm"
            />
          )}
        </div>

        {item.caption && (
          <div className="px-6 py-3 bg-white border-t border-[#E5C7CC] text-sm text-[#6B4842]">
            {item.caption}
          </div>
        )}
      </div>
    </div>
  );
};
