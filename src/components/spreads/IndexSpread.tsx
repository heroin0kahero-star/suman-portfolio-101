import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CAPABILITIES, EditionId } from '../../data/editionContent';
import { EngravedPillarBanner } from '../EngravedPillarBanner';

interface IndexSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
}

export const IndexSpread: React.FC<IndexSpreadProps> = ({ onNavigateEdition }) => {
  const [activeCap, setActiveCap] = useState<string>('01');

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner
        kicker="Chapter III · Capabilities & Services"
        title="PRODUCTION, EVOLVED."
      />

      <p className="mt-5 text-center text-sm sm:text-base leading-relaxed text-[#3F3124] max-w-2xl mx-auto pb-6 border-b border-[#1E1610]/25">
        One partner for the website, the Google listing, the ads, and the social presence behind
        it.
      </p>

      {/* Classified Broadsheet Grid (No generic rounded cards) */}
      <div className="mt-2 divide-y divide-[#1E1610]/25">
        {CAPABILITIES.map((cap) => {
          const isFocused = activeCap === cap.num;
          return (
            <div
              key={cap.num}
              onMouseEnter={() => setActiveCap(cap.num)}
              onClick={() => setActiveCap(cap.num)}
              className={`group py-5 sm:py-6 sm:px-3 sm:-mx-3 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline transition-colors cursor-pointer ${
                isFocused ? 'bg-[#D4BC8C]/25' : 'hover:bg-[#D4BC8C]/15'
              }`}
            >
              <div className="lg:col-span-2 min-w-0 flex items-baseline gap-3">
                <span
                  className={`font-folio text-lg font-semibold transition-colors ${
                    isFocused ? 'text-[#8C2318]' : 'text-[#594838]'
                  }`}
                >
                  {cap.num}
                </span>
                <span className="text-[0.6875rem] font-folio uppercase tracking-wider text-[#594838]">
                  {cap.department}
                </span>
              </div>

              <div className="lg:col-span-4 min-w-0">
                <h3 className="font-editorial font-bold text-xl sm:text-2xl text-[#1E1610] group-hover:text-[#8C2318] transition-colors">
                  {cap.title}
                </h3>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <p className="text-sm sm:text-[0.9375rem] leading-relaxed text-[#3F3124]">
                  {cap.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 pt-5 border-t-2 border-[#1E1610] flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-folio uppercase tracking-wider text-[#594838]">
          End-to-end execution · Built for clinics, academies &amp; local businesses
        </p>
        <button
          type="button"
          onClick={() => onNavigateEdition(4)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C2318] hover:underline underline-offset-4"
        >
          <span>See Live Proof in Edition 04</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
