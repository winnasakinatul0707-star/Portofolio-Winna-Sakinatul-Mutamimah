import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface StaticPhotoProps {
  relativePath: string;
  alt: string;
  caption?: string;
  variant?: 'dark' | 'light';
  className?: string;
  onZoom?: (resolvedUrl: string) => void;
}

export function getPublicAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export const StaticPhoto: React.FC<StaticPhotoProps> = ({
  relativePath,
  alt,
  caption,
  variant = 'light',
  className = '',
  onZoom,
}) => {
  const [hasError, setHasError] = useState(false);
  const resolvedUrl = getPublicAssetUrl(relativePath);

  if (hasError) {
    return (
      <div
        className={`relative rounded-xl overflow-hidden border flex flex-col items-center justify-center text-center p-3 transition-colors duration-300 ${
          variant === 'dark'
            ? 'border-[#F9A8BC]/35 bg-[#23100D]/70 text-[#FCE7EC]'
            : 'border-[#E5C7CC] bg-[#F8E8EC]/65 text-[#6B4842]'
        } ${className}`}
      >
        <ImageIcon
          className={`w-5 h-5 mb-1.5 ${
            variant === 'dark' ? 'text-[#F9A8BC]' : 'text-[#B81D43]'
          }`}
        />
        <span className="font-display text-xs font-semibold leading-snug line-clamp-2">
          {caption || alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative group rounded-xl overflow-hidden border transition-all duration-300 ${
        variant === 'dark'
          ? 'border-white/20 bg-[#23100D] hover:border-[#F9A8BC]/70'
          : 'border-[#E5C7CC] bg-white hover:border-[#B81D43]/60'
      } ${className}`}
    >
      <img
        src={resolvedUrl}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        onClick={() => onZoom?.(resolvedUrl)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
          onZoom ? 'cursor-zoom-in' : ''
        }`}
      />
    </div>
  );
};
