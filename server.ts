import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_BLOG_HOST = 'deadbeatdesign40.blogspot.com';
const ALLOWED_EMBED_HOSTS = new Set([
  'sketchfab.com',
  'www.sketchfab.com',
  'youtube.com',
  'www.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
  'vimeo.com',
  'artstation.com',
  'www.artstation.com',
  'marmoset.co',
  'viewer.marmoset.co',
]);

interface BlogBlock {
  type: 'paragraph' | 'image' | 'embed';
  text?: string;
  src?: string;
  alt?: string;
}

interface ParsedBlogPost {
  id: string;
  title: string;
  published: string;
  publishedDate: string;
  categories: string[];
  originalUrl: string;
  coverImage: string;
  excerpt: string;
  readTime: string;
  blocks: BlogBlock[];
}

interface CacheEntry {
  timestamp: number;
  blogTitle: string;
  blogSubtitle: string;
  blogUrl: string;
  posts: ParsedBlogPost[];
}

const feedCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 3 * 60 * 1000;

function validateBlogspotHost(rawUrl?: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return DEFAULT_BLOG_HOST;
  try {
    const withProto = /^https?:\/\//i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    if (!/^[a-z0-9-]+\.blogspot\.com$/.test(host)) return null;
    return host;
  } catch {
    return null;
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 65535 ? String.fromCharCode(n) : '';
    });
}

function sanitizeImageUrl(url?: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    let href = parsed.toString();
    if (href.startsWith('http://')) {
      href = `https://${href.slice(7)}`;
    }
    // Upgrade low-res Blogger thumbnails to crisp high-res
    if (
      parsed.hostname.includes('blogspot.com') ||
      parsed.hostname.includes('googleusercontent.com')
    ) {
      href = href.replace(/\/s\d+(?:-[a-z0-9-]+)*\//i, '/s1200/');
    }
    if (parsed.hostname.includes('img.youtube.com')) {
      href = href.replace(/\/default\.jpg$/i, '/hqdefault.jpg');
    }
    return href;
  } catch {
    return '';
  }
}

