import React, { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { isSafeImageUrl } from '../utils/embeds';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectHint?: string;
  compact?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  aspectHint,
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const validSrc = src && isSafeImageUrl(src) ? src : '';

  if (!validSrc || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#08080A] text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        {/* Minimalist CAD Wireframe Grid SVG */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-[0.16] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="cad-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#52525b"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cad-grid)" />
        </svg>

        {/* Subtle Corner Registration Marks */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 w-3 h-3 border-t border-l border-zinc-700"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-3 h-3 border-t border-r border-zinc-700"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-zinc-700"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-zinc-700"
        />

        {/* Center Placeholder Label */}
        <div className={`relative z-10 flex flex-col items-center ${compact ? 'px-4 py-4' : 'px-6 py-8'} max-w-sm`}>
          <div className="mb-3 inline-flex items-center justify-center w-10 h-10 rounded-md border border-zinc-800 bg-black/80 text-zinc-500">
            <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <p className="font-display text-xs sm:text-sm font-semibold text-zinc-300 tracking-wide">
            {fallbackTitle || alt}
          </p>
          <p className="mt-1 font-mono text-[11px] text-zinc-500">
            {aspectHint ? `${aspectHint} · ` : ''}Awaiting your artwork or embed
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
