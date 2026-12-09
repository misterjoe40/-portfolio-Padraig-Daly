import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { BlogView } from './components/BlogView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LightboxModal } from './components/LightboxModal';
import { ProjectsView } from './components/ProjectsView';
import { DEFAULT_PORTFOLIO_DATA } from './data/portfolioData';
import { GalleryItem, PageRoute } from './types/portfolio';

const VALID_ROUTES: PageRoute[] = ['home', 'gallery', 'projects', 'blog', 'about', 'contact'];

interface ParsedLocation {
  page: PageRoute;
  projectId: string | null;
}

function parseLocation(): ParsedLocation {
  // Support clean pathname URLs (/projects/silicon-synapse-vr, /gallery, etc.)
  const pathSegments = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);

  if (pathSegments.length > 0) {
    const first = pathSegments[0].toLowerCase() as PageRoute;
    if (VALID_ROUTES.includes(first)) {
      if (first === 'projects' && pathSegments[1]) {
        return { page: 'projects', projectId: decodeURIComponent(pathSegments[1]) };
      }
      return { page: first, projectId: null };
    }
  }

  // Fallback for legacy #hash URLs (#projects/id, #gallery)
  const hashSegments = window.location.hash
    .replace(/^#\/?/, '')
    .split('/')
    .filter(Boolean);

  if (hashSegments.length > 0) {
    const first = hashSegments[0].toLowerCase() as PageRoute;
    if (VALID_ROUTES.includes(first)) {
      if (first === 'projects' && hashSegments[1]) {
        return { page: 'projects', projectId: decodeURIComponent(hashSegments[1]) };
      }
      return { page: first, projectId: null };
    }
  }

  return { page: 'home', projectId: null };
}

function buildUrlPath(page: PageRoute, projectId?: string | null): string {
  if (page === 'home') return '/';
  if (page === 'projects' && projectId) {
    return `/projects/${encodeURIComponent(projectId)}`;
  }
  return `/${page}`;
}

export default function App() {
  const data = DEFAULT_PORTFOLIO_DATA;

  const initialLoc = parseLocation();
  const [activePage, setActivePage] = useState<PageRoute>(initialLoc.page);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(initialLoc.projectId);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromBrowser = () => {
      const next = parseLocation();
      setActivePage(next.page);
      setActiveProjectId(next.projectId);
    };
    window.addEventListener('popstate', syncFromBrowser);
    window.addEventListener('hashchange', syncFromBrowser);
    return () => {
      window.removeEventListener('popstate', syncFromBrowser);
      window.removeEventListener('hashchange', syncFromBrowser);
    };
  }, []);

  useEffect(() => {
    const activeProject =
      activePage === 'projects' && activeProjectId
        ? data.projects.find((p) => p.id === activeProjectId)
        : null;

    if (activeProject) {
      document.title = `${activeProject.title} — ${data.settings.artistName}`;
      return;
    }

    const pageTitles: Record<PageRoute, string> = {
      home: `${data.settings.artistName} — ${data.settings.roleTitle}`,
      gallery: `Gallery — ${data.settings.artistName}`,
      projects: `Projects & Workflows — ${data.settings.artistName}`,
      blog: `Blog — ${data.settings.artistName}`,
      about: `About & Info — ${data.settings.artistName}`,
      contact: `Contact — ${data.settings.artistName}`,
    };
    document.title = pageTitles[activePage];
  }, [activePage, activeProjectId, data.projects, data.settings.artistName, data.settings.roleTitle]);

  const navigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    setActiveProjectId(null);
    const nextPath = buildUrlPath(page);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
  }, []);

  const openProject = useCallback((projectId: string | null) => {
    setActivePage('projects');
    setActiveProjectId(projectId);
    const nextPath = buildUrlPath('projects', projectId);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectedGalleryItem: GalleryItem | null =
    data.gallery.find((item) => item.id === selectedItemId) ?? null;

  const featuredGalleryItems = data.gallery.filter((item) => item.featured);
  const homeFeatured = featuredGalleryItems.length >= 4 ? featuredGalleryItems : data.gallery;

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-zinc-100">
      <Header
        activePage={activePage}
        artistName={data.settings.artistName}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            settings={data.settings}
            featuredItems={homeFeatured}
            featuredProjects={data.projects}
            onNavigate={navigate}
            onOpenProject={(projectId) => openProject(projectId)}
            onSelectGalleryItem={(item) => setSelectedItemId(item.id)}
          />
        )}

        {activePage === 'gallery' && (
          <GalleryView
            items={data.gallery}
            onSelectItem={(item) => setSelectedItemId(item.id)}
          />
        )}

        {activePage === 'projects' && (
          <ProjectsView
            projects={data.projects}
            activeProjectId={activeProjectId}
            onSelectProject={openProject}
            onNavigate={navigate}
          />
        )}

        {activePage === 'blog' && <BlogView blogspotUrl={data.settings.blogspotUrl} />}

        {activePage === 'about' && (
          <AboutView settings={data.settings} onNavigate={navigate} />
        )}

        {activePage === 'contact' && <ContactView settings={data.settings} />}
      </main>

      <Footer settings={data.settings} onNavigate={navigate} />

      <LightboxModal
        item={selectedGalleryItem}
        items={data.gallery}
        onClose={() => setSelectedItemId(null)}
        onSelect={(item) => setSelectedItemId(item.id)}
      />
    </div>
  );
}
