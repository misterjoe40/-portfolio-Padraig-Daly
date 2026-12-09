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
  'itch.io',
]);

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  if (match?.[1]) return match[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  return null;
}

export function getYouTubeThumbnailUrl(url?: string): string {
  const id = url ? extractYouTubeId(url) : null;
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
}

export function extractVimeoId(url: string): string | null {
  if (!url) return null;
  const match = url.trim().match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match?.[1] ?? null;
}

export function extractVimeoHash(url: string): string | null {
  if (!url) return null;
  const queryMatch = url.match(/[?&]h=([a-zA-Z0-9]+)/);
  if (queryMatch?.[1]) return queryMatch[1];
  const pathMatch = url.match(/vimeo\.com\/\d+\/([a-zA-Z0-9]+)/);
  return pathMatch?.[1] ?? null;
}

export function extractYouTubeStartSeconds(url: string): number | null {
  if (!url) return null;
  const match = url.match(/[?&](?:t|start)=(\d+)(?:s)?/i);
  if (match?.[1]) {
    const secs = Number(match[1]);
    return Number.isFinite(secs) && secs > 0 ? secs : null;
  }
  return null;
}

export function getVideoEmbedUrl(
  url?: string,
  options?: { autoplay?: boolean }
): { provider: 'youtube' | 'vimeo'; embedUrl: string } | null {
  if (!url) return null;
  const autoplay = options?.autoplay ?? true;
  const ytId = extractYouTubeId(url);
  if (ytId) {
    const startSecs = extractYouTubeStartSeconds(url);
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      ...(autoplay ? { autoplay: '1' } : {}),
      ...(startSecs ? { start: String(startSecs) } : {}),
    });
    return {
      provider: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytId}?${params.toString()}`,
    };
  }
  const vimeoId = extractVimeoId(url);
  if (vimeoId) {
    const vimeoHash = extractVimeoHash(url);
    const params = new URLSearchParams({
      ...(vimeoHash ? { h: vimeoHash } : {}),
      ...(autoplay ? { autoplay: '1' } : {}),
      title: '0',
      byline: '0',
      portrait: '0',
    });
    return {
      provider: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`,
    };
  }
  return null;
}

export function extractSketchfabId(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const embedMatch = trimmed.match(/sketchfab\.com\/models\/([a-fA-F0-9]{32})/);
  if (embedMatch?.[1]) return embedMatch[1];

  const slugMatch = trimmed.match(/sketchfab\.com\/3d-models\/[^/?#]+-([a-fA-F0-9]{32})/);
  if (slugMatch?.[1]) return slugMatch[1];

  const rawMatch = trimmed.match(/\b([a-fA-F0-9]{32})\b/);
  if (rawMatch?.[1]) return rawMatch[1];

  return null;
}

export function getSketchfabEmbedUrl(input?: string, autostart = true): string | null {
  const uid = extractSketchfabId(input);
  if (!uid) return null;
  const startParam = autostart ? 'autostart=1&' : '';
  return `https://sketchfab.com/models/${uid}/embed?${startParam}ui_theme=dark&ui_infos=0&ui_watermark=0&ui_hint=2`;
}

export interface SafeEmbedResult {
  src: string;
  providerLabel: string;
  aspectHint: 'video' | 'tall';
}

/**
 * Safely parses user-provided HTML embed snippets (e.g. Sketchfab, YouTube, Vimeo,
 * Marmoset, ArtStation <iframe> tags) or direct URLs and returns only an allowlisted
 * HTTPS iframe URL — never injects raw HTML into the DOM.
 */
export function parseSafeEmbedInput(
  rawInput?: string,
  options?: { autostart?: boolean }
): SafeEmbedResult | null {
  if (!rawInput || !rawInput.trim()) return null;
  const trimmed = rawInput.trim();
  const autostart = options?.autostart ?? true;

  // Check if user pasted a raw HTML snippet containing an <iframe src="...">
  const iframeSrcMatch = trimmed.match(/<iframe\b[^>]*\bsrc=["']([^"']+)["']/i);
  const candidateUrl = iframeSrcMatch?.[1] ?? trimmed;

  // Try known Sketchfab / YouTube / Vimeo URL converters first
  const sketchfab = getSketchfabEmbedUrl(candidateUrl, autostart);
  if (sketchfab) {
    return { src: sketchfab, providerLabel: 'Sketchfab 3D', aspectHint: 'video' };
  }

  const video = getVideoEmbedUrl(candidateUrl);
  if (video) {
    return {
      src: video.embedUrl.replace('&autoplay=1', '').replace('autoplay=1&', ''),
      providerLabel: video.provider === 'youtube' ? 'YouTube' : 'Vimeo',
      aspectHint: 'video',
    };
  }

  // Otherwise validate direct HTTPS iframe src against allowlisted portfolio embed hosts
  try {
    const normalized = candidateUrl.startsWith('//') ? `https:${candidateUrl}` : candidateUrl;
    const parsed = new URL(normalized);
    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_EMBED_HOSTS.has(host)) return null;

    let providerLabel = host.replace(/^www\./, '');
    if (host.includes('sketchfab')) providerLabel = 'Sketchfab 3D';
    else if (host.includes('youtube')) providerLabel = 'YouTube';
    else if (host.includes('vimeo')) providerLabel = 'Vimeo';
    else if (host.includes('marmoset')) providerLabel = 'Marmoset Viewer';
    else if (host.includes('artstation')) providerLabel = 'ArtStation';

    return { src: parsed.toString(), providerLabel, aspectHint: 'video' };
  } catch {
    return null;
  }
}

export function isSafeImageUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  if (/^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=]+$/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
