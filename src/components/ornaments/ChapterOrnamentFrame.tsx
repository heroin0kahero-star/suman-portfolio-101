import React, { useEffect, useRef, useState } from 'react';

interface ChapterOrnamentFrameProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  showBottomDivider?: boolean;
  isFirstChapter?: boolean;
  isLastChapter?: boolean;
}

const CornerInkOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="/ornaments/corner.webp"
    alt=""
    width={416}
    height={420}
    aria-hidden="true"
    draggable={false}
    className={`victorian-ink-ornament w-[calc(58*var(--u))] h-[calc(59*var(--u))] sm:w-[calc(88*var(--u))] sm:h-[calc(89*var(--u))] md:w-[calc(110*var(--u))] md:h-[calc(111*var(--u))] opacity-85 ${className}`}
  />
);

/**
 * Horizontal top or bottom double hairline rule + tapered center crest.
 * Anchored directly on the edge (`top: 0` or `bottom: 0`) inside a wrapper pinned at `--rule-off`
 * so the 1.5px outer rule joins the corner ornament stem seamlessly to the pixel.
 */
const HorizontalRuleWithCrest: React.FC<{ edge: 'top' | 'bottom' }> = ({ edge }) => {
  const isBottom = edge === 'bottom';

  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none select-none"
      style={{
        [edge]: 'var(--rule-off)',
        left: 'calc(var(--c-size) - 5px)',
        right: 'calc(var(--c-size) - 5px)',
        height: 0,
      }}
    >
      {/* Outer 1.5px rule aligned exact to corner stem axis */}
      <div
        className="absolute inset-x-0 flex items-center"
        style={{ [edge]: 0 }}
      >
        <span className="h-[1.5px] flex-1 bg-[#22160D]/72" />
        <span
          className="h-[1.5px] w-3 sm:w-10"
          style={{
            background: 'linear-gradient(90deg, rgba(34,22,13,0.72) 0%, rgba(34,22,13,0.12) 100%)',
          }}
        />
        <span className="w-[calc(90*var(--u))] sm:w-[calc(144*var(--u))] md:w-[calc(172*var(--u))] shrink-0" />
        <span
          className="h-[1.5px] w-3 sm:w-10"
          style={{
            background: 'linear-gradient(270deg, rgba(34,22,13,0.72) 0%, rgba(34,22,13,0.12) 100%)',
          }}
        />
        <span className="h-[1.5px] flex-1 bg-[#22160D]/72" />
      </div>

      {/* Inner 0.5px hairline rule inset strictly 5px inward */}
      <div
        className="absolute inset-x-0 flex items-center"
        style={{ [edge]: '5px' }}
      >
        <span className="h-[0.5px] flex-1 bg-[#22160D]/48" />
        <span
          className="h-[0.5px] w-2.5 sm:w-8"
          style={{
            background: 'linear-gradient(90deg, rgba(34,22,13,0.48) 0%, transparent 100%)',
          }}
        />
        <span className="w-[calc(94*var(--u))] sm:w-[calc(148*var(--u))] md:w-[calc(176*var(--u))] shrink-0" />
        <span
          className="h-[0.5px] w-2.5 sm:w-8"
          style={{
            background: 'linear-gradient(270deg, rgba(34,22,13,0.48) 0%, transparent 100%)',
          }}
        />
        <span className="h-[0.5px] flex-1 bg-[#22160D]/48" />
      </div>

      {/* Centered Victorian ink fleuron straddling the outer rule axis */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center ${
          isBottom ? 'translate-y-1/2 scale-y-[-1]' : '-translate-y-1/2'
        }`}
        style={{ [edge]: '-0.5px' }}
      >
        <img
          src="/ornaments/fleuron.webp"
          alt=""
          width={440}
          height={127}
          aria-hidden="true"
          draggable={false}
          className="victorian-ink-ornament w-[calc(92*var(--u))] h-[calc(27*var(--u))] sm:w-[calc(136*var(--u))] sm:h-[calc(39*var(--u))] md:w-[calc(164*var(--u))] md:h-[calc(47*var(--u))] opacity-88"
        />
      </div>
    </div>
  );
};

export const ChapterOrnamentFrame: React.FC<ChapterOrnamentFrameProps> = ({
  children,
  id,
  className = '',
  showBottomDivider = true,
  isFirstChapter = false,
  isLastChapter = false,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showSideSwirls, setShowSideSwirls] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const update = () => {
      setShowSideSwirls(el.getBoundingClientRect().height >= 640);
    };
    update();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Guarantee >= 28px clearance from sheet edges AND from top/bottom overlapping rolls
  const frameTop = isFirstChapter ? 'calc(var(--roll-overlap) + 28px)' : '28px';
  const frameBottom = isLastChapter
    ? 'calc(var(--roll-overlap) + 28px)'
    : showBottomDivider
      ? '52px'
      : '28px';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-chapter scroll-chapter-pad relative [--c-size:calc(58*var(--u))] [--rule-off:5.8px] sm:[--c-size:calc(88*var(--u))] sm:[--rule-off:8.8px] md:[--c-size:calc(110*var(--u))] md:[--rule-off:11px] ${className}`}
      style={{
        paddingTop: isFirstChapter ? 'calc(var(--roll-overlap) + 64px)' : '62px',
        paddingBottom: isLastChapter
          ? 'calc(var(--roll-overlap) + 64px)'
          : showBottomDivider
            ? '34px'
            : '62px',
      }}
    >
      {/* Victorian Ink Frame Overlay (28px clear of paper edges & rolls) */}
      <div
        aria-hidden="true"
        className="absolute left-[var(--frame-inset)] right-[var(--frame-inset)] pointer-events-none select-none z-10"
        style={{
          top: frameTop,
          bottom: frameBottom,
        }}
      >
        {/* 4 Mirrored Corner Ornaments */}
        <CornerInkOrnament className="absolute top-0 left-0" />
        <CornerInkOrnament className="absolute top-0 right-0 scale-x-[-1]" />
        <CornerInkOrnament className="absolute bottom-0 left-0 scale-y-[-1]" />
        <CornerInkOrnament className="absolute bottom-0 right-0 scale-[-1]" />

        {/* Top & Bottom Double Hairline Rules + Tapered Center Fleuron Crests */}
        <HorizontalRuleWithCrest edge="top" />
        <HorizontalRuleWithCrest edge="bottom" />

        {/* Left Double Vertical Rule (1.5px outer + 0.5px inner inset 5px) */}
        <span
          className="absolute w-[1.5px] bg-[#22160D]/72"
          style={{
            left: 'var(--rule-off)',
            top: 'calc(var(--c-size) - 6px)',
            bottom: 'calc(var(--c-size) - 6px)',
          }}
        />
        <span
          className="absolute w-[0.5px] bg-[#22160D]/48"
          style={{
            left: 'calc(var(--rule-off) + 5px)',
            top: 'calc(var(--c-size) - 1px)',
            bottom: 'calc(var(--c-size) - 1px)',
          }}
        />

        {/* Right Double Vertical Rule (1.5px outer + 0.5px inner inset 5px) */}
        <span
          className="absolute w-[1.5px] bg-[#22160D]/72"
          style={{
            right: 'var(--rule-off)',
            top: 'calc(var(--c-size) - 6px)',
            bottom: 'calc(var(--c-size) - 6px)',
          }}
        />
        <span
          className="absolute w-[0.5px] bg-[#22160D]/48"
          style={{
            right: 'calc(var(--rule-off) + 5px)',
            top: 'calc(var(--c-size) - 1px)',
            bottom: 'calc(var(--c-size) - 1px)',
          }}
        />

        {/* Side Swirls (hidden < 768px and when section height < 640px) */}
        {showSideSwirls && (
          <>
            <img
              src="/ornaments/side-swirl.webp"
              alt=""
              width={138}
              height={440}
              aria-hidden="true"
              draggable={false}
              className="hidden md:block victorian-ink-ornament absolute top-1/2 -translate-y-1/2 w-[calc(38*var(--u))] h-[calc(122*var(--u))] opacity-82"
              style={{ left: 'calc(var(--rule-off) - 16px)' }}
            />
            <img
              src="/ornaments/side-swirl.webp"
              alt=""
              width={138}
              height={440}
              aria-hidden="true"
              draggable={false}
              className="hidden md:block victorian-ink-ornament absolute top-1/2 -translate-y-1/2 scale-x-[-1] w-[calc(38*var(--u))] h-[calc(122*var(--u))] opacity-82"
              style={{ right: 'calc(var(--rule-off) - 16px)' }}
            />
          </>
        )}
      </div>

      {/* Chapter Content */}
      <div className="relative z-20">{children}</div>

      {/* 28px bare parchment + small centered fleuron between chapters */}
      {showBottomDivider && (
        <div
          aria-hidden="true"
          className="relative z-20 mt-[calc(28*var(--u))] h-[calc(28*var(--u))] flex items-center justify-center pointer-events-none select-none"
        >
          <img
            src="/ornaments/fleuron.webp"
            alt=""
            width={440}
            height={127}
            aria-hidden="true"
            draggable={false}
            className="victorian-ink-ornament w-[calc(84*var(--u))] h-[calc(24*var(--u))] opacity-75"
          />
        </div>
      )}
    </section>
  );
};
