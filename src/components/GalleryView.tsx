import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types/portfolio';
import {
  extractSketchfabId,
  getVideoEmbedUrl,
  getYouTubeThumbnailUrl,
  parseSafeEmbedInput,
} from '../utils/embeds';
import { ResilientImage } from './ResilientImage';

interface GalleryViewProps {
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
}

const CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'characters', label: 'Characters & Creatures' },
  { id: 'environments', label: 'Environments' },
  { id: 'props', label: 'Props & 3D Printing' },
  { id: 'animation', label: 'Animations & Video' },
  { id: 'interactive3d', label: 'Interactive 3D' },
];

export const GalleryView: React.FC<GalleryViewProps> = ({ items, onSelectItem }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    if (activeCategory === 'interactive3d') {
      return items.filter(
        (item) =>
          item.isInteractive3D ||
          Boolean(extractSketchfabId(item.sketchfabUrl)) ||
          Boolean(extractSketchfabId(item.embedHtml))
      );
    }
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14 lg:py-20">
      {/* Page Header */}
      <div className="space-y-3 max-w-2xl pb-10 border-b border-zinc-900">
        <p className="text-xs font-medium text-zinc-500">
          Gallery · Interactive Sketchfab 3D, Renders &amp; Video
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
          3D Works &amp; Visual Archive
        </h1>
        <p className="text-[15px] text-zinc-400 leading-relaxed">
          Inspect real-time 3D geometry and textures directly in the embedded Sketchfab frames below, or open any piece for full details and external links. More models on{' '}
          <a
            href="https://sketchfab.com/JoeDaly"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-white"
          >
            sketchfab.com/JoeDaly
          </a>
          .
        </p>
      </div>

      {/* Interactive Filter Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950 border border-zinc-900 rounded-lg"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-zinc-500 tabular-nums">
          {filteredItems.length} {filteredItems.length === 1 ? 'work' : 'works'}
        </p>
      </div>

      {/* Gallery Grid with Direct Embedded 3D Frames */}
      {filteredItems.length === 0 ? (
        <div className="mt-12 rounded-xl border border-zinc-900 bg-[#0A0A0C] p-12 text-center space-y-4">
          <p className="text-base font-medium text-zinc-300">
            No works in this category yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className="inline-flex items-center px-4 py-2 text-xs font-medium rounded-md border border-zinc-800 text-zinc-200 hover:border-zinc-600 cursor-pointer"
          >
            Show All Works
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredItems.map((item) => {
            const isWide = item.span === 'wide' && activeCategory === 'all';
            const inlineEmbed = parseSafeEmbedInput(item.embedHtml || item.sketchfabUrl, {
              autostart: false,
            });
            const hasVideo = Boolean(getVideoEmbedUrl(item.videoUrl));
            const resolvedThumb = item.thumbnail || getYouTubeThumbnailUrl(item.videoUrl);

            return (
              <article
                key={item.id}
                className={`group overflow-hidden rounded-xl border border-zinc-900 bg-[#0A0A0C] hover:border-zinc-700 transition-colors duration-150 flex flex-col ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-black ${
                    isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  {inlineEmbed ? (
                    <iframe
                      title={item.title}
                      src={inlineEmbed.src}
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; fullscreen; xr-spatial-tracking; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div
                      onClick={() => onSelectItem(item)}
                      className="relative w-full h-full cursor-pointer"
                    >
                      <ResilientImage
                        src={resolvedThumb}
                        alt={item.title}
                        fallbackTitle={item.placeholderLabel || item.title}
                        aspectHint={item.aspectRatioLabel || (isWide ? '16:10 Slot' : '4:3 Slot')}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {hasVideo && (
                        <>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-600/95 text-white shadow-lg group-hover:scale-105 transition-transform">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                      <div className="flex items-center gap-2 truncate">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.software.join(' / ')}</span>
                      </div>
                      <span className="font-mono tabular-nums shrink-0">{item.year}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="text-left font-display text-lg sm:text-xl font-semibold text-white hover:text-red-500 transition-colors duration-150 cursor-pointer"
                    >
                      {item.title}
                    </button>

                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-zinc-900/90 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="inline-flex items-center gap-1.5 font-medium text-zinc-200 hover:text-white cursor-pointer"
                    >
                      <span>Details &amp; Fullscreen</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-4 text-zinc-500">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-red-500 hover:text-red-400 transition-colors"
                        >
                          <span>
                            {item.externalUrl.includes('cults3d')
                              ? '3D Printable (Cults3D)'
                              : item.externalLinkLabel || 'External Link'}
                          </span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {item.sketchfabPageUrl && (
                        <a
                          href={item.sketchfabPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-zinc-200 transition-colors"
                        >
                          <span>Sketchfab</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 3D Printable .STL Releases (Cults3D) */}
      {items.some((item) => item.externalUrl?.includes('cults3d')) && (
        <div className="mt-16 pt-12 border-t border-zinc-900">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-xl border border-zinc-900 bg-[#0A0A0C] p-6 sm:p-8">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-red-500">
                3D Printable .STL Releases · Cults3D
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                Print My Sculpts on Your Own Resin or FDM Printer
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Selected tabletop miniatures and prop masks are available as high-resolution, print-ready .STL files on Cults3D.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {items
                .filter((item) => item.externalUrl?.includes('cults3d'))
                .map((item) => (
                  <a
                    key={item.id}
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-zinc-800 bg-[#050505] text-zinc-100 hover:border-red-600 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>{item.title} (.STL)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
