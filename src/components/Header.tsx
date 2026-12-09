import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/portfolio';

interface HeaderProps {
  activePage: PageRoute;
  artistName: string;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'about', label: 'About' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, artistName, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#050505]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-base font-bold tracking-[0.06em] text-white uppercase whitespace-nowrap shrink-0 cursor-pointer hover:text-zinc-200 transition-colors duration-150"
        >
          <span className="text-red-600">{artistName.split(' ')[0]}</span>
          {artistName.includes(' ') ? ` ${artistName.split(' ').slice(1).join(' ')}` : ''}
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-red-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activePage === 'contact'
                ? 'bg-red-600 text-white'
                : 'bg-zinc-100 text-zinc-950 hover:bg-white'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-md border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-900 bg-[#050505] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between py-3 px-2 text-left text-base font-medium border-b border-zinc-900/80 cursor-pointer ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-red-500">Current</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-3 w-full py-3 px-4 rounded-md bg-zinc-100 text-zinc-950 text-sm font-semibold text-center hover:bg-white cursor-pointer"
            >
              Contact & Commissions
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
