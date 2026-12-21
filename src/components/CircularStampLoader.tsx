import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface CircularStampLoaderProps {
  onComplete: () => void;
}

/**
 * Faithful Codrops CircularTextEffect (Demo 3) loading sequence:
 * - 4 concentric SVG <textPath> rings pivoting symmetrically around (700, 700)
 * - Cleanly positioned Enter circle (no CSS translate conflict with GSAP scale)
 * - Hovering Enter pulls all 4 rings inward and leaves with elastic.out
 * - Clicking Enter or letting the intro settle triggers back.in burst exit
 */
export const CircularStampLoader: React.FC<CircularStampLoaderProps> = ({
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const enterBtnRef = useRef<HTMLButtonElement | null>(null);
  const enterBgRef = useRef<HTMLDivElement | null>(null);

  const completedRef = useRef(false);
  const enteringRef = useRef(false);
  const hoveringRef = useRef(false);
  const startTlRef = useRef<gsap.core.Timeline | null>(null);
  const autoTimerRef = useRef<number | null>(null);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    onComplete();
  };

  const triggerEnter = () => {
    if (enteringRef.current || completedRef.current) return;
    enteringRef.current = true;
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }

    const circleTexts = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll('text.circles__text'))
      : [];

    startTlRef.current?.kill();
    if (enterBtnRef.current) {
      gsap.set(enterBtnRef.current, { pointerEvents: 'none' });
    }

    const exitTl = gsap.timeline({
      onComplete: finish,
    });

    exitTl
      .addLabel('start', 0)
      .to(
        enterBtnRef.current,
        {
          duration: 0.55,
          ease: 'back.in(1.7)',
          scale: 0.2,
          opacity: 0,
        },
        'start'
      )
      .to(
        circleTexts,
        {
          duration: 0.78,
          ease: 'back.in(1.5)',
          svgOrigin: '700 700',
          scale: 1.6,
          opacity: 0,
          rotation: '-=20',
          stagger: {
            amount: 0.25,
          },
        },
        'start'
      )
      .to(
        overlayRef.current,
        {
          duration: 0.35,
          ease: 'power2.out',
          opacity: 0,
        },
        'start+=0.48'
      );
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      finish();
      return;
    }

    const circleTexts = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll('text.circles__text'))
      : [];

    const ctx = gsap.context(() => {
      // Exact concentric pivot at SVG center (700, 700)
      gsap.set(circleTexts, {
        svgOrigin: '700 700',
        opacity: 0,
        scale: 0.8,
        rotation: 0,
      });

      if (enterBtnRef.current) {
        gsap.set(enterBtnRef.current, {
          opacity: 0,
          scale: 0.8,
          pointerEvents: 'none',
        });
      }

      const startTL = gsap
        .timeline()
        .addLabel('start', 0)
        .to(
          circleTexts,
          {
            duration: 2.2,
            ease: 'expo.inOut',
            rotation: 90,
            stagger: {
              amount: 0.35,
            },
          },
          'start'
        )
        .to(
          [...circleTexts, enterBtnRef.current].filter(Boolean),
          {
            duration: 2.2,
            ease: 'expo.inOut',
            startAt: { opacity: 0, scale: 0.8 },
            scale: 1,
            opacity: 1,
            stagger: {
              amount: 0.35,
            },
          },
          'start'
        )
        .add(() => {
          if (enterBtnRef.current && !enteringRef.current) {
            gsap.set(enterBtnRef.current, { pointerEvents: 'auto' });
          }
          autoTimerRef.current = window.setTimeout(() => {
            if (!hoveringRef.current) {
              triggerEnter();
            }
          }, 1600);
        }, 'start+=1.5');

      startTlRef.current = startTL;
    }, overlayRef);

    return () => {
      if (autoTimerRef.current) {
        window.clearTimeout(autoTimerRef.current);
      }
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEnterMouseEnter = () => {
    if (enteringRef.current) return;
    hoveringRef.current = true;
    const circleTexts = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll('text.circles__text'))
      : [];

    gsap.killTweensOf([enterBgRef.current, ...circleTexts]);
    gsap.to(enterBgRef.current, {
      duration: 1.3,
      ease: 'expo.out',
      scale: 1.4,
    });
    gsap.to(circleTexts, {
      duration: 0.5,
      ease: 'expo.out',
      svgOrigin: '700 700',
      rotation: '+=120',
      scale: 0.5,
      opacity: 0.2,
      stagger: {
        amount: -0.15,
      },
    });
  };

  const handleEnterMouseLeave = () => {
    if (enteringRef.current) return;
    hoveringRef.current = false;
    const circleTexts = svgRef.current
      ? Array.from(svgRef.current.querySelectorAll('text.circles__text'))
      : [];

    gsap.to(enterBgRef.current, {
      duration: 2,
      ease: 'elastic.out(1, 0.4)',
      scale: 1,
    });
    gsap.to(circleTexts, {
      duration: 2,
      ease: 'elastic.out(1, 0.4)',
      svgOrigin: '700 700',
      scale: 1,
      rotation: '-=120',
      opacity: 1,
      stagger: {
        amount: 0.15,
      },
    });

    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
    }
    autoTimerRef.current = window.setTimeout(() => {
      if (!hoveringRef.current) {
        triggerEnter();
      }
    }, 1200);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Opening The Suman Edition"
      className="fixed inset-0 z-50 overflow-hidden bg-[#E2D2AF] text-[#221810]"
    >
      {/* Subtle warm parchment edge vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(244, 234, 210, 0.35) 0%, rgba(212, 184, 128, 0.35) 68%, rgba(154, 114, 62, 0.45) 100%)',
        }}
      />

      {/* Concentric SVG <textPath> Rings (sized so all 4 rings frame the screen cleanly) */}
      <svg
        ref={svgRef}
        className="pointer-events-none fixed"
        style={{
          width: 'min(146vmin, 128vw)',
          height: 'min(146vmin, 128vw)',
          top: 'calc(50% - min(73vmin, 64vw))',
          left: 'calc(50% - min(73vmin, 64vw))',
        }}
        viewBox="0 0 1400 1400"
        aria-hidden="true"
      >
        <defs>
          <path
            id="demo3-circle-1"
            d="M250,700.5A450.5,450.5 0 1 11151,700.5A450.5,450.5 0 1 1250,700.5"
          />
          <path
            id="demo3-circle-2"
            d="M382,700.5A318.5,318.5 0 1 11019,700.5A318.5,318.5 0 1 1382,700.5"
          />
          <path
            id="demo3-circle-3"
            d="M487,700.5A213.5,213.5 0 1 1914,700.5A213.5,213.5 0 1 1487,700.5"
          />
          <path
            id="demo3-circle-4"
            d="M567.5,700.5A133,133 0 1 1833.5,700.5A133,133 0 1 1567.5,700.5"
          />
        </defs>

        <text
          className="circles__text uppercase fill-[#241A11]"
          style={{
            fontSize: '72px',
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 700,
          }}
        >
          <textPath href="#demo3-circle-1" textLength="2760" lengthAdjust="spacing">
            THE SUMAN EDITION · BANGALORE · PRESS ·
          </textPath>
        </text>

        <text
          className="circles__text uppercase fill-[#241A11]"
          style={{
            fontSize: '54px',
            fontFamily: 'Playfair Display, Georgia, serif',
            fontWeight: 600,
          }}
        >
          <textPath href="#demo3-circle-2" textLength="1940" lengthAdjust="spacing">
            WEBSITES · GOOGLE ADS · SOCIAL MEDIA ·
          </textPath>
        </text>

        <text
          className="circles__text uppercase fill-[#8C2318]"
          style={{
            fontSize: '40px',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontWeight: 600,
          }}
        >
          <textPath href="#demo3-circle-3" textLength="1290" lengthAdjust="spacing">
            BUILT FOR LOCAL BUSINESSES ·
          </textPath>
        </text>

        <text
          className="circles__text uppercase fill-[#241A11]"
          style={{
            fontSize: '28px',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 500,
          }}
        >
          <textPath href="#demo3-circle-4" textLength="800" lengthAdjust="spacing">
            LIVE ARCHIVE · 2026 ·
          </textPath>
        </text>
      </svg>

      {/* Center Circular Enter Control positioned via calc (zero CSS translate conflict with GSAP) */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <button
          ref={enterBtnRef}
          type="button"
          onClick={triggerEnter}
          onMouseEnter={handleEnterMouseEnter}
          onMouseLeave={handleEnterMouseLeave}
          className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-full pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#221810]"
        >
          <div
            ref={enterBgRef}
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#C9B388] border border-[#221810]/30 shadow-[0_8px_28px_rgba(34,24,16,0.18)]"
          />
          <span className="relative font-editorial font-bold text-sm sm:text-base tracking-wider uppercase text-[#221810]">
            Enter
          </span>
        </button>
      </div>

      {/* Immediate top-right Skip affordance */}
      <button
        type="button"
        onClick={finish}
        className="fixed top-5 right-6 z-10 px-3.5 py-1.5 text-xs font-folio uppercase tracking-[0.16em] text-[#221810] border border-[#221810]/35 bg-[#EFE2C5]/75 hover:bg-[#221810] hover:text-[#EFE2C5] transition-colors rounded-sm"
      >
        Skip
      </button>
    </div>
  );
};
