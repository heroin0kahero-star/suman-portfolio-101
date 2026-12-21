import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EditionId, PROCESS_STAGES } from '../../data/editionContent';
import { EngravedPillarBanner } from '../EngravedPillarBanner';

interface PrintingPressSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
}

export const PrintingPressSpread: React.FC<PrintingPressSpreadProps> = ({
  onNavigateEdition,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPct = ((activeIndex + 1) / PROCESS_STAGES.length) * 100;

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner
        kicker="Chapter V · The Printing Press"
        title="HOW WE WORK TOGETHER."
      />

      <p className="mt-5 text-center text-sm sm:text-base leading-relaxed text-[#3F3124] max-w-2xl mx-auto pb-5 border-b border-[#1E1610]/25">
        A clear path from the first conversation to what happens after launch. Five stages, one
        person accountable for the whole build.
      </p>

      {/* Interactive Ink-to-Press Progress Track */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-[0.6875rem] font-folio uppercase tracking-[0.14em] text-[#594838] mb-2">
          <span>
            Press Stage {PROCESS_STAGES[activeIndex].num} · {PROCESS_STAGES[activeIndex].pressStep}
          </span>
          <span>{Math.round(progressPct)}% Complete</span>
        </div>
        <div className="h-1.5 w-full bg-[#1E1610]/12 overflow-hidden">
          <div
            className="h-full bg-[#8C2318] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Five Editorial Press Stages — Full-Width Alternating Layout */}
      <div className="mt-8 flex flex-col gap-6">
        {PROCESS_STAGES.map((stage, idx) => {
          const isCurrent = idx === activeIndex;
          const isReached = idx <= activeIndex;
          const isEven = idx % 2 === 1;

          return (
            <button
              key={stage.num}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`w-full text-left p-5 sm:p-8 lg:p-9 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2318] ${
                isCurrent
                  ? 'border-[#8C2318] bg-[#F7EEDB]/85 shadow-[0_8px_22px_rgba(30,22,16,0.12)]'
                  : isReached
                  ? 'border-[#1E1610]/35 bg-[#EAD8B1]/35'
                  : 'border-[#1E1610]/20 bg-transparent hover:border-[#1E1610]/45'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
                {/* Stage Identity & Enlarged Title */}
                <div
                  className={`lg:col-span-5 min-w-0 ${
                    isEven ? 'lg:order-2 lg:text-right' : 'lg:order-1 lg:text-left'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-3 pb-3 border-b border-[#1E1610]/20 ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <span
                      className={`font-folio text-base font-bold tabular-nums ${
                        isCurrent ? 'text-[#8C2318]' : 'text-[#594838]'
                      }`}
                    >
                      {stage.num}
                    </span>
                    <span className="font-folio text-xs uppercase tracking-[0.14em] text-[#594838]">
                      {stage.pressStep}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-[#1E1610] text-balance">
                    {stage.title}
                  </h3>
                </div>

                {/* Stage Description & Metadata */}
                <div
                  className={`lg:col-span-7 min-w-0 flex flex-col justify-between ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-base sm:text-[1.0625rem] leading-relaxed text-[#3F3124] max-w-prose">
                    {stage.description}
                  </p>

                  <p className="mt-5 pt-3 border-t border-[#1E1610]/15 text-xs font-folio text-[#594838]">
                    {stage.keywords.join(' · ')}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-5 border-t border-[#1E1610]/25 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-folio text-[#594838]">
          Clear milestones · Visual review before coding begins
        </p>
        <button
          type="button"
          onClick={() => onNavigateEdition(6)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C2318] hover:underline underline-offset-4"
        >
          <span>View Edition 06: The Rate Card</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
