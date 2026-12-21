import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SECOND_SITE_URL } from '../data/editionContent';

interface SecondSiteButtonProps {
  /** "block" = full-width call-to-action; "pill" = compact floating button. */
  variant?: 'block' | 'pill';
  className?: string;
}

/**
 * Glowing orange (#F27D26) button that leaves the parchment edition and loads
 * the second design. Plain <a> on purpose: it must be a full page navigation
 * (the second site is its own app), and it stays crawlable / middle-clickable.
 */
export const SecondSiteButton: React.FC<SecondSiteButtonProps> = ({
  variant = 'block',
  className = '',
}) => {
  const base =
    'second-site-btn font-second font-extrabold uppercase inline-flex items-center justify-center gap-2 min-h-[44px] select-none';

  if (variant === 'pill') {
    return (
      <a
        href={SECOND_SITE_URL}
        aria-label="Enter the second design of Suman's portfolio"
        className={`${base} px-3.5 py-2 text-xs tracking-[0.08em] ${className}`}
      >
        <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-black animate-pulse" />
        <span>Site 2.0</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={SECOND_SITE_URL}
      className={`${base} w-full sm:w-auto px-6 py-3.5 text-sm sm:text-base tracking-[0.06em] ${className}`}
    >
      <span>Enter the Second Site</span>
      <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
    </a>
  );
};
