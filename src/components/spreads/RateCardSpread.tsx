import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildPackageWhatsAppUrl, EditionId, PRICING_TIERS } from '../../data/editionContent';
import { EngravedPillarBanner } from '../EngravedPillarBanner';

interface RateCardSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
}

export const RateCardSpread: React.FC<RateCardSpreadProps> = ({ onNavigateEdition }) => {
  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner
        kicker="Chapter VI · Transparent INR Tariffs"
        title="THE RATE CARD."
      />

      <p className="mt-5 text-center text-sm text-[#3F3124] max-w-xl mx-auto leading-relaxed pb-5 border-b border-[#1E1610]/25">
        Every project begins with a clear price and scope before any work starts. Select a package
        below to open a prefilled WhatsApp note.
      </p>

      {/* Newspaper Classified Horizontal Tariff Boxes */}
      <div className="mt-8 flex flex-col gap-6">
        {PRICING_TIERS.map((tier, idx) => {
          const cardBgClass =
            idx === 1
              ? 'bg-[#3b9009]'
              : idx === 2
              ? 'bg-[#e6c427]'
              : idx === 3
              ? 'bg-[#cd8c1e]'
              : tier.featured
              ? 'bg-[#F7EEDB]/85'
              : 'bg-[#EAD8B1]/30';
          const isEven = idx % 2 === 1;
          const tinted = idx >= 1 && idx <= 3;                       // the three coloured tiers
          const inkMute = tinted ? 'text-[#0E0805]' : 'text-[#594838]';
          const inkBody = tinted ? 'text-[#0E0805]' : 'text-[#3F3124]';

          return (
            <section
              key={tier.id}
              className={`w-full p-5 sm:p-8 lg:p-9 transition-colors ${
                tier.featured
                  ? `border-2 border-[#8C2318] ${cardBgClass} shadow-[0_8px_22px_rgba(30,22,16,0.14)]`
                  : `border border-[#1E1610]/35 ${cardBgClass}`
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Tier Identity, Edition Note & Price */}
                <div
                  className={`lg:col-span-5 min-w-0 ${
                    isEven ? 'lg:order-2 lg:text-right' : 'lg:order-1 lg:text-left'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-3 pb-3 border-b border-[#1E1610]/25 text-xs font-folio uppercase tracking-[0.16em] ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <span className={tier.featured && !tinted ? 'text-[#8C2318] font-semibold' : `${inkMute} ${tinted ? 'font-semibold' : ''}`}>
                      {tier.editionNote}
                    </span>
                    <span className={inkMute}>INR</span>
                  </div>

                  <h3 className="mt-4 font-editorial font-bold text-2xl sm:text-3xl leading-tight tracking-tight text-[#1E1610] text-balance">
                    {tier.name}
                  </h3>

                  <p
                    className={`mt-2 font-folio text-xl sm:text-2xl font-semibold tabular-nums ${
                      tinted ? 'text-[#0E0805]' : tier.featured ? 'text-[#8C2318]' : 'text-[#1E1610]'
                    }`}
                  >
                    {tier.price}
                  </p>
                </div>

                {/* Tier Features & WhatsApp Action */}
                <div
                  className={`lg:col-span-7 min-w-0 flex flex-col justify-between ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ul className={`space-y-2 text-sm sm:text-[0.9375rem] ${inkBody}`}>
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 leading-snug">
                        <span aria-hidden="true" className={`${tinted ? 'text-[#0E0805]' : 'text-[#8C2318]'} font-bold`}>
                          —
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#1E1610]/20">
                    <a
                      href={buildPackageWhatsAppUrl(tier.name, tier.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-folio uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        tier.featured
                          ? 'bg-[#8C2318] text-[#F4EAD2] hover:bg-[#701A11]'
                          : 'bg-[#1E1610] text-[#F4EAD2] hover:bg-[#8C2318]'
                      }`}
                    >
                      <span>Get started</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-7 pt-4 border-t border-[#1E1610]/25 flex flex-wrap items-center justify-between gap-4 text-xs font-folio text-[#594838]">
        <span>Need custom ad management or ongoing social media? Ask directly.</span>
        <button
          type="button"
          onClick={() => onNavigateEdition(7)}
          className="text-sm font-body font-semibold text-[#8C2318] hover:underline underline-offset-4"
        >
          Proceed to Edition 07: The Colophon →
        </button>
      </div>
    </div>
  );
};
