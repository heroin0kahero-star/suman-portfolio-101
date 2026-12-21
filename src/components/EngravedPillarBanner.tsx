import React from 'react';

interface EngravedPillarBannerProps {
  kicker?: string;
  title: string;
}

const EngravedPillar: React.FC<{ mirrored?: boolean }> = ({ mirrored = false }) => (
  <svg
    viewBox="0 0 46 86"
    fill="none"
    aria-hidden="true"
    className={`w-5 h-10 sm:w-10 sm:h-20 shrink-0 text-[#26190D] ${
      mirrored ? 'scale-x-[-1]' : ''
    }`}
  >
    {/* Finial & scrolled pillar capital modeled on attached CONCLUSIONS engraving */}
    <path
      d="M23 4 L27 10 L19 10 Z"
      fill="currentColor"
    />
    <ellipse cx="23" cy="13" rx="8" ry="2.6" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M11 17 H35 V23 H11 Z"
      fill="#EBD7AD"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    {/* Fluted shaft */}
    <rect
      x="14"
      y="23"
      width="18"
      height="42"
      fill="#E5CC98"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path d="M19 25 V63 M23 25 V63 M27 25 V63" stroke="currentColor" strokeWidth="0.9" />
    {/* Decorative scroll bracket */}
    <path
      d="M14 48 C6 48, 5 58, 12 60 C15 61, 16 57, 13 55"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Stepped plinth base */}
    <rect
      x="10"
      y="65"
      width="26"
      height="6"
      fill="#EBD7AD"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path d="M14 71 H32 L28 79 H18 Z" fill="currentColor" fillOpacity="0.85" />
    <circle cx="23" cy="82" r="2.2" fill="currentColor" />
  </svg>
);

const FiligreeCrest: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    aria-hidden="true"
    className={`w-40 sm:w-52 h-6 text-[#26190D] mx-auto ${inverted ? 'scale-y-[-1]' : ''}`}
  >
    <path
      d="M110 4 C104 12, 95 16, 84 13 C74 10, 68 18, 76 23 C84 26, 92 21, 88 15 M110 4 C116 12, 125 16, 136 13 C146 10, 152 18, 144 23 C136 26, 128 21, 132 15"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
    <path
      d="M16 23 H80 M140 23 H204"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M110 3 V19 M103 11 C106 8, 114 8, 117 11"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Architectural engraved pillar banner matching the CONCLUSIONS scroll header reference.
 */
export const EngravedPillarBanner: React.FC<EngravedPillarBannerProps> = ({
  kicker,
  title,
}) => {
  return (
    <div className="max-w-2xl mx-auto text-center">
      {kicker && (
        <p className="mb-2 text-[0.6875rem] font-folio uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#8C2318] font-medium">
          {kicker}
        </p>
      )}

      <FiligreeCrest />

      <div className="relative flex items-center justify-center -my-1.5">
        <EngravedPillar />

        <div className="flex-1 min-w-0 py-2.5 sm:py-3 px-2.5 sm:px-8 border-y-[1.5px] border-[#26190D] bg-[#EFE0BC]/55">
          <h2 className="font-editorial font-bold uppercase tracking-[0.05em] sm:tracking-[0.09em] text-lg sm:text-3xl leading-tight text-[#221810] text-balance">
            {title}
          </h2>
        </div>

        <EngravedPillar mirrored />
      </div>

      <FiligreeCrest inverted />
    </div>
  );
};
