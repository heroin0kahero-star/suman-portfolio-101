import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditionId, EDITIONS } from '../data/editionContent';
import { getSeamlessScrollParchmentUrl } from '../utils/proceduralTextures';
import { WoodenScrollSpindle } from './WoodenScrollSpindle';
import { BaroqueChapterFrame } from './BaroqueChapterFrame';
import { DeskPropsOverlay } from './DeskPropsOverlay';
import { FrontPageSpread } from './spreads/FrontPageSpread';
import { EditorSpread } from './spreads/EditorSpread';
import { IndexSpread } from './spreads/IndexSpread';
import { SelectedWorksSpread } from './spreads/SelectedWorksSpread';
import { PrintingPressSpread } from './spreads/PrintingPressSpread';
import { RateCardSpread } from './spreads/RateCardSpread';
import { ColophonSpread } from './spreads/ColophonSpread';

gsap.registerPlugin(ScrollTrigger);

interface ParchmentScrollStageProps {
  introReady: boolean;
  scrollProgress: number;
  onActiveChapterChange: (id: EditionId) => void;
  onScrollProgressChange: (progress: number) => void;
  onJumpToChapter: (id: EditionId) => void;
}

interface ClosedRevealMetrics {
  startTopY: number;
  startBottomY: number;
  topCenterY: number;
  bottomCenterY: number;
  bodyTop: number;
  bodyBottom: number;
  cylinderH: number;
}