function sanitizeEmbedSrc(rawSrc?: string): string {
  if (!rawSrc) return '';
  try {
    const cleaned = rawSrc.trim().startsWith('//') ? `https:${rawSrc.trim()}` : rawSrc.trim();
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:') return '';
    if (!ALLOWED_EMBED_HOSTS.has(parsed.hostname.toLowerCase())) return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

function parseBloggerContentHtml(html: string): { blocks: BlogBlock[]; firstImage: string } {
  const blocks: BlogBlock[] = [];
  let firstImage = '';

  // Tokenize iframes, images, and text segments in document order
  const tokenRegex = /<iframe\b[^>]*\bsrc=["']([^"']+)["'][^>]*>[\s\S]*?<\/iframe>|<img\b[^>]*>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pushTextChunk = (chunk: string) => {
    const normalized = chunk
      .replace(/<(?:br|\/p|\/div|\/li|\/h[1-6])\b[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' ');
    const decoded = decodeHtmlEntities(normalized);
    const lines = decoded
      .split(/\n+/)
      .map((line) => line.replace(/\s+/g, ' ').trim())
      .filter((line) => line.length > 0);
    for (const line of lines) {
      blocks.push({ type: 'paragraph', text: line });
    }
  };

  while ((match = tokenRegex.exec(html)) !== null) {
    if (match.index > lastIndex) {
      pushTextChunk(html.slice(lastIndex, match.index));
    }

    const fullTag = match[0];
    if (fullTag.toLowerCase().startsWith('<iframe')) {
      const safeSrc = sanitizeEmbedSrc(match[1]);
      if (safeSrc) {
        blocks.push({ type: 'embed', src: safeSrc });
      }
    } else if (fullTag.toLowerCase().startsWith('<img')) {
      const srcMatch = fullTag.match(/\bsrc=["']([^"']+)["']/i);
      const altMatch = fullTag.match(/\balt=["']([^"']*)["']/i);
      const safeImg = sanitizeImageUrl(srcMatch?.[1]);
      if (safeImg) {
        if (!firstImage) firstImage = safeImg;
        blocks.push({
          type: 'image',
          src: safeImg,
          alt: decodeHtmlEntities(altMatch?.[1] || 'Blogspot artwork'),
        });
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < html.length) {
    pushTextChunk(html.slice(lastIndex));
  }

  return { blocks, firstImage };
}

function formatReadableDate(isoString: string): string {
  try {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('en-IE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return isoString;
  }
}

async function fetchBlogspotFeed(host: string, bypassCache: boolean): Promise<CacheEntry> {
  const cached = feedCache.get(host);
  if (!bypassCache && cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached;
  }

  const feedUrl = `https://${host}/feeds/posts/default?alt=json&max-results=30`;
  const response = await fetch(feedUrl, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Blogspot feed returned HTTP ${response.status}`);
  }

  const json = (await response.json()) as {
    feed?: {
      title?: { $t?: string };
      subtitle?: { $t?: string };
      entry?: Array<{
        id?: { $t?: string };
        title?: { $t?: string };
        published?: { $t?: string };
        category?: Array<{ term?: string }>;
        content?: { $t?: string };
        summary?: { $t?: string };
        media$thumbnail?: { url?: string };
        link?: Array<{ rel?: string; href?: string }>;
      }>;
    };
  };

  const entries = json.feed?.entry ?? [];
  const posts: ParsedBlogPost[] = entries.map((entry, idx) => {
    const rawHtml = entry.content?.$t ?? entry.summary?.$t ?? '';
    const { blocks, firstImage } = parseBloggerContentHtml(rawHtml);
    const thumb = sanitizeImageUrl(entry.media$thumbnail?.url);
    const coverImage = firstImage || thumb;
    const textOnly = blocks
      .filter((b) => b.type === 'paragraph' && b.text)
      .map((b) => b.text!)
      .join(' ');
    const wordCount = textOnly ? textOnly.split(/\s+/).length : 0;
    const excerpt =
      textOnly.length > 190 ? `${textOnly.slice(0, 187).trim()}...` : textOnly || 'Read full post on Blogspot.';
    const altLink = entry.link?.find((l) => l.rel === 'alternate')?.href ?? `https://${host}/`;
    const categories = (entry.category ?? [])
      .map((c) => (c.term ?? '').trim())
      .filter(Boolean);

    return {
      id: entry.id?.$t ?? `blogspot-${idx}`,
      title: decodeHtmlEntities((entry.title?.$t ?? 'Untitled Post').trim()),
      published: entry.published?.$t ?? '',
      publishedDate: formatReadableDate(entry.published?.$t ?? ''),
      categories,
      originalUrl: altLink,
      coverImage,
      excerpt,
      readTime: `${Math.max(1, Math.ceil(wordCount / 180))} min read`,
      blocks,
    };
  });

  const result: CacheEntry = {
    timestamp: Date.now(),
    blogTitle: (json.feed?.title?.$t ?? 'Padraig Daly').trim(),
    blogSubtitle: decodeHtmlEntities((json.feed?.subtitle?.$t ?? '').trim()),
    blogUrl: `https://${host}/`,
    posts,
  };

  feedCache.set(host, result);
  return result;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.get('/api/blogspot', async (req, res) => {
    const rawUrl = typeof req.query.blogUrl === 'string' ? req.query.blogUrl : undefined;
    const refresh = req.query.refresh === '1';
    const host = validateBlogspotHost(rawUrl);

    if (!host) {
      res.status(400).json({
        error: 'Please provide a valid *.blogspot.com URL (for example https://deadbeatdesign40.blogspot.com/).',
      });
      return;
    }

    try {
      const payload = await fetchBlogspotFeed(host, refresh);
      res.json(payload);
    } catch (err) {
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Unable to reach Blogspot feed right now.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
