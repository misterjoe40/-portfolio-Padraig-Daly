import React from 'react';
import { PageRoute, PortfolioSettings } from '../types/portfolio';
import { SocialRow } from './SocialIcons';

interface FooterProps {
  settings: PortfolioSettings;
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate }) => {
  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer className="border-t border-zinc-900 bg-[#050505]">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Identity & Socials */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-base font-bold tracking-[0.06em] uppercase text-white">
              <span className="text-red-600">{settings.artistName.split(' ')[0]}</span>
              {settings.artistName.includes(' ')
                ? ` ${settings.artistName.split(' ').slice(1).join(' ')}`
                : ''}{' '}
              <span className="text-zinc-500 font-medium">· {settings.roleTitle}</span>
            </p>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              3D design, digital sculpting, game development, practical TV &amp; film props, CAD for 3D printing, and animation. Based in {settings.location}.
            </p>
            <div className="pt-2">
              <SocialRow socials={settings.socials} size="sm" />
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-zinc-500">Navigation</p>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['gallery', 'Gallery'],
                  ['projects', 'Projects'],
                  ['blog', 'Blog'],
                  ['about', 'About & Info'],
                  ['contact', 'Contact'],
                ] as [PageRoute, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className="text-left text-zinc-400 hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3 md:text-right">
            <p className="text-xs font-medium text-zinc-500">Direct Contact</p>
            <div className="space-y-1.5 text-sm">
              <p className="text-zinc-300">{settings.location}</p>
              <p>
                <a
                  href={`mailto:${settings.email}`}
                  className="font-mono text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  {settings.email}
                </a>
              </p>
              {settings.phone && (
                <p>
                  <a
                    href={telHref}
                    className="font-mono text-xs text-zinc-400 hover:text-white transition-colors tabular-nums"
                  >
                    {settings.phone}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {settings.artistName}. All rights reserved.
          </p>
          <p>{settings.location} · Open for commissions &amp; collaborations</p>
        </div>
      </div>
    </footer>
  );
};
