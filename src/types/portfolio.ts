export type PageRoute = 'home' | 'gallery' | 'projects' | 'blog' | 'about' | 'contact';

export type GalleryCategory =
  | 'all'
  | 'characters'
  | 'environments'
  | 'props'
  | 'animation'
  | 'interactive3d';

export interface SocialLinks {
  artstation: string;
  sketchfab: string;
  youtube: string;
  blogger: string;
  linkedin: string;
  vimeo: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all' | 'interactive3d'>;
  categoryLabel: string;
  year: string;
  featured: boolean;
  span: 'wide' | 'standard';
  thumbnail: string;
  placeholderLabel?: string;
  aspectRatioLabel?: string;
  summary: string;
  description: string;
  software: string[];
  specs: TechnicalSpec[];
  sketchfabUrl?: string;
  sketchfabPageUrl?: string;
  externalUrl?: string;
  externalLinkLabel?: string;
  videoUrl?: string;
  embedHtml?: string;
  isInteractive3D?: boolean;
}

export interface ProjectStage {
  id: string;
  phase: string;
  detail: string;
  image?: string;
  imagePlaceholderLabel?: string;
  images?: { src: string; caption?: string; fit?: 'cover' | 'contain' }[];
  embedHtml?: string;
  embeds?: { url: string; label?: string }[];
  caption?: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  role?: string;
  discipline: string;
  client: string;
  year: string;
  coverImage: string;
  coverPlaceholderLabel?: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tools: string[];
  credits?: { role: string; name: string }[];
  exhibitions?: string[];
  pressLink?: { label: string; url: string };
  links?: { label: string; shortLabel?: string; url: string; primary?: boolean }[];
  conclusion?: string;
  stages: ProjectStage[];
  videoUrl?: string;
  embedHtml?: string;
}

export interface BlogspotBlock {
  type: 'paragraph' | 'image' | 'embed';
  text?: string;
  src?: string;
  alt?: string;
}

export interface BlogspotPost {
  id: string;
  title: string;
  published: string;
  publishedDate: string;
  categories: string[];
  originalUrl: string;
  coverImage: string;
  excerpt: string;
  readTime: string;
  blocks: BlogspotBlock[];
}

export interface BlogspotFeedPayload {
  blogTitle: string;
  blogSubtitle: string;
  blogUrl: string;
  posts: BlogspotPost[];
}

export interface PortfolioSettings {
  artistName: string;
  roleTitle: string;
  location: string;
  phone: string;
  email: string;
  demoReelUrl: string;
  demoReelTitle: string;
  blogspotUrl: string;
  heroHeadline: string;
  heroIntro: string;
  aboutImage: string;
  headScanEmbedUrl: string;
  headScanPageUrl: string;
  socials: SocialLinks;
}

export interface PortfolioData {
  settings: PortfolioSettings;
  gallery: GalleryItem[];
  projects: ProjectCaseStudy[];
}
