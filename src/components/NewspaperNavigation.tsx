import React from 'react';
import { EditionId } from '../data/editionContent';

interface NewspaperNavigationProps {
  activeEdition: EditionId;
  scrollProgress: number;
  onJumpToChapter: (id: EditionId) => void;
}

export const NewspaperNavigation: React.FC<NewspaperNavigationProps> = ({
  activeEdition,
  scrollProgress,
  onJumpToChapter,
}) => {
  const navItems: { label: string; id: EditionId }[] = [
    { label: 'Editor', id: 2 },
    { label: 'Services', id: 3 },
    { label: 'Works', id: 4 },
    { label: 'Process', id: 5 },
    { label: 'Rates', id: 6 },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 px-4 sm:px-8 flex items-center justify-between gap-4 md:gap-8 bg-[#180E09]/90 backdrop-blur-md border-b border-[#E6D3AA]/15 text-[#F4EAD2]">
      {/* Zone 1: Single-line Brand Title */}
      <button
        type="button"
        onClick={() => onJumpToChapter(1)}
        className="font-editorial font-bold text-base sm:text-lg tracking-wide text-[#F4EAD2] hover:text-[#E6D3AA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EAD2]"
      >
        THE SUMAN EDITION
      </button>

      {/* Zone 2: Concise single-line navigation links */}
      <nav
        aria-label="Scroll chapters"
        className="hidden md:flex items-center gap-6 text-sm font-body text-[#D8C5A0]"
      >
        {navItems.map((item) => {
          const isCurrent = activeEdition === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpToChapter(item.id)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#F4EAD2] underline-offset-4 ${
                isCurrent
                  ? 'text-[#F4EAD2] underline decoration-[#8C2318] decoration-2'
                  : 'hover:underline decoration-[#D8C5A0]/50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single primary action */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => onJumpToChapter(7)}
          className="px-4 py-2 text-xs font-medium tracking-wide bg-[#8C2318] text-[#F4EAD2] rounded-sm hover:bg-[#701A11] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EAD2]"
        >
          Start a Project
        </button>
      </div>

      {/* Subtle scroll-unroll ink progress hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#8C2318] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>
    </header>
  );
};
