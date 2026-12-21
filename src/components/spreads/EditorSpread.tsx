import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT, EditionId, PORTRAITS } from '../../data/editionContent';
import { EngravedPillarBanner } from '../EngravedPillarBanner';

interface EditorSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
}

export const EditorSpread: React.FC<EditorSpreadProps> = ({ onNavigateEdition }) => {
  const [useAltPortrait, setUseAltPortrait] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner kicker="Chapter II · Bangalore, India" title="THE EDITOR" />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Main Narrative Column (~70%) */}
        <div className="lg:col-span-8 min-w-0">
          <h3 className="font-editorial font-extrabold text-2xl sm:text-4xl leading-[1.12] ink-press text-balance">
            Built directly, priced honestly, and live for real businesses.
          </h3>

          <div className="mt-6 space-y-5 text-[0.9375rem] sm:text-base leading-[1.78] text-[#2A1E12] max-w-prose">
            <p className="editorial-dropcap">
              Hi, I&apos;m Suman. I design and build websites, and I help small businesses get
              found online.
            </p>

            <p>
              I build websites, manage social media, and run Google and Meta ads for businesses that
              have little or no online presence.
            </p>

            <p>
              I&apos;m a new developer, so I&apos;ll be upfront: I&apos;m early in my career, but my
              work is already live. Three client projects are online now, including a clinic, a
              sports foundation, and a football academy.
            </p>
          </div>

          {/* Editorial Pull Quote (No thick border-l-4; hairline top & bottom rules) */}
          <blockquote className="my-8 py-5 border-t border-b border-[#1E1610]/30">
            <p className="font-editorial italic text-xl sm:text-2xl leading-snug text-[#1E1610]">
              &ldquo;One accountable partner for the site, the local search visibility, the ads, and
              the enquiry flow—without agency handoffs or inflated retainers.&rdquo;
            </p>
            <footer className="mt-2 text-xs font-folio uppercase tracking-[0.14em] text-[#594838]">
              — Suman · Independent Developer, Bangalore
            </footer>
          </blockquote>

          {/* Audience Focus List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="font-folio text-xs uppercase tracking-[0.14em] text-[#594838]">
                Who I Work With
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3F3124]">
                Clinics and aesthetic businesses · Sports academies · Sports foundations · Local
                service businesses across Bangalore and elsewhere.
              </p>
            </div>
            <div>
              <h3 className="font-folio text-xs uppercase tracking-[0.14em] text-[#594838]">
                Next Section
              </h3>
              <button
                type="button"
                onClick={() => onNavigateEdition(3)}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#8C2318] hover:underline underline-offset-4"
              >
                <span>Open Edition 03: The Index</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Margin Column (~30%): Authentic Portraits & Archival Figure Caption */}
        <aside className="lg:col-span-4 min-w-0 border-t lg:border-t-0 lg:border-l border-[#1E1610]/20 pt-6 lg:pt-0 lg:pl-7">
          <div className="border border-[#1E1610]/30 p-2 bg-[#EAD8B1]/45 w-full max-w-[280px] mx-auto lg:mx-0 lg:max-w-[calc(252*var(--u))]">
            <div className="relative aspect-[4/4.3] overflow-hidden bg-[#E5D3A8]">
              {!imgError ? (
                <img
                  src={useAltPortrait ? PORTRAITS.stylized3d : PORTRAITS.main}
                  alt={
                    useAltPortrait
                      ? 'Stylized 3D editorial avatar of Suman'
                      : 'Studio photograph of Suman, web developer in Bangalore'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full object-cover object-top transition-all duration-300 ${
                    useAltPortrait ? 'contrast-[1.04]' : 'print-photo-blend'
                  }`}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-4 text-center">
                  <span className="font-editorial font-bold text-lg">Suman · Bangalore</span>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[0.6875rem] font-folio text-[#594838]">
              <span>{useAltPortrait ? 'Fig. 2B — Studio 3D Plate' : 'Fig. 2A — Editor Portrait'}</span>
              <button
                type="button"
                onClick={() => setUseAltPortrait((prev) => !prev)}
                className="shrink-0 py-2 -my-2 pl-2 text-[#8C2318] underline underline-offset-2 hover:text-[#1E1610] transition-colors"
              >
                {useAltPortrait ? 'Show photo' : 'Alternate plate'}
              </button>
            </div>
          </div>

          <dl className="mt-5 divide-y divide-[#1E1610]/20 text-xs">
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="font-folio uppercase tracking-wider text-[#594838]">Desk</dt>
              <dd className="text-right font-medium text-[#1E1610]">Thalaghattapura, BLR</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="font-folio uppercase tracking-wider text-[#594838]">Live Builds</dt>
              <dd className="text-right font-folio font-medium text-[#1E1610]">03 Client Sites</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="font-folio uppercase tracking-wider text-[#594838]">Coverage</dt>
              <dd className="text-right font-medium text-[#1E1610]">Bangalore &amp; Remote</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};
