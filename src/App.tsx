import React, {useEffect, useState} from 'react';
import {APP_CONFIG} from './config';
import {PAGE_METADATA} from './data/dewoleData';
import type {
  BagPlaceholderProduct,
  JournalPlaceholderArticle,
  PageRoute,
  RecruitmentPosition,
  ThemeMode,
} from './types';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {ZipperCursor} from './components/ZipperCursor';
import {ChatWidget} from './components/ChatWidget';
import {HomePage} from './pages/HomePage';
import {ShopPage} from './pages/ShopPage';
import {JournalPage} from './pages/JournalPage';
import {OurStoryPage} from './pages/OurStoryPage';
import {ContactPage} from './pages/ContactPage';
import {RecruitmentPage} from './pages/RecruitmentPage';

const THEME_STORAGE_KEY = 'dewoles_theme_preference';

function resolveRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/shop':
      return 'shop';
    case '/journal':
      return 'journal';
    case '/our-story':
      return 'our-story';
    case '/contact':
      return 'contact';
    case '/apply':
      return 'apply';
    default:
      return 'home';
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromPath(window.location.pathname),
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      // Respect OS preference on first visit; default to dark navy editorial otherwise
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
      }
    } catch {
      // fall through
    }
    return 'dark';
  });

  const [zipperEnabled, setZipperEnabled] = useState(true);
  const [selectedBag, setSelectedBag] = useState<BagPlaceholderProduct | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<JournalPlaceholderArticle | null>(null);
  const [applyPosition, setApplyPosition] = useState<RecruitmentPosition | undefined>(
    undefined,
  );

  // Sync theme class & preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Keep browser history in sync
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveRouteFromPath(window.location.pathname));
      setSelectedArticle(null);
      setSelectedBag(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update page title, meta description & canonical URL dynamically per route
  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${APP_CONFIG.CANONICAL_BASE_URL}${meta.path}`);
    }
  }, [currentPage]);

  const navigate = (page: PageRoute) => {
    const targetPath = PAGE_METADATA[page].path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);
    if (page !== 'journal') setSelectedArticle(null);
    if (page !== 'shop') setSelectedBag(null);
    if (page !== 'apply') setApplyPosition(undefined);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleApplyForPosition = (position?: RecruitmentPosition) => {
    setApplyPosition(position);
    if (window.location.pathname !== '/apply') {
      window.history.pushState({}, '', '/apply');
    }
    setCurrentPage('apply');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleSelectBagFromHome = (bag: BagPlaceholderProduct) => {
    setSelectedBag(bag);
    if (window.location.pathname !== '/shop') {
      window.history.pushState({}, '', '/shop');
    }
    setCurrentPage('shop');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleSelectArticleFromHome = (article: JournalPlaceholderArticle) => {
    setSelectedArticle(article);
    if (window.location.pathname !== '/journal') {
      window.history.pushState({}, '', '/journal');
    }
    setCurrentPage('journal');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[130] focus:px-4 focus:py-2 focus:bg-[#E56B6F] focus:text-[#171315] focus:font-semibold focus:text-xs focus:uppercase"
      >
        Skip to main content
      </a>

      <ZipperCursor enabled={zipperEnabled} />

      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onApplyForPosition={handleApplyForPosition}
            onSelectBag={handleSelectBagFromHome}
            onSelectArticle={handleSelectArticleFromHome}
          />
        )}
        {currentPage === 'shop' && (
          <ShopPage
            selectedBag={selectedBag}
            onSelectBag={setSelectedBag}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'journal' && (
          <JournalPage
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {currentPage === 'our-story' && <OurStoryPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
        {currentPage === 'apply' && (
          <RecruitmentPage
            key={applyPosition ?? 'default'}
            initialPosition={applyPosition}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        zipperEnabled={zipperEnabled}
        onToggleZipper={() => setZipperEnabled((v) => !v)}
      />

      <ChatWidget />
    </div>
  );
}

export default App;
