import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CORE_EXPERTISE } from '../data/portfolioData';
import { PageRoute, PortfolioSettings } from '../types/portfolio';
import { parseSafeEmbedInput } from '../utils/embeds';
import { ResilientImage } from './ResilientImage';
import { SocialRow } from './SocialIcons';

interface AboutViewProps {
  settings: PortfolioSettings;
  onNavigate: (page: PageRoute) => void;
}

const SOFTWARE_PACKAGES = [
  { name: 'Autodesk 3ds Max', area: '3D Modeling & Scene Assembly' },
  { name: 'Maxon Cinema 4D', area: '3D Design & Motion Graphics' },
  { name: 'Pixologic ZBrush', area: 'Digital Sculpting & Characters' },
  { name: 'Unity 3D', area: 'Real-Time Games & Interactive Worlds' },
  { name: 'Unreal Engine', area: 'Real-Time Rendering & Environments' },
  { name: 'Substance Painter', area: 'PBR Texturing & Surface Lookdev' },
  { name: 'Next Limit RealFlow', area: 'Fluid & Dynamics Simulation' },
  { name: 'iPi Soft', area: 'Markerless Motion Capture' },
  { name: 'TopoGun', area: 'Retopology & Map Baking' },
];

const ABOUT_RENDERS = [
  {
    src: '/assets/aistudio/Screenshot_2026-12-08_154233_1a8452a2.png',
    title: 'Weathered Mask — PBR Material & Surface Study',
    caption: 'Layered metallic distress, stencil markings, and pore detail',
  },
  {
    src: '/assets/aistudio/Screenshot_2026-12-08_154259_c65da5e6.png',
    title: 'Stylized Character — Silhouette & Chiaroscuro Lighting',
    caption: 'Original character modeling and high-contrast studio lighting',
  },
];

export const AboutView: React.FC<AboutViewProps> = ({ settings, onNavigate }) => {
  const headScanEmbed = parseSafeEmbedInput(settings.headScanEmbedUrl, { autostart: false });

  return (
    <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14 lg:py-20">
      {/* 01. About Padraig Daly + Live Raw Photogrammetry Head Scan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-zinc-900">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-500">
              <span className="font-mono text-red-500 tabular-nums">01</span>
              <span aria-hidden="true">·</span>
              <span>About Padraig Daly</span>
              <span aria-hidden="true">·</span>
              <span>3D Artist &amp; Character Designer</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
              3D Artist &amp; Character Designer based in Dublin, Ireland.
            </h1>

            <div className="space-y-4 text-[15px] sm:text-base text-zinc-400 leading-[1.75] max-w-[65ch]">
              <p>
                I’m deeply passionate about 3D modeling, texturing, lighting, and animation—especially crafting original characters and creatures. One of the things that excites me most about this craft is how the 3D industry reinvents itself every year, constantly giving artists new ways to push the envelope.
              </p>
              <p>
                I began my career as a motion graphics animator before getting hooked on the 3D world. Since making that leap, I’ve never looked back and have been fortunate to collaborate with companies and studios across different parts of the world.
              </p>
              <p>
                While I’m rooted in Dublin, I’m happy to relocate to other regions or countries when the right studio role or on-site project comes along. Feel free to explore my portfolio and showreel—or get in touch directly for inquiries and collaborations.
              </p>
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-zinc-900">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onNavigate('gallery');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-zinc-100 text-zinc-950 hover:bg-white transition-colors cursor-pointer"
              >
                <span>View Portfolio Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors cursor-pointer"
              >
                <span>Watch Showreel</span>
              </button>
            </div>
            <SocialRow socials={settings.socials} showLabels size="sm" />
          </div>
        </div>

        {/* Right Column: Live Sketchfab Raw Photogrammetry Head Scan */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex-1 flex flex-col overflow-hidden rounded-xl border border-zinc-900 bg-[#0A0A0C]">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-black">
              {headScanEmbed ? (
                <iframe
                  title="Joe Head raw photogrammetry scan"
                  src={headScanEmbed.src}
                  allow="autoplay; fullscreen; xr-spatial-tracking; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
                />
              ) : (
                <ResilientImage
                  src={settings.aboutImage}
                  alt="Padraig Daly photogrammetry scan"
                  fallbackTitle="Joe Head Raw Photogrammetry Scan"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-5 border-t border-zinc-900 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Joe Head — Raw Photogrammetry Scan
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Interactive 3D self-scan by Padraig Daly
                </p>
              </div>
              {settings.headScanPageUrl && (
                <a
                  href={settings.headScanPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Sketchfab</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Personal Character & Material Studies */}
      <div className="py-16 border-b border-zinc-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ABOUT_RENDERS.map((render) => (
            <figure
              key={render.src}
              className="overflow-hidden rounded-xl border border-zinc-900 bg-black flex flex-col"
            >
              <div className="aspect-[4/4] sm:aspect-[5/4] bg-black flex items-center justify-center p-4">
                <ResilientImage
                  src={render.src}
                  alt={render.title}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </div>
              <figcaption className="px-6 py-4 border-t border-zinc-900 bg-[#08080A] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-display text-sm font-semibold text-white">
                  {render.title}
                </span>
                <span className="text-xs text-zinc-500">{render.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* 02. Versatile Toolbox & 3D Packages */}
      <div className="py-16 border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-500">
              <span className="font-mono text-red-500 tabular-nums">02</span>
              <span aria-hidden="true">·</span>
              <span>Tools &amp; Technical Focus</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Tools in a Toolbox, Not Religion.
            </h2>

            <div className="space-y-4 text-[15px] text-zinc-400 leading-[1.75]">
              <p>
                Working as a CG artist over the years has given me hands-on experience across most 2D, 3D, and animation packages on the market. As a freelancer, I’ve shaped a versatile, cost-effective pipeline built around choosing the best tool for each specific job.
              </p>
              <p>
                Beyond my primary setup, I stay comfortable moving between different 3D applications whenever a production calls for it—in the end, software is just a set of tools in a toolbox, not religion.
              </p>
              <p>
                I’m always eager to learn new techniques and explore technical breakthroughs across the industry, including active work with <span className="text-zinc-200">virtual reality (VR)</span> and <span className="text-zinc-200">photogrammetry</span>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-zinc-500">3D Packages &amp; Production Software</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-900 border border-zinc-900 rounded-xl overflow-hidden">
              {SOFTWARE_PACKAGES.map((pkg, idx) => (
                <div
                  key={pkg.name}
                  className="bg-[#050505] p-5 flex flex-col justify-between gap-3"
                >
                  <span className="font-mono text-[11px] text-zinc-600 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-semibold text-white">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">{pkg.area}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Core Disciplines */}
      <div className="py-16 border-b border-zinc-900">
        <div className="space-y-2 pb-10">
          <p className="text-xs font-medium text-zinc-500">Specialties</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Core Disciplines
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CORE_EXPERTISE.map((item) => (
            <div key={item.number} className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-white">
                <span className="font-mono text-xs text-red-500 mr-2 tabular-nums">
                  {item.number}.
                </span>
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-[1.7]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="font-display text-xl font-semibold text-white">
            Open for on-site roles, remote studios, and custom commissions.
          </h3>
          <p className="text-sm text-zinc-400">
            Based in {settings.location} · Open to relocation for the right project.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate('contact');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Contact Me</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
