import React from 'react';

interface ProtectedImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  onClick?: () => void;
  clickable?: boolean;
}

export const ProtectedImage: React.FC<ProtectedImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'relative w-full h-full select-none',
  onClick,
  clickable = false,
}) => {
  const preventSave = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  const base = import.meta.env.BASE_URL || '/';
  const resolvedSrc =
    src.startsWith('/') && !src.startsWith('//') && !src.startsWith(base)
      ? `${base.replace(/\/$/, '')}${src}`
      : src;

  return (
    <div
      className={wrapperClassName}
      onContextMenu={preventSave}
      onDragStart={preventSave}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        onContextMenu={preventSave}
        onDragStart={preventSave}
        className={`${className} pointer-events-none select-none`}
        style={{
          WebkitUserSelect: 'none',
          WebkitTouchCallout: 'none',
          WebkitUserDrag: 'none',
        } as React.CSSProperties}
      />
      {/* Transparent interaction shield blocks right-click "Save image" and drag-to-save */}
      <div
        onClick={onClick}
        onContextMenu={preventSave}
        onDragStart={preventSave}
        role={clickable && onClick ? 'button' : undefined}
        tabIndex={clickable && onClick ? 0 : undefined}
        aria-label={clickable && onClick ? `Perbesar ${alt}` : undefined}
        onKeyDown={
          clickable && onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        className={`absolute inset-0 z-10 bg-transparent ${
          clickable && onClick ? 'cursor-zoom-in' : 'cursor-default'
        }`}
      />
    </div>
  );
};
