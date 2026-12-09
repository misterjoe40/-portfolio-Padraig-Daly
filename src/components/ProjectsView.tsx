import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Link2, Play, X } from 'lucide-react';
import { PageRoute, ProjectCaseStudy } from '../types/portfolio';
import {
  getVideoEmbedUrl,
  getYouTubeThumbnailUrl,
  parseSafeEmbedInput,
} from '../utils/embeds';
import { ResilientImage } from './ResilientImage';

interface ProjectsViewProps {
  projects: ProjectCaseStudy[];
  activeProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  onNavigate: (page: PageRoute) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
  onNavigate,
}) => {
  const [playingIndexVideoId, setPlayingIndexVideoId] = useState<string | null>(null);
  const [heroPlayVideo, setHeroPlayVideo] = useState(false);
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption?: string } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  const openProjectDetail = (projectId: string) => {
    setHeroPlayVideo(false);
    setCopiedLink(false);
    onSelectProject(projectId);
  };

  const handleCopyProjectLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  // Dedicated Full Workflow Breakdown View
  if (activeProject) {
    const heroVideo = getVideoEmbedUrl(activeProject.videoUrl, { autoplay: heroPlayVideo });

    return (
      <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-12 lg:py-16">
        <div className="pb-8 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setHeroPlayVideo(false);
              onSelectProject(null);
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Project Workflows</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyProjectLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Link2 className="w-3.5 h-3.5" />
              )}
              <span>{copiedLink ? 'Link Copied' : 'Copy Share Link'}</span>
            </button>
            {activeProject.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors ${
                  link.primary
                    ? 'bg-red-600 text-white hover:bg-red-500'
                    : 'border border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-600 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
            {activeProject.pressLink && (
              <a
                href={activeProject.pressLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors"
              >
                <span>{activeProject.pressLink.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Project Title & Hero Media Stage */}
        <div className="pt-10 pb-14 border-b border-zinc-900 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              {activeProject.role && (
                <>
                  <span className="text-red-500 font-medium">{activeProject.role}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{activeProject.discipline}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeProject.year}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              {activeProject.title}
            </h1>
            <p className="text-xs text-zinc-500">{activeProject.client}</p>
            <p className="text-[15px] sm:text-base text-zinc-400 leading-[1.7] max-w-[66ch] pt-1">
              {activeProject.summary}
            </p>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-zinc-900 bg-black">
            {heroVideo && (!activeProject.coverImage || heroPlayVideo) ? (
              <iframe
                title={`${activeProject.title} — Featured Video`}
                src={heroVideo.embedUrl}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <>
                <ResilientImage
                  src={activeProject.coverImage}
                  alt={activeProject.title}
                  fallbackTitle={
                    activeProject.coverPlaceholderLabel || `${activeProject.title} — Final Render Slot`
                  }
                  aspectHint="16:9 Hero Render"
                  className="w-full h-full object-cover"
                />
                {heroVideo && (
                  <button
                    type="button"
                    onClick={() => setHeroPlayVideo(true)}
                    className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 shadow-lg transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Project Video</span>
                  </button>
                )}
              </>
            )}
          </div>

          {/* Brief, Technical Approach & Deliverables */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-xs font-medium text-zinc-500">Concept &amp; Context</h2>
              <p className="text-sm text-zinc-300 leading-[1.75]">{activeProject.challenge}</p>
            </div>
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-xs font-medium text-zinc-500">Technical Art &amp; Workflow</h2>
              <p className="text-sm text-zinc-300 leading-[1.75]">{activeProject.solution}</p>
            </div>
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-xs font-medium text-zinc-500">Deliverables &amp; Tools</h2>
              <ul className="space-y-1.5 text-sm text-zinc-300">
                {activeProject.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-zinc-600">—</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 text-xs text-zinc-500">{activeProject.tools.join(' · ')}</p>
            </div>
          </div>

          {/* Credits & Exhibitions */}
          {(activeProject.credits?.length || activeProject.exhibitions?.length) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-zinc-900">
              {activeProject.credits && activeProject.credits.length > 0 && (
                <div className="lg:col-span-6 space-y-3">
                  <h2 className="text-xs font-medium text-zinc-500">Collaborators &amp; Credits</h2>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                    {activeProject.credits.map((credit) => (
                      <div
                        key={`${credit.role}-${credit.name}`}
                        className="flex items-baseline justify-between gap-3 py-1.5 border-b border-zinc-900/90"
                      >
                        <dt className="text-zinc-500">{credit.role}</dt>
                        <dd className="text-zinc-200 font-medium text-right">{credit.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {activeProject.exhibitions && activeProject.exhibitions.length > 0 && (
                <div className="lg:col-span-6 space-y-3">
                  <h2 className="text-xs font-medium text-zinc-500">
                    Commissions, Funding &amp; Exhibitions
                  </h2>
                  <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                    {activeProject.exhibitions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-red-600 select-none">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {activeProject.pressLink && (
                    <div className="pt-2">
                      <a
                        href={activeProject.pressLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-400 transition-colors"
                      >
                        <span>{activeProject.pressLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Full Visual Step-by-Step Workflow Breakdown */}
        <div className="pt-14 space-y-14">
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-500">Step-by-Step Documentation</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Workflow Breakdown
            </h2>
          </div>

          <div className="space-y-16">
            {activeProject.stages.map((stage, idx) => {
              const singleEmbed = parseSafeEmbedInput(stage.embedHtml, { autostart: false });
              const multiEmbeds = (stage.embeds ?? [])
                .map((e) => {
                  const parsed = parseSafeEmbedInput(e.url, { autostart: false });
                  return parsed ? { ...parsed, label: e.label || parsed.providerLabel } : null;
                })
                .filter((e): e is NonNullable<typeof e> => Boolean(e));

              const allEmbeds = [
                ...(singleEmbed
                  ? [{ ...singleEmbed, label: stage.caption || singleEmbed.providerLabel }]
                  : []),
                ...multiEmbeds,
              ];

              const allImages: { src: string; caption?: string; fit?: 'cover' | 'contain' }[] = [
                ...(stage.image ? [{ src: stage.image, caption: stage.caption }] : []),
                ...(stage.images ?? []),
              ];

              const hasAnyMedia = allEmbeds.length > 0 || allImages.length > 0;

              return (
                <article
                  key={stage.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 border-b border-zinc-900 last:border-b-0"
                >
                  {/* Stage Notes */}
                  <div className="lg:col-span-4 space-y-4">
                    <p className="font-mono text-xs text-red-500 tabular-nums">
                      Stage {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(activeProject.stages.length).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {stage.phase}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-[1.75]">{stage.detail}</p>
                    {stage.caption && (
                      <p className="text-xs text-zinc-500 pt-2 border-t border-zinc-900">
                        {stage.caption}
                      </p>
                    )}
                  </div>

                  {/* Stage Multi-Media Grid */}
                  <div className="lg:col-span-8 space-y-5">
                    {!hasAnyMedia && (
                      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-zinc-900 bg-black">
                        <ResilientImage
                          src=""
                          alt={`${activeProject.title} — ${stage.phase}`}
                          fallbackTitle={stage.imagePlaceholderLabel || stage.phase}
                          aspectHint="16:10 Workflow Frame"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Video / 3D Embeds */}
                    {allEmbeds.length > 0 && (
                      <div
                        className={`grid grid-cols-1 gap-5 ${
                          allEmbeds.length > 1 ? 'md:grid-cols-2' : ''
                        }`}
                      >
                        {allEmbeds.map((emb, eIdx) => (
                          <figure
                            key={`${emb.src}-${eIdx}`}
                            className="overflow-hidden rounded-xl border border-zinc-900 bg-[#08080A] flex flex-col"
                          >
                            <div className="aspect-video bg-black">
                              <iframe
                                title={`${activeProject.title} — ${emb.label}`}
                                src={emb.src}
                                allow="autoplay; fullscreen; xr-spatial-tracking; picture-in-picture"
                                allowFullScreen
                                loading="lazy"
                                className="w-full h-full border-0"
                              />
                            </div>
                            {emb.label && (
                              <figcaption className="px-4 py-3 border-t border-zinc-900 text-xs text-zinc-400">
                                {emb.label}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}

                    {/* Still Photos & Renders */}
                    {allImages.length > 0 && (
                      <div
                        className={`grid grid-cols-1 gap-5 ${
                          allImages.length >= 2 ? 'sm:grid-cols-2' : ''
                        }`}
                      >
                        {allImages.map((img, iIdx) => {
                          const spanFull = allImages.length === 3 && iIdx === 0;
                          const isContain = img.fit === 'contain';
                          return (
                            <figure
                              key={`${img.src}-${iIdx}`}
                              onClick={() => setZoomedPhoto(img)}
                              className={`group cursor-zoom-in overflow-hidden rounded-xl border border-zinc-900 bg-black flex flex-col hover:border-zinc-700 transition-colors ${
                                spanFull ? 'sm:col-span-2' : ''
                              }`}
                            >
                              <div
                                className={`overflow-hidden bg-black flex items-center justify-center ${
                                  isContain
                                    ? 'aspect-[4/3] sm:aspect-[16/11] p-2 bg-[#040406]'
                                    : spanFull
                                    ? 'aspect-[16/9]'
                                    : 'aspect-[4/3]'
                                }`}
                              >
                                <ResilientImage
                                  src={img.src}
                                  alt={img.caption || `${stage.phase} image ${iIdx + 1}`}
                                  className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                                    isContain ? 'object-contain' : 'object-cover'
                                  }`}
                                />
                              </div>
                              {img.caption && (
                                <figcaption className="px-4 py-3 border-t border-zinc-900 bg-[#08080A] text-xs text-zinc-400">
                                  {img.caption}
                                </figcaption>
                              )}
                            </figure>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Workflow Conclusion & Download Links */}
          {activeProject.conclusion && (
            <div className="rounded-xl border border-zinc-900 bg-[#0A0A0C] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[68ch]">
                <p className="text-xs font-medium text-zinc-500">Conclusion</p>
                <p className="text-sm sm:text-[15px] text-zinc-300 leading-[1.75]">
                  {activeProject.conclusion}
                </p>
              </div>
              {activeProject.links && activeProject.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {activeProject.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        link.primary
                          ? 'bg-red-600 text-white hover:bg-red-500'
                          : 'border border-zinc-800 bg-[#050505] text-zinc-200 hover:border-zinc-600 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fullscreen Photo Lightbox */}
        {zoomedPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedPhoto.caption || 'Workflow image'}
            onClick={() => setZoomedPhoto(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-6"
          >
            <button
              type="button"
              onClick={() => setZoomedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-md border border-zinc-800 bg-black text-zinc-200 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.caption || 'Workflow photo'}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-full object-contain rounded-lg border border-zinc-900"
            />
            {zoomedPhoto.caption && (
              <p className="mt-4 text-xs text-zinc-400 text-center max-w-xl">
                {zoomedPhoto.caption}
              </p>
            )}
          </div>
        )}
      </section>
    );
  }

  // Projects Index List
  return (
    <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14 lg:py-20">
      <div className="space-y-3 max-w-2xl pb-12 border-b border-zinc-900">
        <p className="text-xs font-medium text-zinc-500">
          Projects · Full Production Workflows
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
          Workflow Breakdowns
        </h1>
        <p className="text-[15px] text-zinc-400 leading-relaxed">
          In-depth breakdowns of my production pipelines—from VR fluid simulations in RealFlow and Unity Shader Graph to ZBrush sculpts, CAD props, and finished renders.
        </p>
      </div>

      {/* Alternating Editorial Case Study Rows */}
      <div className="mt-12 divide-y divide-zinc-900">
        {projects.map((project, index) => {
          const cardVideo = getVideoEmbedUrl(project.videoUrl, { autoplay: true });
          const resolvedCover = project.coverImage || getYouTubeThumbnailUrl(project.videoUrl);
          const isPlayingHere = playingIndexVideoId === project.id && Boolean(cardVideo);

          return (
            <article
              key={project.id}
              className="py-12 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 overflow-hidden rounded-xl border border-zinc-900 bg-black ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="relative h-full min-h-[260px] aspect-[16/10] lg:aspect-auto">
                  {isPlayingHere && cardVideo ? (
                    <iframe
                      title={`${project.title} — Video`}
                      src={cardVideo.embedUrl}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full min-h-[260px] border-0"
                    />
                  ) : (
                    <div
                      onClick={() => openProjectDetail(project.id)}
                      className="group relative w-full h-full cursor-pointer"
                    >
                      <ResilientImage
                        src={resolvedCover}
                        alt={project.title}
                        fallbackTitle={project.coverPlaceholderLabel || project.title}
                        aspectHint="16:10 Workflow Cover"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {cardVideo && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingIndexVideoId(project.id);
                          }}
                          aria-label={`Play ${project.title} video`}
                          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-black/85 border border-zinc-700 text-white hover:bg-red-600 hover:border-red-600 transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play Video</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div
                className={`lg:col-span-6 flex flex-col justify-between gap-6 ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500">
                    <span className="font-mono text-red-500 tabular-nums">
                      0{index + 1}
                    </span>
                    {project.role && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-zinc-300 font-medium">{project.role}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{project.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openProjectDetail(project.id)}
                    className="text-left font-display text-2xl sm:text-3xl font-bold tracking-tight text-white hover:text-red-500 transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>

                  <p className="text-[15px] text-zinc-400 leading-[1.7] max-w-[58ch]">
                    {project.summary}
                  </p>

                  {/* Workflow Stage Index Preview */}
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-medium text-zinc-500">
                      Workflow Stages ({project.stages.length})
                    </p>
                    <ul className="space-y-1.5 text-sm text-zinc-300">
                      {project.stages.map((stage) => (
                        <li key={stage.id} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-zinc-600 select-none">—</span>
                          <span>{stage.phase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500">{project.tools.join(' · ')}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    {project.links?.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap ${
                          link.primary
                            ? 'text-red-500 hover:text-red-400'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{link.shortLabel || link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                    {project.pressLink && (
                      <a
                        href={project.pressLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
                      >
                        <span>RTÉ Culture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => openProjectDetail(project.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-red-500 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Full Workflow</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Commission CTA */}
      <div className="mt-16 pt-12 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="font-display text-xl font-semibold text-white">
            Have a game, VR experience, film, or custom prop production in mind?
          </h3>
          <p className="text-sm text-zinc-400">
            Available for freelance asset pipelines, real-time shaders, CAD prop engineering, and full production collaborations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate('contact');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-zinc-100 text-zinc-950 hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Discuss a Project</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