export const ParchmentScrollStage: React.FC<ParchmentScrollStageProps> = ({
  introReady,
  scrollProgress,
  onActiveChapterChange,
  onScrollProgressChange,
  onJumpToChapter,
}) => {
  const parchmentUrl = useMemo(() => getSeamlessScrollParchmentUrl(), []);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const topSpindleRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const bottomSpindleRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<ClosedRevealMetrics | null>(null);
  const hasRevealedRef = useRef(false);

  const measureClosedMetrics = (): ClosedRevealMetrics | null => {
    const topEl = topSpindleRef.current;
    const bottomEl = bottomSpindleRef.current;
    const bodyEl = scrollBodyRef.current;
    if (!topEl || !bottomEl || !bodyEl) return null;

    gsap.set([topEl, bottomEl], { clearProps: 'transform' });
    gsap.set(bodyEl, { clearProps: 'clipPath' });

    const topRect = topEl.getBoundingClientRect();
    const bottomRect = bottomEl.getBoundingClientRect();
    const bodyRect = bodyEl.getBoundingClientRect();

    const cylinderH = Math.max(32, topRect.height - 18);
    const topCenterY = topRect.top + topRect.height / 2;
    const bottomCenterY = bottomRect.top + bottomRect.height / 2;
    const viewportCenterY = window.innerHeight * 0.5;

    const closedTopCenterY = viewportCenterY - cylinderH * 0.48;
    const closedBottomCenterY = viewportCenterY + cylinderH * 0.48;

    return {
      startTopY: closedTopCenterY - topCenterY,
      startBottomY: closedBottomCenterY - bottomCenterY,
      topCenterY,
      bottomCenterY,
      bodyTop: bodyRect.top,
      bodyBottom: bodyRect.bottom,
      cylinderH,
    };
  };

  const applyRevealProgress = (m: ClosedRevealMetrics, p: number) => {
    const topEl = topSpindleRef.current;
    const bottomEl = bottomSpindleRef.current;
    const bodyEl = scrollBodyRef.current;
    if (!topEl || !bottomEl || !bodyEl) return;

    const yTop = m.startTopY * (1 - p);
    const yBottom = m.startBottomY * (1 - p);
    const curTopCenterY = m.topCenterY + yTop;
    const curBottomCenterY = m.bottomCenterY + yBottom;

    const seamTuck = m.cylinderH * 0.48 * (1 - p);
    const visibleTopY = curTopCenterY + seamTuck;
    const visibleBottomY = curBottomCenterY - seamTuck;

    const topClipPx = Math.max(0, visibleTopY - m.bodyTop);
    const bottomClipPx = Math.max(0, m.bodyBottom - visibleBottomY);

    gsap.set(topEl, { y: yTop });
    gsap.set(bottomEl, { y: yBottom });
    gsap.set(bodyEl, {
      clipPath: `inset(${topClipPx.toFixed(1)}px -320px ${bottomClipPx.toFixed(1)}px -320px)`,
    });
  };

  // Pre-position the two spindles closed together at viewport center before the loader exits
  useLayoutEffect(() => {
    if (introReady || hasRevealedRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const syncClosedPose = () => {
      const m = measureClosedMetrics();
      if (!m) return;
      metricsRef.current = m;
      applyRevealProgress(m, 0);
    };

    syncClosedPose();
    window.addEventListener('resize', syncClosedPose);
    return () => window.removeEventListener('resize', syncClosedPose);
  }, [introReady]);

  // Two-spindle opening reveal animation immediately after CircularStampLoader completes
  useEffect(() => {
    if (!introReady || hasRevealedRef.current) return;
    hasRevealedRef.current = true;

    const topEl = topSpindleRef.current;
    const bottomEl = bottomSpindleRef.current;
    const bodyEl = scrollBodyRef.current;
    if (!topEl || !bottomEl || !bodyEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      gsap.set([topEl, bottomEl], { clearProps: 'transform' });
      gsap.set(bodyEl, { clearProps: 'clipPath' });
      return;
    }

    // Re-measure live DOM bounds after fonts/images settle so clip-path never leaves paper peeking
    const m = measureClosedMetrics();
    if (!m) return;
    metricsRef.current = m;
    applyRevealProgress(m, 0);

    const topRollFace = topEl.querySelector('.roll-face');
    const bottomRollFace = bottomEl.querySelector('.roll-face');
    const proxy = { p: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.08,
        onComplete: () => {
          gsap.set([topEl, bottomEl], { clearProps: 'transform' });
          gsap.set(bodyEl, { clearProps: 'clipPath' });
          if (topRollFace) gsap.set(topRollFace, { clearProps: 'backgroundPositionY' });
          if (bottomRollFace) gsap.set(bottomRollFace, { clearProps: 'backgroundPositionY' });
          ScrollTrigger.refresh();
        },
      });

      tl.to(
        proxy,
        {
          p: 1,
          duration: 1.45,
          ease: 'power3.inOut',
          onUpdate: () => applyRevealProgress(m, proxy.p),
        },
        0
      );

      if (topRollFace) {
        tl.fromTo(
          topRollFace,
          { backgroundPositionY: '-160px' },
          { backgroundPositionY: '0px', duration: 1.45, ease: 'power3.inOut' },
          0
        );
      }
      if (bottomRollFace) {
        tl.fromTo(
          bottomRollFace,
          { backgroundPositionY: '160px' },
          { backgroundPositionY: '120px', duration: 1.45, ease: 'power3.inOut' },
          0
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [introReady]);

  // GSAP ScrollTrigger for continuous progress, BackgroundShift active chapter, and subtle unroll reveal
  useEffect(() => {
    if (!stageRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          onScrollProgressChange(self.progress);
        },
      });

      EDITIONS.forEach((ed) => {
        const el = document.getElementById(`chapter-${ed.id}`);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => onActiveChapterChange(ed.id),
          onEnterBack: () => onActiveChapterChange(ed.id),
        });

        if (!reduced && ed.id > 1) {
          gsap.fromTo(
            el,
            { opacity: 0.72, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });
    }, stageRef);

    return () => ctx.revert();
  }, [onActiveChapterChange, onScrollProgressChange]);

  return (
    <main
      ref={stageRef}
      aria-label="The Suman Edition continuous parchment scroll"
      className="relative z-10 pt-4 sm:pt-10 pb-16 px-1 sm:px-6 md:px-10 overflow-x-clip"
    >
      {/* Permanent SVG filter for Victorian ink micro-bleed on parchment ornaments */}
      <svg
        aria-hidden="true"
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      >
        <defs>
          <filter id="ink-bleed" x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              seed="7"
              result="paperGrain"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="paperGrain"
              scale="0.8"
              xChannelSelector="R"
              yChannelSelector="G"
              result="inkEdge"
            />
            <feGaussianBlur in="inkEdge" stdDeviation="0.25" />
          </filter>
        </defs>
      </svg>

      <div className="parchment-scroll-assembly mx-auto flex flex-col items-center">
        {/* Top Turned Wooden Scroll Spindle */}
        <div ref={topSpindleRef} className="relative z-30 w-full flex justify-center">
          <WoodenScrollSpindle
            position="top"
            parchmentUrl={parchmentUrl}
            scrollProgress={scrollProgress}
          />
        </div>

        {/* Continuous Seamless Aged Parchment Scroll Body + Unmasked Straddling Desk Props */}
        <div
          ref={scrollBodyRef}
          className="relative z-20 mx-auto"
          style={{
            width: 'var(--sheet-w)',
            marginTop: 'calc(var(--roll-overlap) * -1)',
            marginBottom: 'calc(var(--roll-overlap) * -1)',
          }}
        >
          <div className="parchment-sheet-shadow relative z-10 w-full !mt-0 !mb-0">
            {/* Slightly wider pale #F4E6C4 raw paper-fibre rim exposed along torn deckled edges */}
            <div
              aria-hidden="true"
              className="parchment-fibre-rim absolute inset-0 pointer-events-none z-0"
            />

          {/* Main aged parchment sheet masked by matching organic deckled SVG edge */}
          <div
            className="parchment-deckled-sheet relative z-10"
            style={{
              backgroundColor: '#E8D2A4',
              backgroundImage: parchmentUrl ? `url("${parchmentUrl}")` : undefined,
              backgroundSize: '100% auto',
              backgroundRepeat: 'repeat-y',
            }}
          >
            {/* Subtle edge burn & lateral parchment curvature */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                boxShadow:
                  'inset 22px 0 30px rgba(72, 42, 14, 0.28), inset -22px 0 30px rgba(72, 42, 14, 0.28)',
              }}
            />

            {/* Top roll ambient-occlusion gradient + 2px light curl line where paper exits top roll */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 pointer-events-none z-30"
              style={{
                top: 'var(--roll-overlap)',
                height: '42px',
                background:
                  'linear-gradient(180deg, rgba(60, 35, 12, 0.45) 0%, rgba(60, 35, 12, 0.14) 48%, transparent 100%)',
              }}
            >
              <div
                className="w-full h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,248,224,0.12) 0%, rgba(255,248,224,0.5) 50%, rgba(255,248,224,0.12) 100%)',
                }}
              />
            </div>

            {/* Mirrored bottom roll ambient-occlusion gradient + 2px light curl line above bottom roll */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 pointer-events-none z-30 flex flex-col justify-end"
              style={{
                bottom: 'var(--roll-overlap)',
                height: '42px',
                background:
                  'linear-gradient(0deg, rgba(60, 35, 12, 0.45) 0%, rgba(60, 35, 12, 0.14) 48%, transparent 100%)',
              }}
            >
              <div
                className="w-full h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,248,224,0.12) 0%, rgba(255,248,224,0.46) 50%, rgba(255,248,224,0.12) 100%)',
                }}
              />
            </div>

            {/* Chapters 01 through 07 flowing seamlessly in one parchment scroll */}
            <div className="relative z-20">
              <BaroqueChapterFrame id="chapter-1" isFirstChapter>
                <FrontPageSpread
                  onNavigateEdition={onJumpToChapter}
                  introReady={introReady}
                />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-2">
                <EditorSpread onNavigateEdition={onJumpToChapter} />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-3">
                <IndexSpread onNavigateEdition={onJumpToChapter} />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-4">
                <SelectedWorksSpread onNavigateEdition={onJumpToChapter} />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-5">
                <PrintingPressSpread onNavigateEdition={onJumpToChapter} />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-6">
                <RateCardSpread onNavigateEdition={onJumpToChapter} />
              </BaroqueChapterFrame>

              <BaroqueChapterFrame id="chapter-7" showBottomDivider={false} isLastChapter>
                <ColophonSpread
                  onNavigateEdition={onJumpToChapter}
                  onToggleOverview={() => onJumpToChapter(1)}
                />
              </BaroqueChapterFrame>
            </div>
          </div>
          </div>

          <DeskPropsOverlay sheetContainerRef={scrollBodyRef} />
        </div>

        {/* Bottom Unrolling Wooden Scroll Spindle (sticky at viewport bottom until end of scroll) */}
        <div
          ref={bottomSpindleRef}
          className="sticky bottom-1 sm:bottom-2 z-30 w-full flex justify-center"
        >
          <WoodenScrollSpindle
            position="bottom"
            parchmentUrl={parchmentUrl}
            scrollProgress={scrollProgress}
          />
        </div>
      </div>
    </main>
  );
};
