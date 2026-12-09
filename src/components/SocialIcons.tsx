import React from 'react';
import { SocialLinks } from '../types/portfolio';

interface SocialIconProps {
  className?: string;
}

export const ArtStationIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M1.77 16.88L3.7 20.22a2.12 2.12 0 0 0 1.84 1.07h11.63l-2.55-4.41H1.77zm20.45-.05a2.11 2.11 0 0 0-.31-1.08L15.17 4.07a2.12 2.12 0 0 0-1.84-1.07H9.67l10.22 17.71 2.02-3.5c.2-.33.31-.7.31-1.08v.7zm-9.66-2.81L7.79 5.75 3.01 14.02h9.55z" />
  </svg>
);

export const SketchfabIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-.86 15.86l-4.62-2.67V9.85l4.62 2.67v5.34zm.86-6.83L7.34 8.34 12 5.65l4.66 2.69L12 11.03zm5.48 4.16l-4.62 2.67v-5.34l4.62-2.67v5.34z" />
  </svg>
);

export const YouTubeIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.6 15.6V8.4l6.27 3.6-6.27 3.6z" />
  </svg>
);

export const BloggerIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zm-2.25 11.75A2.75 2.75 0 0 1 14.5 17.5h-5a2.75 2.75 0 0 1-2.75-2.75v-5.5A2.75 2.75 0 0 1 9.5 6.5h3.25a2.75 2.75 0 0 1 2.75 2.75v.5a.75.75 0 0 0 .75.75h.25a.75.75 0 0 1 .75.75v3.5zM9.75 10.5h2.5a.75.75 0 0 0 0-1.5h-2.5a.75.75 0 0 0 0 1.5zm4.5 3h-4.5a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5z" />
  </svg>
);

export const LinkedInIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export const VimeoIcon: React.FC<SocialIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M22.88 7.18c-.1 2.13-1.58 5.05-4.46 8.76-2.97 3.86-5.49 5.79-7.55 5.79-1.28 0-2.36-1.18-3.25-3.54l-1.77-6.5C5.2 9.33 4.5 8.15 3.74 8.15c-.17 0-.75.35-1.75 1.05L1 7.93c1.1-.97 2.18-1.94 3.25-2.91 1.46-1.26 2.56-1.92 3.29-1.99 1.73-.17 2.8 1.02 3.2 3.55.43 2.74.73 4.44.9 5.1.5 2.27 1.05 3.4 1.65 3.4.47 0 1.17-.74 2.1-2.21.93-1.47 1.43-2.59 1.5-3.36.13-1.27-.37-1.9-1.5-1.9-.53 0-1.08.12-1.65.37 1.1-3.59 3.19-5.34 6.28-5.24 2.29.07 3.37 1.55 3.24 4.44z" />
  </svg>
);

interface SocialRowProps {
  socials: SocialLinks;
  showLabels?: boolean;
  size?: 'sm' | 'md';
}

export const SocialRow: React.FC<SocialRowProps> = ({
  socials,
  showLabels = false,
  size = 'md',
}) => {
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';
  const items = [
    { key: 'artstation', label: 'ArtStation', href: socials.artstation, icon: <ArtStationIcon className={iconClass} /> },
    { key: 'sketchfab', label: 'Sketchfab', href: socials.sketchfab, icon: <SketchfabIcon className={iconClass} /> },
    { key: 'youtube', label: 'YouTube', href: socials.youtube, icon: <YouTubeIcon className={iconClass} /> },
    { key: 'blogger', label: 'Blogger', href: socials.blogger, icon: <BloggerIcon className={iconClass} /> },
    { key: 'linkedin', label: 'LinkedIn', href: socials.linkedin, icon: <LinkedInIcon className={iconClass} /> },
    { key: 'vimeo', label: 'Vimeo', href: socials.vimeo, icon: <VimeoIcon className={iconClass} /> },
  ].filter((item) => Boolean(item.href && item.href.trim()));

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={`inline-flex items-center justify-center gap-2 border border-zinc-800/90 bg-zinc-950 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors duration-150 whitespace-nowrap shrink-0 ${
            showLabels ? 'px-3.5 py-2 text-xs font-medium rounded-md' : 'w-10 h-10 rounded-md'
          }`}
        >
          {item.icon}
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
};
