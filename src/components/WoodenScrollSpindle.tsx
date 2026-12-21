import React from 'react';

interface WoodenScrollSpindleProps {
  position: 'top' | 'bottom';
  parchmentUrl: string;
  scrollProgress?: number;
  className?: string;
}

/**
 * Self-contained physical scroll assembly:
 * Left finial knob -> neck -> bead-and-cove collar disc -> continuous walnut rod shaft ->
 * parchment cylinder roll (matching sheet texture + torn fringe ends) -> right collar -> neck -> finial.
 */
export const WoodenScrollSpindle: React.FC<WoodenScrollSpindleProps> = ({
  position,
  parchmentUrl,
  scrollProgress = 0,
  className = '',
}) => {
  const clampedProgress = Math.max(0, Math.min(1, scrollProgress));
  // Subtle thickness change as paper transfers from bottom roll onto top roll
  const rollScaleY =
    position === 'top'
      ? 1 + clampedProgress * 0.1
      : 1.1 - clampedProgress * 0.1;

  const gradId = `walnut-lathe-${position}`;
  const grainFilterId = `walnut-grain-${position}`;

  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto flex items-center justify-center select-none pointer-events-none ${className}`}
      style={{
        width: 'calc(var(--sheet-w) + (var(--handle-w) * 2))',
        height: 'calc(var(--roll-h) + 18px)',
      }}
    >
      {/* Desk contact shadow cast beneath the entire turned wooden spindle & roll */}
      <div
        className="absolute inset-x-[2px] rounded-full pointer-events-none"
        style={{
          top: '54%',
          height: 'calc(var(--roll-h) * 0.62)',
          background:
            'radial-gradient(ellipse at center, rgba(6, 3, 1, 0.78) 0%, rgba(6, 3, 1, 0.42) 65%, transparent 100%)',
          filter: 'blur(7px)',
          transform: 'translateY(-18%)',
        }}
      />

      {/* Continuous central wooden rod shaft passing behind/through the paper roll */}
      <svg
        viewBox="0 0 1000 32"
        preserveAspectRatio="none"
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 'calc(var(--sheet-w) + 16px)',
          height: 'calc(var(--roll-h) * 0.48)',
        }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140904" />
            <stop offset="16%" stopColor="#3B1F0F" />
            <stop offset="30%" stopColor="#7C4A28" />
            <stop offset="56%" stopColor="#2E160A" />
            <stop offset="100%" stopColor="#0C0502" />
          </linearGradient>

          <filter id={grainFilterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.004 0.35"
              numOctaves="2"
              seed={position === 'top' ? 11 : 23}
              result="woodNoise"
            />
            <feColorMatrix
              in="woodNoise"
              type="matrix"
              values="0.22 0 0 0 0.04
                      0.11 0 0 0 0.02
                      0.05 0 0 0 0.01
                      0    0 0 0.32 0"
              result="tintedGrain"
            />
            <feComposite in="tintedGrain" in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>

        <rect x="0" y="0" width="1000" height="32" fill={`url(#${gradId})`} />
        <rect x="0" y="0" width="1000" height="32" fill="#2A1408" filter={`url(#${grainFilterId})`} opacity="0.72" />
      </svg>

      {/* Rolled Parchment Cylinder — exact sheet width (--sheet-w), sharing sheet parchmentUrl */}
      <div
        className="scroll-roll-cylinder relative z-10 shrink-0 rounded-[4px] overflow-visible transition-transform duration-150 ease-out will-change-transform"
        style={{
          width: 'var(--sheet-w)',
          height: 'var(--roll-h)',
          transform: `scaleY(${rollScaleY.toFixed(4)})`,
          transformOrigin: position === 'top' ? 'center bottom' : 'center top',
        }}
      >
        {/* Main cylindrical paper body */}
        <div
          className="roll-face relative w-full h-full rounded-[4px] overflow-hidden"
          style={{
            backgroundColor: '#E8D2A4',
            backgroundImage: parchmentUrl ? `url("${parchmentUrl}")` : undefined,
            backgroundSize: '100% auto',
            backgroundRepeat: 'repeat-y',
            backgroundPosition:
              position === 'top'
                ? `0 ${Math.round(clampedProgress * 120)}px`
                : `0 ${Math.round((1 - clampedProgress) * 120)}px`,
            boxShadow:
              position === 'top'
                ? '0 8px 18px rgba(10, 5, 2, 0.56)'
                : '0 -6px 16px rgba(10, 5, 2, 0.42), 0 12px 24px rgba(6, 3, 1, 0.68)',
          }}
        >
          {/* Cylindrical lighting & soft specular highlight near 38% */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(42, 24, 8, 0.54) 0%, rgba(110, 72, 32, 0.14) 20%, rgba(255, 248, 224, 0.44) 38%, rgba(118, 78, 36, 0.14) 64%, rgba(36, 20, 6, 0.62) 100%)',
            }}
          />

          {/* Faint horizontal rolled paper-layer wrap seams */}
          <div
            className="absolute inset-x-0 top-[21%] h-px bg-[#4A2E12]/22 pointer-events-none"
          />
          <div
            className="absolute inset-x-0 top-[57%] h-px bg-[#FFF6DE]/28 pointer-events-none"
          />
          <div
            className="absolute inset-x-0 bottom-[16%] h-px bg-[#3C220B]/28 pointer-events-none"
          />

          {/* Subtle end shadows right where the roll enters the wooden collar discs */}
          <div className="absolute left-0 top-0 bottom-0 w-7 bg-gradient-to-r from-[#2D1808]/60 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-7 bg-gradient-to-l from-[#2D1808]/60 to-transparent pointer-events-none" />
        </div>

        {/* Torn paper fringe protruding 7-9px between the roll ends and the walnut collar discs */}
        <div
          className="roll-fringe-left absolute top-[3px] bottom-[3px] -left-[7px] w-[9px] pointer-events-none z-20"
          style={{
            backgroundColor: '#DEC28E',
            backgroundImage: parchmentUrl ? `url("${parchmentUrl}")` : undefined,
            backgroundSize: '400px auto',
            boxShadow: 'inset 0 4px 6px rgba(42,24,8,0.45), inset 0 -4px 6px rgba(36,20,6,0.55)',
          }}
        />
        <div
          className="roll-fringe-right absolute top-[3px] bottom-[3px] -right-[7px] w-[9px] pointer-events-none z-20"
          style={{
            backgroundColor: '#DEC28E',
            backgroundImage: parchmentUrl ? `url("${parchmentUrl}")` : undefined,
            backgroundSize: '400px auto',
            boxShadow: 'inset 0 4px 6px rgba(42,24,8,0.45), inset 0 -4px 6px rgba(36,20,6,0.55)',
          }}
        />
      </div>

      {/* Left Turned Walnut Assembly: Finial Knob + Neck + Bead-and-Cove Collar Disc capping roll end */}
      <div
        className="absolute top-0 bottom-0 left-0 z-30 flex items-center pointer-events-none"
        style={{ width: 'calc(var(--handle-w) + 12px)' }}
      >
        <TurnedHandleAndCollar
          side="left"
          gradId={gradId}
          grainFilterId={grainFilterId}
        />
      </div>

      {/* Right Turned Walnut Assembly: Mirrored Bead-and-Cove Collar Disc + Neck + Finial Knob */}
      <div
        className="absolute top-0 bottom-0 right-0 z-30 flex items-center pointer-events-none"
        style={{ width: 'calc(var(--handle-w) + 12px)' }}
      >
        <TurnedHandleAndCollar
          side="right"
          gradId={gradId}
          grainFilterId={grainFilterId}
        />
      </div>
    </div>
  );
};

