import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { EditionId, PORTRAITS, PROJECTS } from '../../data/editionContent';
import { FiligreeFrame } from '../FiligreeFrame';

interface FrontPageSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
  introReady: boolean;
}

export const FrontPageSpread: React.FC<FrontPageSpreadProps> = ({
  onNavigateEdition,
  introReady,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const wantedRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (!introReady || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.35 });
      tl.fromTo(
        heroTextRef.current,
        { y: 14, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }
      ).fromTo(
        wantedRef.current,
        { y: 16, scale: 0.98, opacity: 0.25 },
        { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.45'
      );
    }, rootRef);

    return () => ctx.revert();
  }, [introReady]);

  return (
    <div ref={rootRef} className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      {/* Masthead */}
      <header className="text-center border-b-2 border-[#1E1610] pb-4 pt-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[0.6875rem] font-folio tracking-[0.14em] uppercase text-[#594838] pb-2 border-b border-[#1E1610]/25 px-6 sm:px-10">
          <span>Scroll I · Vol. I</span>
          <span>Bangalore, India</span>
          <span>Published 2026</span>
        </div>

        <h1 className="mt-4 font-editorial font-black tracking-[-0.02em] text-4xl sm:text-5xl md:text-6xl leading-[0.98] ink-press text-balance">
          THE SUMAN EDITION
        </h1>

        <p className="mt-2.5 text-xs sm:text-sm font-body tracking-wide text-[#594838]">
          Independent Web Development · Google &amp; Meta Ads · Local Business Social Media
        </p>
      </header>

      {/* Main Broadsheet Split: Editorial Dispatch + Archival WANTED Artwork */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Dispatch Column */}
        <div ref={heroTextRef} className="lg:col-span-7 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-xs font-folio uppercase tracking-[0.18em] text-[#8C2318] font-medium">
              Front Page Dispatch · Digital Partner
            </p>

            <h2 className="mt-3 font-editorial font-extrabold text-3xl sm:text-4xl leading-[1.08] tracking-tight ink-press text-balance">
              Good businesses deserve a better digital presence.
            </h2>

            <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-[#2A1E12]">
              I build websites, run ads, and manage social media for local businesses.
            </p>

            <div className="mt-5 pt-5 border-t border-[#1E1610]/20 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm leading-relaxed text-[#3F3124]">
              <p className="editorial-dropcap">
                Many strong local clinics, academies, and foundations still lose everyday
                enquiries to outdated pages or invisible search listings. I work directly with
                owners as one accountable partner.
              </p>
              <p>
                Early in my career with three live client sites running today, every build pairs
                focused mobile speed, honest local search structure, and straightforward routes to
                WhatsApp or booking enquiries.
              </p>
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="mt-7 pt-5 border-t border-[#1E1610]/25 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigateEdition(4)}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 bg-[#1E1610] text-[#F4EAD2] text-sm font-medium rounded-sm hover:bg-[#8C2318] transition-colors"
            >
              <span>Inspect Live Client Works</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateEdition(6)}
              className="py-2 text-sm font-semibold text-[#1E1610] underline underline-offset-4 decoration-[#8C2318] hover:text-[#8C2318] transition-colors"
            >
              View The Rate Card
            </button>
          </div>

          {/* Live Client Dispatch Strip (Zero-Pill Clean Typographic References) */}
          <div className="mt-6 pt-4 border-t border-double border-[#1E1610]/35">
            <p className="text-[0.6875rem] font-folio uppercase tracking-[0.15em] text-[#594838] mb-2">
              In This Issue · Selected Live Editions
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-editorial font-semibold text-[#1E1610]">
              {PROJECTS.map((proj, idx) => (
                <React.Fragment key={proj.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateEdition(4)}
                    className="hover:text-[#8C2318] transition-colors text-left"
                  >
                    {proj.name} <span className="font-folio font-normal text-[#594838]">({proj.year})</span>
                  </button>
                  {idx < PROJECTS.length - 1 && (
                    <span aria-hidden="true" className="text-[#8C2318]">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Filigree Archival WANTED Poster Frame */}
        <div ref={wantedRef} className="lg:col-span-5 min-w-0 flex flex-col">
          <FiligreeFrame className="flex flex-col justify-between bg-[#EAD8B1]/35 w-full !pt-[calc(30*var(--u))] !pb-[calc(26*var(--u))] lg:w-[min(calc(366*var(--u)),calc(100%_+_20px))] lg:flex-1 lg:-ml-[calc(20*var(--u))]">
            <div className="text-center border-b border-[#1E1610]/35 pb-2.5">
              <p className="font-folio text-[0.625rem] tracking-[0.26em] uppercase text-[#594838]">
                Archival Notice · No. 2026-BLR
              </p>
              <h3 className="mt-1 font-editorial font-black text-4xl sm:text-[2.65rem] tracking-[0.06em] leading-none ink-press-crimson">
                WANTED
              </h3>
              <p className="mt-1.5 text-[0.6875rem] font-folio uppercase tracking-[0.14em] text-[#2A1E12]">
                To Build Your Next Local Business Website
              </p>
            </div>

            {/* Real Suman Portrait integrated into print paper stock */}
            <div className="relative my-4 mx-auto w-full aspect-[4/3] bg-[#DFC896]/60 border border-[#1E1610]/40 overflow-hidden">
              {!portraitFailed ? (
                <img
                  src={PORTRAITS.red}
                  alt="Illustrated archival portrait of Suman, independent web developer"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top contrast-[1.06] sepia-[0.14]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#E4CFA0]">
                  <span className="font-editorial font-bold text-2xl text-[#1E1610]">SUMAN</span>
                  <span className="mt-1 text-xs font-folio text-[#594838]">
                    Bangalore · Independent Web Developer
                  </span>
                </div>
              )}

              {/* Subtle print registration corner marks */}
              <span
                aria-hidden="true"
                className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#F4EAD2]/90 border border-[#1E1610]/40 font-folio text-[0.625rem] tracking-wider uppercase text-[#1E1610]"
              >
                Live Portfolio
              </span>
            </div>

            <div className="border-t border-[#1E1610]/35 pt-3 text-center">
              <p className="font-editorial font-bold text-lg text-[#1E1610]">
                Suman · Bangalore, India
              </p>
              <p className="mt-1 text-xs text-[#3F3124] leading-snug">
                Clinics · Sports Academies · Foundations · Local Services
              </p>
              <button
                type="button"
                onClick={() => onNavigateEdition(2)}
                className="mt-3 py-2 text-xs font-folio uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#8C2318] hover:underline underline-offset-4"
              >
                Read The Editor&apos;s Note →
              </button>
            </div>
          </FiligreeFrame>
        </div>
      </div>
    </div>
  );
};
