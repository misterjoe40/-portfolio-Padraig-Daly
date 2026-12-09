import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, RefreshCw, X } from 'lucide-react';
import { BlogspotFeedPayload, BlogspotPost } from '../types/portfolio';
import { loadBlogspotPosts } from '../utils/blogspot';
import { ResilientImage } from './ResilientImage';

interface BlogViewProps {
  blogspotUrl: string;
}

export const BlogView: React.FC<BlogViewProps> = ({ blogspotUrl }) => {
  const [feed, setFeed] = useState<BlogspotFeedPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLabel, setSelectedLabel] = useState('All');
  const [activePost, setActivePost] = useState<BlogspotPost | null>(null);

  const fetchPosts = useCallback(
    async (refresh = false) => {
      setLoading(true);
      setError('');
      try {
        const payload = await loadBlogspotPosts(blogspotUrl, refresh);
        setFeed(payload);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load articles from Blogspot right now.'
        );
      } finally {
        setLoading(false);
      }
    },
    [blogspotUrl]
  );

  useEffect(() => {
    fetchPosts(false);
  }, [fetchPosts]);

  useEffect(() => {
    if (!activePost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePost]);

  const posts = feed?.posts ?? [];

  const availableLabels = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const cat of post.categories) {
        counts.set(cat, (counts.get(cat) ?? 0) + 1);
      }
    }
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name]) => name);
    return ['All', ...top];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedLabel === 'All') return posts;
    return posts.filter((p) => p.categories.includes(selectedLabel));
  }, [posts, selectedLabel]);

  return (
    <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14 lg:py-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-zinc-900">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-zinc-500">
            Blog · Auto-Synced from Blogspot
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
            Process &amp; Studio Journal
          </h1>
          <p className="text-[15px] text-zinc-400 leading-relaxed">
            Articles pulled automatically from{' '}
            <a
              href={blogspotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-white"
            >
              deadbeatdesign40.blogspot.com
            </a>
            . Whenever you publish a new post on Blogspot, it appears here automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
          <button
            type="button"
            onClick={() => fetchPosts(true)}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-600 hover:text-white transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Syncing…' : 'Sync Latest Posts'}</span>
          </button>

          <a
            href={blogspotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
          >
            <span>Open Blogspot</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Dynamic Category Filter Tabs (only when labels exist) */}
      {availableLabels.length > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950 border border-zinc-900 rounded-lg">
            {availableLabels.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedLabel(label)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedLabel === label
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
      )}

      {/* Loading State */}
      {loading && posts.length === 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-xl border border-zinc-900 bg-[#0A0A0C] overflow-hidden animate-pulse"
            >
              <div className="aspect-[16/9] bg-zinc-950" />
              <div className="p-6 space-y-3">
                <div className="h-3 w-32 bg-zinc-900 rounded" />
                <div className="h-5 w-3/4 bg-zinc-900 rounded" />
                <div className="h-4 w-full bg-zinc-900 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && posts.length === 0 && (
        <div className="mt-10 rounded-xl border border-zinc-900 bg-[#0A0A0C] p-10 text-center space-y-4">
          <p className="font-display text-lg font-semibold text-white">
            Could not fetch live Blogspot feed
          </p>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">{error}</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => fetchPosts(true)}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 cursor-pointer"
            >
              Retry Sync
            </button>
            <a
              href={blogspotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-medium rounded-md border border-zinc-800 text-zinc-300 hover:text-white"
            >
              Read on Blogspot
            </a>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredPosts.length === 0 && (
        <div className="mt-10 rounded-xl border border-zinc-900 bg-[#0A0A0C] p-10 text-center space-y-3">
          <p className="text-base font-medium text-zinc-300">No matching articles found.</p>
          {selectedLabel !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedLabel('All')}
              className="px-4 py-2 text-xs font-medium rounded-md border border-zinc-800 text-zinc-200 hover:border-zinc-600 cursor-pointer"
            >
              Show All Articles
            </button>
          )}
        </div>
      )}

      {/* Live Blogspot Articles Grid */}
      {filteredPosts.length > 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-900 bg-[#0A0A0C] hover:border-zinc-700 transition-colors flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-black">
                <ResilientImage
                  src={post.coverImage}
                  alt={post.title}
                  fallbackTitle={post.title}
                  aspectHint="Blogspot Article"
                  compact
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span>{post.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                    {post.categories.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[200px]">
                          {post.categories.slice(0, 2).join(' / ')}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-white group-hover:text-red-500 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex items-center justify-between gap-4 text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-zinc-300 group-hover:text-white">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-zinc-600">Blogspot</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Full Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
        >
          <article className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-zinc-800 bg-[#08080A]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-900 bg-[#08080A]/95 backdrop-blur-md px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 min-w-0">
                <span>{activePost.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activePost.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 border border-zinc-800 rounded-md hover:border-zinc-600 hover:text-white"
                >
                  <span>Original Post</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="space-y-3">
                {activePost.categories.length > 0 && (
                  <p className="text-xs text-zinc-500">
                    {activePost.categories.join(' · ')}
                  </p>
                )}
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  {activePost.title}
                </h2>
              </div>

              {/* Safe Structured Content Blocks (Paragraphs, Real Blogspot Images, Safe Embedded Videos/3D) */}
              <div className="space-y-6">
                {activePost.blocks.length > 0 ? (
                  activePost.blocks.map((block, idx) => {
                    if (block.type === 'image' && block.src) {
                      return (
                        <figure
                          key={idx}
                          className="overflow-hidden rounded-lg border border-zinc-900 bg-black"
                        >
                          <ResilientImage
                            src={block.src}
                            alt={block.alt || activePost.title}
                            className="w-full h-auto max-h-[600px] object-contain mx-auto"
                          />
                        </figure>
                      );
                    }
                    if (block.type === 'embed' && block.src) {
                      return (
                        <div
                          key={idx}
                          className="aspect-video overflow-hidden rounded-lg border border-zinc-900 bg-black"
                        >
                          <iframe
                            src={block.src}
                            title={`${activePost.title} embedded media ${idx + 1}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        </div>
                      );
                    }
                    if (block.type === 'paragraph' && block.text) {
                      return (
                        <p
                          key={idx}
                          className="text-[15px] sm:text-base text-zinc-300 leading-[1.8] max-w-[68ch] break-words"
                        >
                          {block.text}
                        </p>
                      );
                    }
                    return null;
                  })
                ) : (
                  <p className="text-sm text-zinc-400">
                    Open the original post on Blogspot to view full content.
                  </p>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
