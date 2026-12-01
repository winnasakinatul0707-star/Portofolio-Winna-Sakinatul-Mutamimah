import React, { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23100D]/85 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#FDF8F6] text-[#2B1410] rounded-xl overflow-hidden border border-[#E5C7CC] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5C7CC] bg-white">
          <div className="min-w-0">
            <h3 className="font-display text-xl md:text-2xl font-bold text-[#2B1410] truncate">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-sm text-[#6B4842] truncate mt-0.5">{item.subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={item.src}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#2B1410] border border-[#E5C7CC] hover:border-[#B81D43] hover:text-[#B81D43] rounded-md transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Unduh</span>
            </a>
            <a
              href={item.src}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#2B1410] border border-[#E5C7CC] hover:border-[#B81D43] hover:text-[#B81D43] rounded-md transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Tab Baru</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 text-[#2B1410] hover:text-[#B81D43] rounded-md transition-colors cursor-pointer"
              aria-label="Tutup pratinjau"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#F8E8EC]/60 flex items-center justify-center p-4 md:p-6">
          {item.type === 'pdf' ? (
            <iframe
              src={item.src}
              title={item.title}
              className="w-full h-[70vh] rounded-lg border border-[#E5C7CC] bg-white"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[72vh] object-contain rounded-lg shadow-sm"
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
