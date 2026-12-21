import React, { useEffect, useState } from 'react';

interface DeskPropsOverlayProps {
  sheetContainerRef: React.RefObject<HTMLDivElement | null>;
}

interface PropPositions {
  ch3MidY: number | null;
  ch4MidY: number | null;
}

/**
 * Unmasked desk-prop layer mounted above the parchment sheet so props cleanly
 * straddle the deckled edge (half on paper, half on the dark walnut desk)
 * at the exact vertical centers of Chapters 3 and 4 on tablet & desktop.
 */
export const DeskPropsOverlay: React.FC<DeskPropsOverlayProps> = ({
  sheetContainerRef,
}) => {
  const [positions, setPositions] = useState<PropPositions>({
    ch3MidY: null,
    ch4MidY: null,
  });

  useEffect(() => {
    const container = sheetContainerRef.current;
    if (!container) return;

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const ch3 = document.getElementById('chapter-3');
      const ch4 = document.getElementById('chapter-4');

      const ch3MidY = ch3
        ? (() => {
            const r = ch3.getBoundingClientRect();
            return r.top - containerRect.top + r.height / 2;
          })()
        : null;

      const ch4MidY = ch4
        ? (() => {
            const r = ch4.getBoundingClientRect();
            return r.top - containerRect.top + r.height / 2;
          })()
        : null;

      setPositions({ ch3MidY, ch4MidY });
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(container);
      const ch3 = document.getElementById('chapter-3');
      const ch4 = document.getElementById('chapter-4');
      if (ch3) ro.observe(ch3);
      if (ch4) ro.observe(ch4);
    }

    window.addEventListener('resize', measure);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [sheetContainerRef]);

  return (
    <div
      aria-hidden="true"
      className="hidden md:block absolute inset-0 pointer-events-none select-none z-30"
    >
      {/* Chapter 3 Left Edge — Turquoise & Gold Feather straddling 50% paper / 50% walnut desk */}
      {positions.ch3MidY !== null && (
        <div
          className="absolute"
          style={{
            top: `${positions.ch3MidY}px`,
            left: '1.15%',
            width: 'clamp(112px, 12.5vw, 178px)',
            transform: 'translate(-50%, -50%) rotate(-6deg)',
          }}
        >
          <img
            src="/props/feather.webp"
            alt=""
            width={365}
            height={433}
            draggable={false}
            className="w-full h-auto block"
            style={{
              filter:
                'drop-shadow(7px 11px 13px rgba(6, 3, 1, 0.62)) drop-shadow(2px 4px 4px rgba(10, 5, 2, 0.44))',
            }}
          />
        </div>
      )}

      {/* Chapter 4 Right Edge — Antique Inkwell & Quill straddling 50% paper / 50% walnut desk */}
      {positions.ch4MidY !== null && (
        <div
          className="absolute"
          style={{
            top: `${positions.ch4MidY}px`,
            right: '1.15%',
            width: 'clamp(116px, 12.5vw, 176px)',
            transform: 'translate(50%, -50%)',
          }}
        >
          <img
            src="/props/inkwell.webp"
            alt=""
            width={293}
            height={386}
            draggable={false}
            className="w-full h-auto block"
            style={{
              filter:
                'drop-shadow(8px 12px 14px rgba(6, 3, 1, 0.64)) drop-shadow(2px 4px 5px rgba(10, 5, 2, 0.46))',
            }}
          />
        </div>
      )}
    </div>
  );
};
