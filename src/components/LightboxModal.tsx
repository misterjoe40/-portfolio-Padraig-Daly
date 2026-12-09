import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  ExternalLink,
  Image as ImageIcon,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GalleryItem } from '../types/portfolio';
import { getVideoEmbedUrl, parseSafeEmbedInput } from '../utils/embeds';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

type ViewerMode = 'render' | 'embed' | 'video';

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  onClose,
  onSelect,
}) => {
  const [mode, setMode] = useState<ViewerMode>('render');
  const [zoomed, setZoomed] = useState(false);

  const parsedEmbed = parseSafeEmbedInput(item?.embedHtml || item?.sketchfabUrl);
  const videoEmbed = getVideoEmbedUrl(item?.videoUrl);

  useEffect(() => {
    if (!item) return;
    setZoomed(false);

    const hasEmbed = Boolean(parseSafeEmbedInput(item.embedHtml || item.sketchfabUrl));
    const hasVideo = Boolean(getVideoEmbedUrl(item.videoUrl));

    if (hasEmbed) {
      setMode('embed');
    } else if (hasVideo) {
      setMode('video');
    } else {
      setMode('render');
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        const idx = items.findIndex((i) => i.id === item.id);
        onSelect(items[(idx + 1) % items.length]);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        const idx = items.findIndex((i) => i.id === item.id);
        onSelect(items[(idx - 1 + items.length) % items.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIdx = items.findIndex((i) => i.id === item.id);
  const hasRender = Boolean(item.thumbnail);
  const hasEmbed = Boolean(parsedEmbed);
  const hasVideo =
    Boolean(videoEmbed) &&
    parsedEmbed?.providerLabel !== 'Vimeo' &&
    parsedEmbed?.providerLabel !== 'YouTube';
  const showModeTabs = [hasRender, hasEmbed, hasVideo].filter(Boolean).length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-zinc-900 px-6 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
            {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <h2 className="font-display text-sm sm:text-base font-semibold text-white truncate">
            {item.title}
          </h2>
        </div>

        {/* Mode Switcher (only shown when item has multiple media types) */}
        {showModeTabs && (
          <div className="hidden md:flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-900 rounded-lg shrink-0">
            {hasRender && (
              <button
                type="button"
                onClick={() => setMode('render')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'render' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>High-Res Render</span>
              </button>
            )}

            {hasEmbed && parsedEmbed && (
              <button
                type="button"
                onClick={() => setMode('embed')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'embed' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>{parsedEmbed.providerLabel}</span>
              </button>
            )}

            {hasVideo && (
              <button
                type="button"
                onClick={() => setMode('video')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'video' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Video</span>
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelect(items[(currentIdx - 1 + items.length) % items.length])}
                aria-label="Previous work"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelect(items[(currentIdx + 1) % items.length])}
                aria-label="Next work"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Media Stage */}
        <div className="lg:col-span-8 xl:col-span-9 relative bg-black flex flex-col items-center justify-center min-h-[360px] lg:min-h-0 p-4 sm:p-8">
          {mode === 'embed' && parsedEmbed && (
            <iframe
              title={`${item.title} — ${parsedEmbed.providerLabel}`}
              src={parsedEmbed.src}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; fullscreen; xr-spatial-tracking; picture-in-picture; clipboard-write; encrypted-media; web-share"
              allowFullScreen
              className="w-full h-full min-h-[420px] lg:min-h-[70vh] rounded-lg border border-zinc-900 bg-black"
            />
          )}

          {mode === 'video' && videoEmbed && (
            <div className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden border border-zinc-900 bg-black">
              <iframe
                title={`${item.title} — Video Playback`}
                src={videoEmbed.embedUrl}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          )}

          {mode === 'render' && (
            <div className="relative w-full h-full flex flex-col items-center justify-center gap-4">
              <div className="relative w-full h-full flex items-center justify-center overflow-auto">
                <div
                  onClick={() => item.thumbnail && setZoomed((z) => !z)}
                  className={`relative transition-transform duration-300 ${
                    item.thumbnail
                      ? zoomed
                        ? 'scale-150 cursor-zoom-out'
                        : 'cursor-zoom-in max-h-[72vh] max-w-full'
                      : 'w-full max-w-2xl aspect-[16/10]'
                  }`}
                >
                  <ResilientImage
                    src={item.thumbnail}
                    alt={item.title}
                    fallbackTitle={item.placeholderLabel || item.title}
                    aspectHint={item.aspectRatioLabel}
                    className={
                      item.thumbnail
                        ? 'max-h-[72vh] w-auto max-w-full object-contain rounded-lg border border-zinc-900'
                        : 'w-full h-full rounded-lg border border-zinc-900'
                    }
                  />
                </div>
              </div>

              {item.thumbnail && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-950 border border-zinc-800 text-zinc-200 rounded-md hover:border-zinc-600 cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                  <span>{zoomed ? 'Reset Zoom' : 'Inspect 2x'}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Metadata Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 border-t lg:border-t-0 lg:border-l border-zinc-900 bg-[#08080A] p-6 sm:p-8 lg:overflow-y-auto flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs text-zinc-500">
                {item.categoryLabel} · <span className="font-mono tabular-nums">{item.year}</span>
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                {item.title}
              </h3>
            </div>

            <p className="text-sm text-zinc-400 leading-[1.7] whitespace-pre-line">
              {item.description}
            </p>

            {item.externalUrl && (
              <div className="pt-4 border-t border-zinc-900 space-y-2">
                <p className="text-xs font-medium text-zinc-500">
                  {item.externalUrl.includes('cults3d')
                    ? '3D Printable Release'
                    : item.externalUrl.includes('soundcloud')
                    ? 'Music Track'
                    : 'Featured Link'}
                </p>
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500 hover:text-red-400 transition-colors"
                >
                  <span>{item.externalLinkLabel || 'Open External Link'}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-zinc-900 space-y-2">
              <p className="text-xs font-medium text-zinc-500">Tools &amp; Pipeline</p>
              <p className="text-sm text-zinc-200">{item.software.join(' · ')}</p>
            </div>

            {item.specs.length > 0 && (
              <div className="pt-4 border-t border-zinc-900 space-y-3">
                <p className="text-xs font-medium text-zinc-500">Technical Details</p>
                <dl className="space-y-2.5">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 text-xs"
                    >
                      <dt className="text-zinc-500">{spec.label}</dt>
                      <dd className="font-mono text-zinc-200 text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-3">
            {item.sketchfabPageUrl && (
              <a
                href={item.sketchfabPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                <span>View on Sketchfab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {item.videoUrl && (
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                <span>Watch Source Video</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <span className="text-[11px] text-zinc-600 ml-auto">
              Use ← / → keys · ESC to close
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
