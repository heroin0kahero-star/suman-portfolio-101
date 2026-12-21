import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

interface CursorRingState {
  el: SVGSVGElement | null;
  inner: SVGCircleElement | null;
  amt: number;
  baseRadius: number;
  radiusOnEnter: number;
  txPrev: number;
  txCurr: number;
  tyPrev: number;
  tyCurr: number;
  rPrev: number;
  rCurr: number;
  oPrev: number;
  oCurr: number;
  halfW: number;
  halfH: number;
}

/**
 * Faithful adaptation of Codrops Sketches 013 (custom-cursor-filter):
 * Two concentric SVG stroke circles with independent lerp damping (0.15 & 0.10),
 * expanding smoothly on hover with GSAP feTurbulence + feDisplacementMap warp,
 * rendered with subtle difference blend contrast across dark walnut and light parchment.
 */
export const InteractiveInkCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const svgPrimaryRef = useRef<SVGSVGElement | null>(null);
  const circlePrimaryRef = useRef<SVGCircleElement | null>(null);
  const svgSecondaryRef = useRef<SVGSVGElement | null>(null);
  const circleSecondaryRef = useRef<SVGCircleElement | null>(null);
  const feTurbRef = useRef<SVGFETurbulenceElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (finePointer && !reducedMotion) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('ink-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let rafId = 0;
    let started = false;

    const createRingState = (
      el: SVGSVGElement | null,
      inner: SVGCircleElement | null,
      amt: number
    ): CursorRingState => {
      const bounds = el ? el.getBoundingClientRect() : { width: 120, height: 120 };
      return {
        el,
        inner,
        amt,
        baseRadius: 20,
        radiusOnEnter: 50,
        txPrev: 0,
        txCurr: 0,
        tyPrev: 0,
        tyCurr: 0,
        rPrev: 20,
        rCurr: 20,
        oPrev: 0,
        oCurr: 1,
        halfW: bounds.width / 2 || 60,
        halfH: bounds.height / 2 || 60,
      };
    };

    const rings: CursorRingState[] = [
      createRingState(svgPrimaryRef.current, circlePrimaryRef.current, 0.15),
      createRingState(svgSecondaryRef.current, circleSecondaryRef.current, 0.1),
    ];

    const primitiveValues = { turbulence: 0 };

    // Sketch 013 GSAP turbulence warp timeline triggered on hover entry
    const filterTimeline = gsap
      .timeline({
        paused: true,
        onStart: () => {
          rings.forEach((ring) => {
            if (ring.inner) ring.inner.style.filter = 'url(#cursor-filter)';
          });
        },
        onUpdate: () => {
          if (feTurbRef.current) {
            feTurbRef.current.setAttribute(
              'baseFrequency',
              String(primitiveValues.turbulence)
            );
          }
        },
        onComplete: () => {
          rings.forEach((ring) => {
            if (ring.inner) ring.inner.style.filter = 'none';
          });
        },
      })
      .to(primitiveValues, {
        duration: 1,
        ease: 'expo.out',
        startAt: { turbulence: 0.35 },
        turbulence: 0,
      });

    const renderLoop = () => {
      for (const ring of rings) {
        ring.txCurr = mouseX - ring.halfW;
        ring.tyCurr = mouseY - ring.halfH;

        ring.txPrev = lerp(ring.txPrev, ring.txCurr, ring.amt);
        ring.tyPrev = lerp(ring.tyPrev, ring.tyCurr, ring.amt);
        ring.rPrev = lerp(ring.rPrev, ring.rCurr, ring.amt);
        ring.oPrev = lerp(ring.oPrev, ring.oCurr, ring.amt);

        if (ring.el) {
          ring.el.style.transform = `translate3d(${ring.txPrev}px, ${ring.tyPrev}px, 0)`;
          ring.el.style.opacity = String(ring.oPrev);
        }
        if (ring.inner) {
          ring.inner.setAttribute('r', String(ring.rPrev));
        }
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const onMouseMove = (ev: MouseEvent) => {
      mouseX = ev.clientX;
      mouseY = ev.clientY;
      if (!started) {
        started = true;
        for (const ring of rings) {
          ring.txPrev = ring.txCurr = mouseX - ring.halfW;
          ring.tyPrev = ring.tyCurr = mouseY - ring.halfH;
          ring.oPrev = ring.oCurr = 1;
          if (ring.el) ring.el.style.opacity = '1';
        }
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    let activeHoverEl: Element | null = null;
    const interactiveSelector = 'a, button, [role="button"], [data-cursor]';

    const onMouseOver = (ev: MouseEvent) => {
      const target = ev.target as Element | null;
      const match = target?.closest(interactiveSelector) ?? null;
      if (match && match !== activeHoverEl) {
        activeHoverEl = match;
        for (const ring of rings) {
          ring.rCurr = ring.radiusOnEnter;
          ring.oCurr = 1;
        }
        filterTimeline.restart();
      }
    };

    const onMouseOut = (ev: MouseEvent) => {
      if (!activeHoverEl) return;
      const related = ev.relatedTarget as Element | null;
      if (!related || !activeHoverEl.contains(related)) {
        const nextMatch = related?.closest(interactiveSelector) ?? null;
        if (!nextMatch) {
          activeHoverEl = null;
          for (const ring of rings) {
            ring.rCurr = ring.baseRadius;
            ring.oCurr = 1;
          }
          filterTimeline.progress(1).kill();
        } else {
          activeHoverEl = nextMatch;
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      document.documentElement.classList.remove('ink-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      window.cancelAnimationFrame(rafId);
      filterTimeline.kill();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[70]"
      style={{ mixBlendMode: 'difference' }}
    >
      {/* Primary Sketch 013 SVG Cursor Ring (amt: 0.15) with #cursor-filter */}
      <svg
        ref={svgPrimaryRef}
        className="fixed top-0 left-0 pointer-events-none opacity-0"
        width="120"
        height="120"
        viewBox="0 0 120 120"
      >
        <defs>
          <filter
            id="cursor-filter"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              ref={feTurbRef}
              type="fractalNoise"
              baseFrequency="0"
              numOctaves="1"
              result="warp"
            />
            <feDisplacementMap
              xChannelSelector="R"
              yChannelSelector="G"
              scale="30"
              in="SourceGraphic"
            />
          </filter>
        </defs>
        <circle
          ref={circlePrimaryRef}
          cx="60"
          cy="60"
          r="20"
          fill="none"
          stroke="#EFE2C5"
          strokeWidth="1.25"
        />
      </svg>

      {/* Secondary Trailing Sketch 013 SVG Cursor Ring (amt: 0.10) */}
      <svg
        ref={svgSecondaryRef}
        className="fixed top-0 left-0 pointer-events-none opacity-0"
        width="120"
        height="120"
        viewBox="0 0 120 120"
      >
        <circle
          ref={circleSecondaryRef}
          cx="60"
          cy="60"
          r="20"
          fill="none"
          stroke="#EFE2C5"
          strokeWidth="1"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  );
};
