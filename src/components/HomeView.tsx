import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { CORE_EXPERTISE, DISCIPLINE_STRIP } from '../data/portfolioData';
import {
  GalleryItem,
  PageRoute,
  PortfolioSettings,
  ProjectCaseStudy,
} from '../types/portfolio';
import { getVideoEmbedUrl, getYouTubeThumbnailUrl, parseSafeEmbedInput } from '../utils/embeds';
import { ResilientImage } from './ResilientImage';
import { SocialRow } from './SocialIcons';

interface HomeViewProps {
  settings: PortfolioSettings;
  featuredItems: GalleryItem[];
  featuredProjects: ProjectCaseStudy[];
  onNavigate: (page: PageRoute) => void;
  onOpenProject: (projectId: string) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  settings,
  featuredItems,
  featuredProjects,
  onNavigate,
  onOpenProject,
  onSelectGalleryItem,
}) => {
  const [reelPlaying, setReelPlaying] = useState(false);
  const reelEmbed = getVideoEmbedUrl(settings.demoReelUrl);
  const reelThumb = getYouTubeThumbnailUrl(settings.demoReelUrl);

  const scrollToReel = () => {
    setReelPlaying(true);
    const el = document.getElementById('demo-reel-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div>
      {/* Split-Screen Hero */}
      <section className="mx-auto max-w-[1360px] px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-400">
                <span>{settings.roleTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{settings.location}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-white max-w-xl">
                {settings.heroHeadline}
              </h1>

              <p className="text-[15px] sm:text-base text-zinc-400 leading-[1.7] max-w-[60ch]">
                {settings.heroIntro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('gallery');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToReel}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md border border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Demo Reel</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <SocialRow socials={settings.socials} size="sm" />
              <a
                href={settings.demoReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Open reel on YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Media Column: Interactive Demo Reel Stage (Real YouTube Reel) */}
          <div id="demo-reel-stage" className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-full overflow-hidden rounded-xl border border-zinc-800/90 bg-black">
              {reelPlaying && reelEmbed ? (
                <iframe
                  src={reelEmbed.embedUrl}
                  title={settings.demoReelTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setReelPlaying(true)}
                  aria-label={`Play ${settings.demoReelTitle}`}
                  className="group relative block w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-full text-left cursor-pointer"
                >
                  <ResilientImage
                    src={reelThumb}
                    alt="Padraig Daly 3D Artist Demo Reel preview"
                    fallbackTitle={settings.demoReelTitle}
                    aspectHint="16:9 YouTube Reel"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/25"
                  />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/95 text-white shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:bg-red-500">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-zinc-300">Showreel · YouTube</p>
                      <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                        {settings.demoReelTitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-300 tabular-nums shrink-0">
                      Play HD
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Disciplines Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-zinc-900 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-6">
          {DISCIPLINE_STRIP.map((discipline, idx) => (
            <div key={discipline} className="space-y-1">
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                0{idx + 1}
              </span>
              <p className="text-sm font-medium text-zinc-200">{discipline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-zinc-900 bg-[#08080A] py-3.5 select-none"
      >
        <div className="flex w-max animate-ticker whitespace-nowrap text-xs font-medium tracking-[0.14em] uppercase text-zinc-500">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>ZBrush Digital Sculpting</span>
              <span className="text-red-600">·</span>
              <span>Substance Painter PBR</span>
              <span className="text-red-600">·</span>
              <span>Unity Game Environments</span>
              <span className="text-red-600">·</span>
              <span>CAD &amp; FDM / SLA Prop Fabrication</span>
              <span className="text-red-600">·</span>
              <span>Tabletop Miniatures</span>
              <span className="text-red-600">·</span>
              <span>3D Animation &amp; Music Video Editing</span>
              <span className="text-red-600">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Production Projects & Workflow Case Studies */}
      {featuredProjects.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-6 lg:px-10 pt-20 pb-16 lg:pt-24 lg:pb-20 border-b border-zinc-900">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-zinc-900">
            <div className="space-y-2">
              <p className="text-xs font-medium text-zinc-500">
                Featured Projects · Production Workflows
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                VR Technical Art, Sculpting &amp; 3D-Printed Fabrication
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All Project Breakdowns</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.slice(0, 3).map((project, idx) => (
              <article
                key={project.id}
                onClick={() => onOpenProject(project.id)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-900 bg-[#0A0A0C] hover:border-zinc-700 transition-colors duration-150 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black">
                  <ResilientImage
                    src={project.coverImage}
                    alt={project.title}
                    fallbackTitle={project.coverPlaceholderLabel || project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                      <span className="truncate">
                        <span className="font-mono text-red-500 mr-2 tabular-nums">
                          0{idx + 1}
                        </span>
                        {project.role || project.discipline}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">{project.year}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-red-500 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-zinc-900 flex items-center justify-between gap-3 text-xs">
                    <span className="text-zinc-500 truncate">
                      {project.stages.length} workflow stages
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200 group-hover:text-white shrink-0">
                      <span>Read Breakdown</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Selected Gallery Highlights Bento Grid */}
      <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-zinc-900">
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-500">Selected Works</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              High-Resolution Renders &amp; Real-Time Models
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('gallery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
          {featuredItems.slice(0, 4).map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            const inlineEmbed = parseSafeEmbedInput(item.embedHtml || item.sketchfabUrl, {
              autostart: false,
            });
            return (
              <article
                key={item.id}
                className={`group overflow-hidden rounded-xl border border-zinc-900 bg-[#0A0A0C] hover:border-zinc-700 transition-colors duration-150 flex flex-col ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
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
                      allow="autoplay; fullscreen; xr-spatial-tracking; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div
                      onClick={() => onSelectGalleryItem(item)}
                      className="w-full h-full cursor-pointer"
                    >
                      <ResilientImage
                        src={item.thumbnail}
                        alt={item.title}
                        fallbackTitle={item.placeholderLabel || item.title}
                        aspectHint={item.aspectRatioLabel || (isWide ? '16:10 Slot' : '4:3 Slot')}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3 text-xs text-zinc-500">
                      <div className="flex items-center gap-2 truncate">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.software.join(' / ')}</span>
                      </div>
                      <span className="font-mono tabular-nums shrink-0">{item.year}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectGalleryItem(item)}
                      className="text-left font-display text-lg sm:text-xl font-semibold text-white hover:text-red-500 transition-colors duration-150 cursor-pointer"
                    >
                      {item.title}
                    </button>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectGalleryItem(item)}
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
                          <span>Cults3D Print</span>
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
      </section>

      {/* Core Expertise (Padraig's 4 Pillars) */}
      <section className="border-t border-zinc-900 bg-[#08080A]">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 py-20 lg:py-24">
          <div className="max-w-2xl space-y-3 pb-12">
            <p className="text-xs font-medium text-zinc-500">Core Capabilities</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              From Digital Sculpt to Real-Time Engine &amp; Physical Fabrication
            </h2>
            <p className="text-[15px] text-zinc-400 leading-relaxed">
              My work spans detailed characters, creatures, environments, and props for games, films, live events, and music videos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900 rounded-xl overflow-hidden">
            {CORE_EXPERTISE.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#050505] p-8 lg:p-10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    <span className="font-mono text-sm text-red-500 mr-2.5 tabular-nums">
                      {pillar.number}.
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] text-zinc-400 leading-[1.7] max-w-[58ch]">
                    {pillar.description}
                  </p>
                </div>
                <p className="text-xs text-zinc-500 pt-4 border-t border-zinc-900">
                  {pillar.tools}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dublin Studio & Commissions Callout */}
      <section className="border-t border-zinc-900">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-medium text-zinc-500">
                Dublin Creative Scene · Commissions &amp; Collaborations
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Looking for 3D models, game assets, or custom props?
              </h2>
              <p className="text-[15px] sm:text-base text-zinc-400 leading-[1.7] max-w-[66ch]">
                Based in Dublin’s vibrant creative scene, I stay connected with industry trends and collaborate with other professionals, always pushing the boundaries of design. Whether you’re looking for 3D models, game assets, or custom props, I’m open to new projects and collaborations.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md bg-zinc-100 text-zinc-950 hover:bg-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Start an Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>View Workflows</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
