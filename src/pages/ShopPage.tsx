import React from 'react';
import {ArrowRight, X} from 'lucide-react';
import {EDITABLE_BAG_PRODUCTS} from '../data/dewoleData';
import type {BagPlaceholderProduct, PageRoute} from '../types';

interface ShopPageProps {
  selectedBag: BagPlaceholderProduct | null;
  onSelectBag: (bag: BagPlaceholderProduct | null) => void;
  onNavigate: (page: PageRoute) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  selectedBag,
  onSelectBag,
  onNavigate,
}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="w-full pt-16">
      {/* Warm Cream Editorial Shop Header */}
      <section className="bg-[#F3E4C9] text-[#171315] py-16 lg:py-22 border-b border-[rgba(23,19,21,0.16)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Dewole&apos;s Bag · E-Commerce Gallery
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[0.98] text-[#171315]">
              Carefully selected bags.
            </h1>
            <p className="text-base leading-relaxed text-[#2F292B]">
              Five carefully selected silhouettes balancing everyday structure and understated craft. Reach out to our team for sizing, availability, and private orders.
            </p>
          </div>

          <a
            href="/apply"
            onClick={(e) => handleLink(e, 'apply')}
            className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 bg-[#202020] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#171315] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <span>Visit Dewole&apos;s HR Opportunities</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Five-Bag EADEM-inspired Editorial Product Grid on Muted Sage */}
      <section className="bg-[#D3D4C0] text-[#171315] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EDITABLE_BAG_PRODUCTS.map((bag) => (
              <article
                key={bag.id}
                className="bg-[#FBF4E7] border border-[rgba(23,19,21,0.16)] flex flex-col justify-between group"
              >
                <div>
                  <div className="px-6 pt-5 pb-3 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#4E4548]">
                    <span>{bag.slotLabel}</span>
                    <span>Curated Collection</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectBag(bag)}
                    className="block w-full aspect-[3/4] overflow-hidden bg-[#F3E4C9]"
                    aria-label={`View ${bag.name}`}
                  >
                    <img
                      src={bag.image}
                      alt={bag.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                <div className="p-6 space-y-4 border-t border-[rgba(23,19,21,0.12)]">
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-2xl text-[#171315]">
                      {bag.name}
                    </h2>
                    <p className="text-sm font-medium text-[#8B5E3C]">{bag.price}</p>
                    <p className="text-xs text-[#4E4548]">{bag.materialNote}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBag(bag)}
                    className="w-full min-h-[44px] px-5 py-2.5 border border-[#171315] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#171315] hover:text-[#F3E4C9] transition-colors inline-flex items-center justify-between"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}

            {/* 6th Editorial Cross-Link Tile to Dewole's HR */}
            <aside className="bg-[#202020] text-[#F3E4C9] p-8 sm:p-10 flex flex-col justify-between border border-[#202020]">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E56B6F]">
                  Connected Division
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight">
                  Looking for Dewole&apos;s HR?
                </h2>
                <p className="text-sm leading-relaxed text-[#E7D6B9]">
                  Running Dewole&apos;s Bag taught us how much great people matter. Explore our international recruitment practice and four active role categories.
                </p>
              </div>
              <div className="pt-8 space-y-3">
                <a
                  href="/apply"
                  onClick={(e) => handleLink(e, 'apply')}
                  className="w-full min-h-[46px] px-5 py-3 bg-[#E56B6F] text-[#171315] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#ec8185] transition-colors inline-flex items-center justify-between"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/our-story"
                  onClick={(e) => handleLink(e, 'our-story')}
                  className="block text-xs underline underline-offset-4 text-[#F3E4C9] hover:text-[#E56B6F] pt-1"
                >
                  Read how bags led to HR
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Product Specification Preview Modal (No fake checkout or inventory) */}
      {selectedBag && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bag-modal-title"
          className="fixed inset-0 z-[90] bg-[#171315]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="relative bg-[#FBF4E7] text-[#171315] w-full max-w-4xl border border-[rgba(23,19,21,0.28)] grid grid-cols-1 md:grid-cols-12 overflow-hidden my-auto">
            <button
              type="button"
              onClick={() => onSelectBag(null)}
              aria-label="Close product preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#171315] text-[#F3E4C9] flex items-center justify-center hover:bg-[#8B5E3C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-6 aspect-[3/4] md:aspect-auto bg-[#F3E4C9]">
              <img
                src={selectedBag.image}
                alt={selectedBag.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                  {selectedBag.slotLabel} · Dewole&apos;s Bag
                </p>
                <h2 id="bag-modal-title" className="font-display font-bold text-3xl text-[#171315]">
                  {selectedBag.name}
                </h2>
                <p className="text-lg font-medium text-[#171315]">{selectedBag.price}</p>
                <p className="text-sm leading-relaxed text-[#2F292B]">
                  {selectedBag.description}
                </p>
                <p className="text-xs text-[#4E4548] pt-3 border-t border-[rgba(23,19,21,0.14)]">
                  Materials &amp; sizing: {selectedBag.materialNote}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[rgba(23,19,21,0.14)]">
                <p className="text-xs text-[#4E4548]">
                  Available by direct enquiry through our Lagos and London desks.
                </p>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectBag(null);
                    onNavigate('contact');
                  }}
                  className="w-full min-h-[46px] px-5 py-3 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#202020] transition-colors flex items-center justify-center"
                >
                  Enquire About This Bag
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
