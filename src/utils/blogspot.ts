import { BlogspotFeedPayload, BlogspotPost, BlogspotBlock } from '../types/portfolio';
import { parseSafeEmbedInput } from './embeds';

const DEFAULT_BLOG_URL = 'https://deadbeatdesign40.blogspot.com/';

function extractBlogspotHost(rawUrl?: string): string {
  try {
    const input = rawUrl?.trim() || DEFAULT_BLOG_URL;
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const parsed = new URL(withProto);
    const host = parsed.hostname.toLowerCase();
    if (/^[a-z0-9-]+\.blogspot\.com$/.test(host)) {
      return host;
    }
  } catch {
    // fallback
  }
  return 'deadbeatdesign40.blogspot.com';
}

function sanitizeImage(url?: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    let href = parsed.toString();
    if (href.startsWith('http://')) href = `https://${href.slice(7)}`;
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

function parseHtmlInBrowser(html: string): { blocks: BlogspotBlock[]; firstImage: string } {
  const blocks: BlogspotBlock[] = [];
  let firstImage = '';
  const doc = new DOMParser().parseFromString(html, 'text/html');

  const walk = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();

      if (tag === 'img') {
        const src = sanitizeImage(el.getAttribute('src') || undefined);
        if (src) {
          if (!firstImage) firstImage = src;
          blocks.push({
            type: 'image',
            src,
            alt: el.getAttribute('alt') || 'Blogspot artwork',
          });
        }
        return;
      }

      if (tag === 'iframe') {
        const safe = parseSafeEmbedInput(el.getAttribute('src') || undefined);
        if (safe) {
          blocks.push({ type: 'embed', src: safe.src });
        }
        return;
      }

      if (tag === 'script' || tag === 'style') return;
    }

    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (text) {
        const prev = blocks[blocks.length - 1];
        if (prev && prev.type === 'paragraph' && prev.text && prev.text.length < 180) {
          prev.text = `${prev.text} ${text}`.trim();
        } else {
          blocks.push({ type: 'paragraph', text });
        }
      }
      return;
    }

    node.childNodes.forEach((child) => walk(child));
  };

  walk(doc.body);
  return { blocks, firstImage };
}

function fetchViaJsonpFallback(host: string): Promise<BlogspotFeedPayload> {
  return new Promise((resolve, reject) => {
    const callbackName = `__blogspotCb_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error('Blogspot JSONP request timed out.'));
    }, 9000);

    const cleanup = () => {
      window.clearTimeout(timeout);
      delete (window as unknown as Record<string, unknown>)[callbackName];
      script.remove();
    };

    (window as unknown as Record<string, unknown>)[callbackName] = (json: {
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
    }) => {
      cleanup();
      const entries = json?.feed?.entry ?? [];
      const posts: BlogspotPost[] = entries.map((entry, idx) => {
        const rawHtml = entry.content?.$t ?? entry.summary?.$t ?? '';
        const { blocks, firstImage } = parseHtmlInBrowser(rawHtml);
        const thumb = sanitizeImage(entry.media$thumbnail?.url);
        const coverImage = firstImage || thumb;
        const textOnly = blocks
          .filter((b) => b.type === 'paragraph' && b.text)
          .map((b) => b.text!)
          .join(' ');
        const wordCount = textOnly ? textOnly.split(/\s+/).length : 0;
        const published = entry.published?.$t ?? '';
        let publishedDate = published;
        try {
          const d = new Date(published);
          if (!Number.isNaN(d.getTime())) {
            publishedDate = d.toLocaleDateString('en-IE', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            });
          }
        } catch {
          // ignore
        }

        return {
          id: entry.id?.$t ?? `blogspot-${idx}`,
          title: (entry.title?.$t ?? 'Untitled Post').trim(),
          published,
          publishedDate,
          categories: (entry.category ?? []).map((c) => (c.term ?? '').trim()).filter(Boolean),
          originalUrl:
            entry.link?.find((l) => l.rel === 'alternate')?.href ?? `https://${host}/`,
          coverImage,
          excerpt:
            textOnly.length > 190
              ? `${textOnly.slice(0, 187).trim()}...`
              : textOnly || 'Read full post on Blogspot.',
          readTime: `${Math.max(1, Math.ceil(wordCount / 180))} min read`,
          blocks,
        };
      });

      resolve({
        blogTitle: (json?.feed?.title?.$t ?? 'Padraig Daly').trim(),
        blogSubtitle: (json?.feed?.subtitle?.$t ?? '').trim(),
        blogUrl: `https://${host}/`,
        posts,
      });
    };

    script.src = `https://${host}/feeds/posts/default?alt=json-in-script&max-results=30&callback=${callbackName}`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      reject(new Error('Could not load Blogspot feed script.'));
    };
    document.head.appendChild(script);
  });
}

export async function loadBlogspotPosts(
  blogUrl?: string,
  refresh = false
): Promise<BlogspotFeedPayload> {
  const host = extractBlogspotHost(blogUrl);

  // Try server-side proxy first (fast, clean, no CORS issues)
  try {
    const query = new URLSearchParams({
      blogUrl: `https://${host}/`,
      ...(refresh ? { refresh: '1' } : {}),
    });
    const res = await fetch(`/api/blogspot?${query.toString()}`);
    if (res.ok) {
      const payload = (await res.json()) as BlogspotFeedPayload;
      if (Array.isArray(payload.posts)) {
        return payload;
      }
    }
  } catch {
    // Static self-host fallback below
  }

  // Automatic fallback for pure static self-hosting (GitHub Pages / Netlify / Cloudflare Pages)
  return fetchViaJsonpFallback(host);
}
