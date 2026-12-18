import React from 'react';
import {ArrowRight} from 'lucide-react';
import {BRAND_IMAGES} from '../data/dewoleData';
import type {PageRoute} from '../types';

interface OurStoryPageProps {
  onNavigate: (page: PageRoute) => void;
}

const TIMELINE_STEPS = [
  {
    phase: '01',
    heading: "Dewole's Bag",
    text: 'We started online with carefully selected, beautiful bags—focusing on presentation, customer care, and building trust one order at a time.',
  },
  {
    phase: '02',
    heading: 'Operational Understanding',
    text: 'Running an online business taught us the daily work behind a brand: sourcing, logistics, communication, and delivering consistently.',
  },
  {
    phase: '03',
    heading: 'Recognising What Moves Business',
    text: 'Beyond any single product, we saw that capable, creative, and reliable people make the decisive difference for growing companies.',
  },
  {
    phase: '04',
    heading: "Dewole's HR",
    text: 'We expanded into intentional talent matching—using smart digital tools to connect businesses with African and international talent beyond geography.',
  },
];

export const OurStoryPage: React.FC<OurStoryPageProps> = ({onNavigate}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full pt-16">
      {/* Opening Cream Monograph */}
      <section className="bg-[#F3E4C9] text-[#171315] py-16 lg:py-24 border-b border-[rgba(23,19,21,0.16)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
                Our Story
              </p>
              <h1
                className="font-display font-bold text-4xl sm:text-6xl leading-[0.98] text-[#171315]"
                style={{textWrap: 'balance'}}
              >
                From an online bag business to a connected HR &amp; e-commerce brand.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-serif-accent italic text-2xl sm:text-3xl leading-snug text-[#171315]">
                &ldquo;Good businesses need good people. Good people deserve opportunities that recognise their value.&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <figure className="lg:col-span-8">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#171315]">
                <img
                  src={BRAND_IMAGES.atelierStory}
                  alt="Workshop bench with leather materials, patterns, and brass hardware"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#4E4548]">
                Practical e-commerce craft laid the foundation for how we approach talent and operations.
              </figcaption>
            </figure>
            <figure className="lg:col-span-4 flex flex-col justify-between">
              <div className="aspect-[3/4] overflow-hidden bg-[#171315]">
                <img
                  src={BRAND_IMAGES.journalWoman}
                  alt="Creative professional standing against a deep matte slate wall"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#4E4548]">
                Talent evaluated on capability, perspective, and ambition.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Human Narrative on Muted Sage */}
      <section className="bg-[#D3D4C0] text-[#171315] py-20 lg:py-26 border-b border-[rgba(23,19,21,0.16)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#171315]">
              Why Geography Shouldn&apos;t Limit Value
            </p>
            <h2 className="font-display font-bold text-3xl text-[#171315]">
              African-founded. Internationally minded.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6 text-base sm:text-lg leading-[1.78] text-[#171315] max-w-prose">
            <p className="editorial-drop-cap">
              Dewole&apos;s began with bags. Through running an online business, we learned what it takes to build a brand, understand customers, manage day-to-day operations, and find the right people to make things happen.
            </p>
            <p>
              As the business evolved, we recognised an opportunity beyond e-commerce. Businesses need more than well-made products. They need people with the right skills, perspective, creativity, and ambition to turn plans into durable work.
            </p>
            <p>
              That experience inspired Dewole&apos;s HR. We use smart digital tools and intentional talent matching to connect businesses with capable individuals—particularly African and international talent—without limiting their opportunities by location.
            </p>
            <p>
              We do not treat African talent as a trend or a footnote. We believe talented people everywhere deserve fair evaluation, clear communication, and meaningful work that recognises the value they bring.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Timeline on Deep Atlantic Navy */}
      <section className="bg-[#171315] text-[#F3E4C9] py-20 lg:py-26">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
          <div className="border-b border-[rgba(243,228,201,0.2)] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
                Timeline
              </p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2">
                How Both Divisions Connect
              </h2>
            </div>
            <p className="text-xs text-[#CBBBA0]">
              A natural evolution — without overstated claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TIMELINE_STEPS.map((step) => (
              <div
                key={step.phase}
                className="border-t border-[rgba(243,228,201,0.34)] pt-6 space-y-3"
              >
                <span className="font-serif-accent italic text-4xl text-[#E56B6F]">
                  {step.phase}
                </span>
                <h3 className="font-display font-bold text-2xl text-[#F3E4C9]">
                  {step.heading}
                </h3>
                <p className="text-sm leading-relaxed text-[#E7D6B9]">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-[rgba(243,228,201,0.2)] flex flex-wrap gap-4">
            <a
              href="/apply"
              onClick={(e) => handleLink(e, 'apply')}
              className="min-h-[46px] px-6 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#ec8185] transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Opportunities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/shop"
              onClick={(e) => handleLink(e, 'shop')}
              className="min-h-[46px] px-6 py-3 border border-[rgba(243,228,201,0.4)] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#F3E4C9] hover:text-[#171315] transition-colors inline-flex items-center gap-2"
            >
              <span>Visit Dewole&apos;s Bag</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