/**
 * Renders both the desktop (80px handle + 12px collar cap) and mobile (28px compact handle + 10px collar cap)
 * turned wood SVG silhouettes, sharing the exact same lathe-turned 5-stop walnut gradient and stretched grain filter.
 */
const TurnedHandleAndCollar: React.FC<{
  side: 'left' | 'right';
  gradId: string;
  grainFilterId: string;
}> = ({ side, gradId, grainFilterId }) => {
  const mirrorTransform = side === 'right' ? 'scale(-1, 1)' : undefined;

  return (
    <>
      {/* Desktop & Tablet (>= 640px): full 80px turned handle extending beyond the 14px-taller collar disc */}
      <svg
        viewBox="0 0 92 72"
        preserveAspectRatio="none"
        className="hidden sm:block w-full h-full drop-shadow-[0_4px_7px_rgba(4,2,0,0.72)]"
        style={{ transform: mirrorTransform }}
      >
        {/* Short connecting spindle shaft inside neck -> collar */}
        <rect x="6" y="27" width="76" height="18" fill={`url(#${gradId})`} />

        {/* Turned bulbous finial knob */}
        <path
          d="M5 27 C12 18, 30 16, 44 25 L54 27 L54 45 L44 47 C30 56, 12 54, 5 45 C1.5 40.5, 1.5 31.5, 5 27 Z"
          fill={`url(#${gradId})`}
        />
        {/* Turned neck bead ring */}
        <rect x="54" y="21" width="7" height="30" rx="3.5" fill={`url(#${gradId})`} />
        {/* Narrow cove neck */}
        <rect x="61" y="26" width="10" height="20" fill={`url(#${gradId})`} />
        {/* Outer stepped bead ring */}
        <rect x="71" y="16" width="6" height="40" rx="3" fill={`url(#${gradId})`} />
        {/* Tall Bead-and-Cove Collar Disc capping the roll end (14px taller than roll) */}
        <rect x="76" y="3" width="13" height="66" rx="5.5" fill={`url(#${gradId})`} />

        {/* Continuous horizontal wood grain overlay across every turned wood part */}
        <g filter={`url(#${grainFilterId})`} opacity="0.65">
          <path
            d="M5 27 C12 18, 30 16, 44 25 L54 27 L54 21 L61 21 L61 26 L71 26 L71 16 L76 16 L76 3 L89 3 L89 69 L76 69 L76 56 L71 56 L71 46 L61 46 L61 51 L54 51 L54 45 L44 47 C30 56, 12 54, 5 45 C1.5 40.5, 1.5 31.5, 5 27 Z"
            fill="#2E160A"
          />
        </g>

        {/* Crisp lathe seam lines separating finial, neck, cove, and collar disc */}
        <line x1="54" y1="22" x2="54" y2="50" stroke="#080301" strokeOpacity="0.88" strokeWidth="1.1" />
        <line x1="61" y1="22" x2="61" y2="50" stroke="#080301" strokeOpacity="0.85" strokeWidth="1" />
        <line x1="71" y1="17" x2="71" y2="55" stroke="#080301" strokeOpacity="0.88" strokeWidth="1.1" />
        <line x1="76.5" y1="4" x2="76.5" y2="68" stroke="#080301" strokeOpacity="0.92" strokeWidth="1.2" />

        {/* Outer bevel highlight along collar rim */}
        <line x1="87.8" y1="6" x2="87.8" y2="66" stroke="#8C5835" strokeOpacity="0.35" strokeWidth="1" />
      </svg>

      {/* Mobile (< 640px): sculpted ~28px turned finial handle + tall collar disc (always visible) */}
      <svg
        viewBox="0 0 40 54"
        preserveAspectRatio="none"
        className="block sm:hidden w-full h-full drop-shadow-[0_3px_5px_rgba(4,2,0,0.72)]"
        style={{ transform: mirrorTransform }}
      >
        {/* Finial knob + tapered neck */}
        <path
          d="M3 20 C6.5 15, 13.5 15, 19 20.5 L24 21.5 L24 32.5 L19 33.5 C13.5 39, 6.5 39, 3 34 C1 30.5, 1 23.5, 3 20 Z"
          fill={`url(#${gradId})`}
        />
        {/* Neck ring */}
        <rect x="23.5" y="16" width="3.5" height="22" rx="1.75" fill={`url(#${gradId})`} />
        {/* Narrow cove */}
        <rect x="27" y="21" width="3" height="12" fill={`url(#${gradId})`} />
        {/* Tall collar disc capping roll end */}
        <rect x="30" y="2" width="8.5" height="50" rx="4" fill={`url(#${gradId})`} />

        {/* Wood grain */}
        <g filter={`url(#${grainFilterId})`} opacity="0.6">
          <path
            d="M3 20 C6.5 15, 13.5 15, 19 20.5 L23.5 21.5 L23.5 16 L27 16 L27 21 L30 21 L30 2 L38.5 2 L38.5 52 L30 52 L30 33 L27 33 L27 38 L23.5 38 L23.5 32.5 L19 33.5 C13.5 39, 6.5 39, 3 34 Z"
            fill="#2E160A"
          />
        </g>

        {/* Lathe seam lines */}
        <line x1="23.5" y1="17" x2="23.5" y2="37" stroke="#080301" strokeOpacity="0.88" strokeWidth="0.9" />
        <line x1="27" y1="18" x2="27" y2="36" stroke="#080301" strokeOpacity="0.85" strokeWidth="0.8" />
        <line x1="30" y1="3" x2="30" y2="51" stroke="#080301" strokeOpacity="0.92" strokeWidth="1" />
      </svg>
    </>
  );
};
