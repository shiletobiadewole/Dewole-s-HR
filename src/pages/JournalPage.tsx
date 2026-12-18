import React, {useState} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {EDITABLE_JOURNAL_ARTICLES} from '../data/dewoleData';
import type {JournalPlaceholderArticle} from '../types';

interface JournalPageProps {
  selectedArticle: JournalPlaceholderArticle | null;
  onSelectArticle: (article: JournalPlaceholderArticle | null) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  selectedArticle,
  onSelectArticle,
}) => {
  const [activeTheme, setActiveTheme] = useState<string>('All');

  if (selectedArticle) {
    return (
      <article className="w-full pt-16 bg-[#F3E4C9] text-[#171315] min-h-screen">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold uppercase tracking-[0.14em] text-[#171315] hover:text-[#8B5E3C] mb-10"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back To Journal</span>
          </button>

          <header className="space-y-5 border-b border-[rgba(23,19,21,0.18)] pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
              {selectedArticle.label} · {selectedArticle.publishDatePlaceholder}
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] text-[#171315]">
              {selectedArticle.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#2F292B]">
              {selectedArticle.summary}
            </p>
            <p className="p-4 bg-[#D3D4C0] border border-[rgba(23,19,21,0.16)] text-xs text-[#171315]">
              {selectedArticle.editorialDraftNote}
            </p>
          </header>

          <figure className="my-10">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#171315]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#4E4548]">
              {selectedArticle.theme} — Dewole&apos;s Journal.
            </figcaption>
          </figure>

          <div className="max-w-prose mx-auto space-y-6 text-base sm:text-lg leading-[1.8] text-[#171315]">
            {selectedArticle.draftParagraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'editorial-drop-cap' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    );
  }

  const themeOptions = ['All', ...EDITABLE_JOURNAL_ARTICLES.map((a) => a.theme)];
  const visible =
    activeTheme === 'All'
      ? EDITABLE_JOURNAL_ARTICLES
      : EDITABLE_JOURNAL_ARTICLES.filter((a) => a.theme === activeTheme);
  const lead = visible[0];
  const rest = visible.slice(1);

  return (
    <div className="w-full pt-16">
      <section className="bg-[#171315] text-[#F3E4C9] py-16 lg:py-22 border-b border-[rgba(243,228,201,0.18)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
              Dewole&apos;s Journal · Issue 04
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[0.98]">
              Journal &amp; Essays
            </h1>
            <p className="text-base text-[#E7D6B9] leading-relaxed">
              Perspectives on African and international talent, thoughtful business culture, and the people shaping modern brands.
            </p>
          </div>

          <div role="group" aria-label="Filter journal themes" className="flex flex-wrap gap-2">
            {themeOptions.map((item) => {
              const active = activeTheme === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveTheme(item)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#E56B6F] text-[#171315] border-[#E56B6F] font-semibold'
                      : 'bg-transparent text-[#F3E4C9] border-[rgba(243,228,201,0.3)] hover:border-[#F3E4C9]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F3E4C9] text-[#171315] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
          {lead && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[rgba(23,19,21,0.16)] items-stretch">
              <div className="lg:col-span-6 relative aspect-[3/4] lg:aspect-auto lg:min-h-[500px] overflow-hidden bg-[#171315]">
                <img
                  src={lead.image}
                  alt={lead.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => onSelectArticle(lead)}
                  aria-label={`Read essay: ${lead.title}`}
                  className="absolute bottom-6 right-6 w-16 h-16 rounded-full bg-[#E56B6F] text-[#171315] text-xs font-bold uppercase tracking-[0.1em] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  Read
                </button>
              </div>
              <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    {lead.label} · {lead.publishDatePlaceholder}
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] text-[#171315]">
                    {lead.title}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-[#2F292B]">
                    {lead.summary}
                  </p>
                  <p className="text-xs text-[#4E4548] pt-4 border-t border-[rgba(23,19,21,0.14)]">
                    Theme focus: {lead.theme}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArticle(lead)}
                  className="self-start inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#E56B6F] hover:text-[#171315] transition-colors"
                >
                  <span>{lead.readActionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {rest.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between border-b border-[rgba(23,19,21,0.16)] pb-6"
                >
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className={`block w-full overflow-hidden bg-[#171315] ${
                        article.aspect === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                      aria-label={`Read essay: ${article.title}`}
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#4E4548]">
                      {article.publishDatePlaceholder}
                    </p>
                    <h3 className="font-display font-bold text-xl leading-snug text-[#171315]">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-left hover:text-[#171315] transition-colors"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#2F292B] leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#171315] hover:text-[#8B5E3C]"
                  >
                    <span>{article.readActionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
