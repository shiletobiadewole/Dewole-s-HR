import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  BRAND_IMAGES,
  EDITABLE_BAG_PRODUCTS,
  EDITABLE_JOURNAL_ARTICLES,
  RECRUITMENT_CATEGORIES,
} from '../data/dewoleData';
import type {
  BagPlaceholderProduct,
  JournalPlaceholderArticle,
  PageRoute,
  RecruitmentPosition,
} from '../types';
import {ZipperChapter} from '../components/ZipperChapter';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onApplyForPosition: (position?: RecruitmentPosition) => void;
  onSelectBag: (bag: BagPlaceholderProduct) => void;
  onSelectArticle: (article: JournalPlaceholderArticle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onApplyForPosition,
  onSelectBag,
  onSelectArticle,
}) => {
  const leadArticle = EDITABLE_JOURNAL_ARTICLES[0];
  const secondaryArticles = EDITABLE_JOURNAL_ARTICLES.slice(1, 3);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full">
      {/* 1. HERO — Deep Atlantic Navy Editorial Showcase */}
      <section
        aria-label="Dewole's HR Hero"
        className="relative bg-[#171315] text-[#F3E4C9] pt-16 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 pb-12 lg:pb-16">
          {/* Oversized Dewole's wordmark framing the hero */}
          <div className="flex items-end justify-between gap-6 border-b border-[rgba(243,228,201,0.2)] pb-5 mb-8">
            <p
              aria-hidden="true"
              className="font-display font-extrabold tracking-[-0.04em] leading-[0.86] text-[#F3E4C9] select-none"
              style={{fontSize: 'clamp(3.25rem, 11vw, 8.75rem)'}}
            >
              DEWOLE&apos;S
            </p>
            <span
              aria-hidden="true"
              className="hidden md:inline-block vertical-editorial text-[11px] uppercase tracking-[0.26em] text-[#E56B6F] select-none"
            >
              Dewole&apos;s HR · Dewole&apos;s Bag
            </span>
          </div>

          {/* Full-width photographic stage with balanced headline overlay */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
              <div className="space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
                  Dewole&apos;s HR — International Talent Matching
                </p>
                <h1
                  className="font-display font-bold leading-[1.0] tracking-[-0.025em] text-[#F3E4C9]"
                  style={{fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)', textWrap: 'balance'}}
                >
                  Talent has no borders. Opportunity shouldn&apos;t either.
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-[#E7D6B9] max-w-xl">
                  We connect growing businesses with thoughtful, capable people who bring more than skills to the table. Different perspectives. Real ambition. Work that moves businesses forward.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/apply"
                  onClick={(e) => {
                    e.preventDefault();
                    onApplyForPosition();
                  }}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#ec8185] transition-colors whitespace-nowrap"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 border border-[rgba(243,228,201,0.42)] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#F3E4C9] hover:text-[#171315] transition-colors whitespace-nowrap"
                >
                  <span>Find the Right Talent</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[440px] overflow-hidden bg-[#202020]">
              <img
                src={BRAND_IMAGES.heroEditorial}
                alt="Two confident African-international creative professionals in tailored dark outerwear and warm cream shirts"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171315]/80 via-transparent to-transparent"
              />
              <p className="absolute bottom-5 left-5 right-5 font-serif-accent italic text-xl sm:text-2xl text-[#F3E4C9]">
                &ldquo;Good businesses need good people.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EVOLUTION STORY — Warm Cream Visual Narrative (Not Repetitive Cards) */}
      <ZipperChapter seamColorClass="text-[#171315]" className="bg-[#F3E4C9] text-[#171315]">
        <section
          aria-label="How Dewole's Evolved"
          className="py-20 lg:py-28"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F292B]">
                The Evolution
              </p>
              <h2
                className="font-serif-accent text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#171315]"
                style={{textWrap: 'balance'}}
              >
                Good businesses need good people. Good people deserve opportunities that recognise their value.
              </h2>
            </div>

            {/* Asymmetric Visual Narrative Flow */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Narrative Column: Staggered Chapters */}
              <div className="lg:col-span-6 space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline border-b border-[rgba(23,19,21,0.16)] pb-8">
                  <span className="sm:col-span-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    Chapter 01
                  </span>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-display font-bold text-2xl text-[#171315]">
                      We started with bags.
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#2F292B]">
                      Dewole&apos;s began as an online shop selling carefully selected, beautiful bags—learning brand building from the ground up.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline border-b border-[rgba(23,19,21,0.16)] pb-8 sm:pl-6">
                  <span className="sm:col-span-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    Chapter 02
                  </span>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-display font-bold text-2xl text-[#171315]">
                      We learned how businesses operate.
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#2F292B]">
                      Running an e-commerce brand showed us firsthand what it takes to understand customers, coordinate operations, and keep quality consistent.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline border-b border-[rgba(23,19,21,0.16)] pb-8">
                  <span className="sm:col-span-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    Chapter 03
                  </span>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="font-display font-bold text-2xl text-[#171315]">
                      We recognised the importance of people.
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#2F292B]">
                      Products alone never carry a business forward. The difference always comes down to reliable people with perspective, skill, and ambition.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline sm:pl-6">
                  <span className="sm:col-span-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171315]">
                    Chapter 04
                  </span>
                  <div className="sm:col-span-9 space-y-3">
                    <h3 className="font-display font-bold text-2xl text-[#171315]">
                      We expanded into HR.
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#2F292B]">
                      That insight inspired Dewole&apos;s HR—pairing thoughtful digital workflows with intentional talent matching beyond geography.
                    </p>
                    <a
                      href="/our-story"
                      onClick={(e) => handleLink(e, 'our-story')}
                      className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171315] border-b border-[#171315] hover:text-[#8B5E3C] hover:border-[#8B5E3C] transition-colors pb-1"
                    >
                      <span>Read Our Full Story</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Asymmetrical Editorial Photo Pair */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
                <figure className="col-span-8">
                  <div className="aspect-[4/3] overflow-hidden bg-[#171315]">
                    <img
                      src={BRAND_IMAGES.atelierStory}
                      alt="Artisan inspecting leather hide and pattern papers at a workshop bench"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs text-[#4E4548]">
                    Rooted in hands-on e-commerce and material attention.
                  </figcaption>
                </figure>
                <figure className="col-span-4 pb-8">
                  <div className="aspect-[3/4] overflow-hidden bg-[#171315]">
                    <img
                      src={BRAND_IMAGES.globalWorkspace}
                      alt="Sunlit studio table with open notebook and calm contemporary workspace"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>
      </ZipperChapter>

      {/* 3. DEWOLE'S HR & FOUR RECRUITMENT CATEGORIES — Muted Sage */}
      <ZipperChapter seamColorClass="text-[#171315]" className="bg-[#D3D4C0] text-[#171315]">
        <section
          aria-label="Dewole's HR Recruitment Categories"
          className="py-20 lg:py-26"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[rgba(23,19,21,0.18)] pb-10">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171315]">
                  Dewole&apos;s HR · Intentional Talent Matching
                </p>
                <h2
                  className="font-display font-bold text-4xl sm:text-5xl leading-[1.02] text-[#171315]"
                  style={{textWrap: 'balance'}}
                >
                  Four focused tracks connecting ambition with opportunity.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-[15px] leading-relaxed text-[#2F292B]">
                  We use smart digital tools and intentional talent matching to connect businesses with African and international talent—without limiting good work by geography.
                </p>
                <a
                  href="/apply"
                  onClick={(e) => {
                    e.preventDefault();
                    onApplyForPosition();
                  }}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#E56B6F] hover:text-[#171315] transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {RECRUITMENT_CATEGORIES.map((cat) => (
                <article
                  key={cat.position}
                  className="bg-[#FBF4E7] border border-[rgba(23,19,21,0.18)] p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#171315]">
                      {cat.index}. {cat.focus}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[#171315]">
                      {cat.position}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#2F292B]">
                      {cat.description}
                    </p>
                    <ul className="space-y-1 text-xs text-[#4E4548] pt-2 border-t border-[rgba(23,19,21,0.12)]">
                      {cat.strengths.map((s) => (
                        <li key={s}>— {s}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyForPosition(cat.position)}
                    className="mt-7 min-h-[44px] w-full px-4 py-2.5 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#E56B6F] hover:text-[#171315] transition-colors inline-flex items-center justify-between"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ZipperChapter>

      {/* 4. DARK INK EDITORIAL INTERLUDE — Restrained Coral-Red Typography (Hugo Boss Inspired) */}
      <ZipperChapter seamColorClass="text-[#E56B6F]" className="bg-[#171315] text-[#F3E4C9]">
        <section
          aria-label="Working Across Borders Philosophy"
          className="py-20 lg:py-26"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/3] overflow-hidden bg-[#221D1F]">
                <img
                  src={BRAND_IMAGES.creativeCollab}
                  alt="African and international designer and developer collaborating over sketches and swatches in daylight"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -right-5 bottom-6 vertical-editorial text-[11px] uppercase tracking-[0.22em] text-[#E56B6F]"
              >
                Value Over Geography
              </span>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
                Our Perspective
              </p>
              <h2
                className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] text-[#F3E4C9]"
                style={{textWrap: 'balance'}}
              >
                People should know their worth and be recognised for the value they bring.
              </h2>
              <p className="text-base leading-relaxed text-[#E7D6B9] max-w-xl">
                We believe hiring works best when both sides are respected. Clear expectations, thoughtful matching, and genuine appreciation create stronger working relationships across borders.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="/apply"
                  onClick={(e) => {
                    e.preventDefault();
                    onApplyForPosition();
                  }}
                  className="min-h-[46px] px-6 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#ec8185] transition-colors inline-flex items-center gap-2"
                >
                  <span>Start an Application</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="min-h-[46px] px-6 py-3 border border-[rgba(243,228,201,0.36)] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#F3E4C9] hover:text-[#171315] transition-colors inline-flex items-center"
                >
                  Partner With Dewole&apos;s HR
                </a>
              </div>
            </div>
          </div>
        </section>
      </ZipperChapter>

      {/* 5. DEWOLE'S BAG — Five Distinct Editable Products on Warm Cream */}
      <ZipperChapter seamColorClass="text-[#8B5E3C]" className="bg-[#F3E4C9] text-[#171315]">
        <section
          aria-label="Dewole's Bag Editorial Gallery"
          className="py-20 lg:py-26"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[rgba(23,19,21,0.16)] pb-8">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
                  Dewole&apos;s Bag · E-Commerce Division
                </p>
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#171315]">
                  Where the brand began.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#2F292B]">
                  Five signature silhouettes uniting everyday structure, calm tones, and lasting craftsmanship.
                </p>
              </div>
              <a
                href="/shop"
                onClick={(e) => handleLink(e, 'shop')}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8B5E3C] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>Open Shop Gallery</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {EDITABLE_BAG_PRODUCTS.map((bag) => (
                <article
                  key={bag.id}
                  className="bg-[#FBF4E7] border border-[rgba(23,19,21,0.14)] flex flex-col justify-between group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectBag(bag)}
                    className="block relative aspect-[3/4] w-full overflow-hidden bg-[#D3D4C0] text-left"
                    aria-label={`View details for ${bag.name}`}
                  >
                    <img
                      src={bag.image}
                      alt={bag.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-4 space-y-2 border-t border-[rgba(23,19,21,0.12)]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#8B5E3C] font-semibold">
                      {bag.slotLabel}
                    </p>
                    <h3 className="font-display font-bold text-base text-[#171315]">
                      {bag.name}
                    </h3>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-[#4E4548]">{bag.price}</span>
                      <button
                        type="button"
                        onClick={() => onSelectBag(bag)}
                        className="text-xs font-semibold underline underline-offset-4 text-[#171315] hover:text-[#8B5E3C]"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ZipperChapter>

      {/* 6. JOURNAL PREVIEW — Charcoal Editorial Magazine Mosaic */}
      <ZipperChapter seamColorClass="text-[#FC3636]" className="bg-[#202020] text-[#F3E4C9]">
        <section
          aria-label="Journal Preview"
          className="py-20 lg:py-26"
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[rgba(243,228,201,0.2)]">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
                  The Journal · Editorial Previews
                </p>
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F3E4C9]">
                  Stories &amp; Perspectives
                </h2>
              </div>
              <a
                href="/journal"
                onClick={(e) => handleLink(e, 'journal')}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[rgba(243,228,201,0.4)] text-xs font-semibold uppercase tracking-[0.12em] text-[#F3E4C9] hover:bg-[#F3E4C9] hover:text-[#171315] transition-colors self-start sm:self-auto"
              >
                <span>Open Journal</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <article className="lg:col-span-6 relative min-h-[420px] sm:min-h-[520px] overflow-hidden bg-[#171315] group">
                <img
                  src={leadArticle.image}
                  alt={leadArticle.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171315]/90 via-[#171315]/30 to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <div className="max-w-md space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#E7D6B9]">
                      {leadArticle.label}
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-[#F3E4C9]">
                      {leadArticle.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle)}
                    aria-label={`Preview ${leadArticle.theme}`}
                    className="w-14 h-14 rounded-full bg-[#E56B6F] text-[#171315] text-[11px] font-bold uppercase tracking-[0.1em] shrink-0 hover:scale-105 transition-transform"
                  >
                    Read
                  </button>
                </div>
              </article>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l lg:border-[rgba(243,228,201,0.2)] lg:pl-8">
                {secondaryArticles.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between border-b border-[rgba(243,228,201,0.18)] pb-6"
                  >
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="block w-full aspect-[4/3] overflow-hidden bg-[#171315]"
                        aria-label={`Preview ${article.theme}`}
                      >
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                        />
                      </button>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#CBBBA0]">
                        {article.publishDatePlaceholder}
                      </p>
                      <h3 className="font-display font-bold text-xl text-[#F3E4C9] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectArticle(article)}
                          className="text-left hover:text-[#E56B6F] transition-colors"
                        >
                          {article.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#E7D6B9] leading-relaxed">
                        {article.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E56B6F] hover:text-[#F3E4C9] self-start"
                    >
                      <span>{article.readActionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ZipperChapter>
    </div>
  );
};
