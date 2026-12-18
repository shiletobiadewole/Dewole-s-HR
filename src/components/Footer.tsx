import React, {useState} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2} from 'lucide-react';
import type {PageRoute} from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  zipperEnabled: boolean;
  onToggleZipper: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  zipperEnabled,
  onToggleZipper,
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: email.trim()}),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setMessage(data.error || 'Could not process subscription.');
        return;
      }
      setStatus('success');
      setMessage(data.message);
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Network error. Please retry.');
    }
  };

  return (
    <footer className="bg-[#171315] text-[#F3E4C9] border-t border-[rgba(243,228,201,0.16)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="font-display text-3xl font-bold tracking-[-0.02em] text-[#F3E4C9]"
            >
              Dewole&apos;s
            </a>
            <p className="text-sm text-[#E7D6B9] leading-relaxed max-w-sm">
              Good businesses need good people. Good people deserve opportunities that recognise their value.
            </p>
            <p className="text-xs text-[#CBBBA0]">
              African-founded, internationally minded — connecting Dewole&apos;s Bag and Dewole&apos;s HR.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBBBA0]">
              Navigate
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" onClick={(e) => handleLink(e, 'home')} className="hover:text-[#E56B6F] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/shop" onClick={(e) => handleLink(e, 'shop')} className="hover:text-[#E56B6F] transition-colors">
                  Shop (Dewole&apos;s Bag)
                </a>
              </li>
              <li>
                <a href="/journal" onClick={(e) => handleLink(e, 'journal')} className="hover:text-[#E56B6F] transition-colors">
                  Journal
                </a>
              </li>
              <li>
                <a href="/our-story" onClick={(e) => handleLink(e, 'our-story')} className="hover:text-[#E56B6F] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, 'contact')} className="hover:text-[#E56B6F] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBBBA0]">
              Divisions
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/apply" onClick={(e) => handleLink(e, 'apply')} className="hover:text-[#E56B6F] transition-colors">
                  Dewole&apos;s HR — Apply
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, 'contact')} className="hover:text-[#E56B6F] transition-colors">
                  Find the Right Talent
                </a>
              </li>
              <li>
                <a href="/shop" onClick={(e) => handleLink(e, 'shop')} className="hover:text-[#E56B6F] transition-colors">
                  Dewole&apos;s Bag Gallery
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onToggleZipper}
                  className="text-xs text-[#CBBBA0] hover:text-[#F3E4C9] underline underline-offset-4 py-1 text-left"
                >
                  Zipper Pointer: {zipperEnabled ? 'On' : 'Standard'}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CBBBA0]">
              Newsletter
            </h2>
            <p className="text-sm text-[#E7D6B9] leading-relaxed">
              Receive updates on open roles, journal releases, and Dewole&apos;s Bag announcements.
            </p>
            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="flex items-stretch border-b border-[rgba(243,228,201,0.38)] focus-within:border-[#E56B6F] transition-colors">
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent py-3 pr-3 text-sm text-[#F3E4C9] placeholder:text-[#CBBBA0]/80 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  aria-label="Subscribe to newsletter"
                  className="min-w-[44px] px-3 flex items-center justify-center text-[#F3E4C9] hover:text-[#E56B6F] disabled:opacity-50"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status === 'success' && (
                <p role="status" className="flex items-start gap-2 text-xs text-[#D3D4C0]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{message}</span>
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="flex items-start gap-2 text-xs text-[#FCA5A5]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{message}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(243,228,201,0.12)] bg-[#100D0F]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#CBBBA0]">
          <p>© {new Date().getFullYear()} Dewole&apos;s. All rights reserved.</p>
          <p>Made by Trusevo</p>
        </div>
      </div>
    </footer>
  );
};
