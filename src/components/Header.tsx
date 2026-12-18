import React, {useEffect, useRef, useState} from 'react';
import {Menu, ShoppingBag, X} from 'lucide-react';
import type {PageRoute, ThemeMode} from '../types';
import {EyeThemeSwitch} from './EyeThemeSwitch';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS: {route: PageRoute; label: string; href: string}[] = [
  {route: 'home', label: 'Home', href: '/'},
  {route: 'shop', label: 'Shop', href: '/shop'},
  {route: 'journal', label: 'Journal', href: '/journal'},
  {route: 'our-story', label: 'Our Story', href: '/our-story'},
  {route: 'contact', label: 'Contact', href: '/contact'},
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (mobileMenuOpen) {
        setHidden(false);
        return;
      }
      if (currentY < 72) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 12) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-display font-bold text-2xl tracking-[-0.02em] text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
            aria-label="Dewole's Home"
          >
            Dewole&apos;s
          </a>

          {/* Zone 2: Five clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active = currentPage === item.route;
              return (
                <a
                  key={item.route}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FC3636]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Eye Theme Switch, Bag icon CTA, and HR Opportunities CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <EyeThemeSwitch theme={theme} onToggle={onToggleTheme} />

            <a
              href="/shop"
              onClick={(e) => handleLinkClick(e, 'shop')}
              aria-label="Visit Dewole's Bag Shop"
              title="Dewole's Bag — Shop"
              className={`inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 border transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'shop'
                  ? 'border-[#E56B6F] bg-[#8B5E3C] text-[#F3E4C9]'
                  : 'border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">Dewole&apos;s Bag</span>
            </a>

            <a
              href="/apply"
              onClick={(e) => handleLinkClick(e, 'apply')}
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 bg-[#E56B6F] text-[#171315] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#ec8185] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Opportunities
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[var(--border-hairline)] text-[var(--text-primary)]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-16 z-40 bg-[var(--bg-canvas)] text-[var(--text-primary)] px-6 py-8 flex flex-col justify-between lg:hidden overflow-y-auto"
        >
          <div className="space-y-8">
            <nav className="flex flex-col divide-y divide-[var(--border-hairline)]" aria-label="Mobile Primary Links">
              {NAV_LINKS.map((item) => {
                const active = currentPage === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={active ? 'page' : undefined}
                    className={`py-4 font-display text-3xl flex items-center justify-between ${
                      active ? 'text-[#E56B6F]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.route === 'shop' && (
                      <span className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
                        Dewole&apos;s Bag
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <a
              href="/apply"
              onClick={(e) => handleLinkClick(e, 'apply')}
              className="w-full min-h-[48px] px-6 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] flex items-center justify-center"
            >
              Explore Opportunities — Apply Now
            </a>
          </div>

          <p className="pt-8 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
            Dewole&apos;s Bag (E-Commerce) &amp; Dewole&apos;s HR (Talent Matching)
          </p>
        </div>
      )}
    </>
  );
};
