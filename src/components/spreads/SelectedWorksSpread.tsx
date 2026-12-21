import React, { useState } from 'react';
import { EngravedPillarBanner } from '../EngravedPillarBanner';
import { ArrowUpRight } from 'lucide-react';
import { ClientProject, EditionId, PROJECTS } from '../../data/editionContent';

interface SelectedWorksSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
}

const ProjectCollageClip: React.FC<{
  project: ClientProject;
  index: number;
  isActive: boolean;
  onFocus: () => void;
}> = ({ project, index, isActive, onFocus }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isEven = index % 2 === 1;

  return (
    <article
      onMouseEnter={onFocus}
      onFocus={onFocus}
      data-cursor="clip"
      className="relative flex flex-col transition-transform duration-300 ease-out"
      style={{
        transform: isActive
          ? 'rotate(0deg) translateY(-4px)'
          : `rotate(${(project.tiltDeg * 0.65).toFixed(2)}deg)`,
      }}
    >
      {/* Translucent archival masking tape strip pinning the torn clip onto the page */}
      <div
        aria-hidden="true"
        className="mx-auto -mb-2.5 z-20 w-24 h-5 bg-[#E6D5A9]/75 border border-[#8C6D3F]/30 shadow-sm rotate-[-2deg]"
      />

      {/* Torn-paper collage clipping */}
      <div
        className={`relative bg-[#F7EEDB] p-5 sm:p-7 md:p-8 border border-[#2A1E12]/20 shadow-[0_8px_22px_rgba(24,14,8,0.22)] ${project.clipClass}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Authentic Client Site Visual Preview Frame */}
          <div className={`lg:col-span-6 min-w-0 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="relative aspect-[16/10] bg-[#DFC896]/60 border border-[#1E1610]/25 overflow-hidden group">
              {!imgFailed ? (
                <img
                  src={project.heroImage}
                  alt={`${project.name} live website visual preview`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 contrast-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#E4CFA0]">
                  <span className="font-editorial font-bold text-lg text-[#1E1610]">
                    {project.name}
                  </span>
                  <span className="mt-1 text-xs font-folio text-[#594838]">
                    {project.category} · {project.year}
                  </span>
                </div>
              )}

              {/* Gooey liquid-ink stamp hover reveal */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 bg-gradient-to-t from-[#1E1610]/75 via-transparent to-transparent"
              >
                <span className="font-folio text-[0.6875rem] uppercase tracking-widest text-[#F4EAD2]">
                  {project.inkNote}
                </span>
                <div
                  className="relative flex items-center justify-center"
                  style={{ filter: 'url(#goo-ink-cursor)' }}
                >
                  <span className="w-7 h-7 rounded-full bg-[#8C2318] transition-transform duration-500 ease-out scale-75 group-hover:scale-110" />
                  <span className="-ml-4 w-5 h-5 rounded-full bg-[#8C2318] transition-transform duration-500 ease-out translate-x-2 group-hover:translate-x-0" />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Project Details & Live Link */}
          <div
            className={`lg:col-span-6 min-w-0 flex flex-col justify-between ${
              isEven ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {/* Top Metadata (Zero-Pill typographic format) */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1E1610]/20 text-[0.6875rem] font-folio uppercase tracking-[0.14em] text-[#594838] tabular-nums">
              <span>
                {project.num} · {project.year}
              </span>
              <span>{project.category}</span>
            </div>

            {/* Title with Animated SVG Ink Underline Annotation */}
            <div className="mt-4 relative">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-editorial font-bold text-2xl sm:text-3xl leading-tight text-[#1E1610] text-balance">
                  {project.name}
                </h3>
                {project.logoImage && (
                  <img
                    src={project.logoImage}
                    alt={`${project.name} crest`}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 object-contain shrink-0 opacity-90"
                  />
                )}
              </div>

              {/* Hand-drawn animated ink brush underline */}
              <svg
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                className="w-44 h-3 mt-1 text-[#8C2318] overflow-visible"
              >
                <path
                  d="M2 8.5C58 3.2 144 3.5 216 7.8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 230,
                    strokeDashoffset: isActive ? 0 : 230,
                    transition: 'stroke-dashoffset 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </svg>
            </div>

            {/* Exact factual project description */}
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3F3124] max-w-prose">
              {project.description}
            </p>

            {/* Clean unboxed tags separated by middle dots (Zero-Pill Rule) */}
            <p className="mt-3 text-xs font-folio text-[#594838]">
              {project.tags.join(' · ')}
            </p>

            {/* Direct Live Website Link */}
            <div className="mt-5 pt-3.5 border-t border-[#1E1610]/20 flex items-center justify-between">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-folio uppercase tracking-[0.14em] font-semibold text-[#8C2318] hover:text-[#1E1610] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Hand-drawn ink check annotation */}
              <svg
                viewBox="0 0 42 22"
                fill="none"
                aria-hidden="true"
                className="w-9 h-5 text-[#8C2318]"
              >
                <ellipse
                  cx="21"
                  cy="11"
                  rx="18"
                  ry="8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 96,
                    strokeDashoffset: isActive ? 0 : 96,
                    transition: 'stroke-dashoffset 0.75s ease-out',
                  }}
                />
                <text
                  x="21"
                  y="14"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  LIVE
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const SelectedWorksSpread: React.FC<SelectedWorksSpreadProps> = ({
  onNavigateEdition,
}) => {
  const [activeId, setActiveId] = useState<string>('zenvora');

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner
        kicker="Chapter IV · Selected Client Clippings"
        title="REAL SITES. LIVE NOW."
      />

      <p className="mt-5 text-center text-sm text-[#3F3124] max-w-xl mx-auto leading-relaxed pb-5 border-b border-[#1E1610]/25">
        Three live client sites built for an aesthetic clinic, a sports foundation, and a football
        academy. Hover or tap any torn clipping to inspect the live ink annotation and visit the
        site.
      </p>

      {/* Full-Width Alternating Torn-Paper Clippings */}
      <div className="mt-8 flex flex-col gap-8">
        {PROJECTS.map((project, idx) => (
          <ProjectCollageClip
            key={project.id}
            project={project}
            index={idx}
            isActive={activeId === project.id}
            onFocus={() => setActiveId(project.id)}
          />
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-[#1E1610]/25 flex flex-wrap items-center justify-between gap-4 text-xs font-folio text-[#594838]">
        <span>All external client links open live production domains.</span>
        <button
          type="button"
          onClick={() => onNavigateEdition(5)}
          className="text-sm font-body font-semibold text-[#8C2318] hover:underline underline-offset-4"
        >
          Continue to The Printing Press ↓
        </button>
      </div>
    </div>
  );
};
