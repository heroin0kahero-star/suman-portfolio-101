import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SECOND_SITE_URL } from '../data/editionContent';

interface SecondSiteButtonProps {
  /** "block" = full-width call-to-action; "pill" = compact floating button. */
  variant?: 'block' | 'pill';
  className?: string;
}

/**
 * "Drop of ink" button: an organic, breathing blob filled with deep space and
 * tiny white stars, with a bead of ink dripping off the bottom edge. It leaves
 * the parchment edition and loads the second design.
 * Plain <a> on purpose: it must be a full page navigation (the second site is
 * its own app), and it stays crawlable / middle-clickable.
 */
export const SecondSiteButton: React.FC<SecondSiteButtonProps> = ({
  variant = 'block',
  className = '',
}) => {
  const base =
    'ink-btn font-second font-extrabold uppercase items-center justify-center min-h-[44px] select-none';

  const drips = (
    <>
      <span aria-hidden="true" className="ink-btn__drip" />
      <span aria-hidden="true" className="ink-btn__drip ink-btn__drip--small" />
    </>
  );

  if (variant === 'pill') {
    return (
      <a
        href={SECOND_SITE_URL}
        aria-label="Enter the second design of Suman's portfolio"
        className={`${base} gap-1.5 px-4 py-2 text-[10px] tracking-[0.08em] ${className}`}
      >
        <span className="ink-btn__label">Site 2.0</span>
        <ArrowUpRight className="ink-btn__arrow w-3.5 h-3.5" aria-hidden="true" />
        {drips}
      </a>
    );
  }

  return (
    <a
      href={SECOND_SITE_URL}
      className={`${base} gap-2 w-full sm:w-auto px-10 py-5 text-sm sm:text-base tracking-[0.08em] ${className}`}
    >
      <span className="ink-btn__label">Enter the Second Site</span>
      <ArrowUpRight className="ink-btn__arrow w-5 h-5" aria-hidden="true" />
      {drips}
    </a>
  );
};
