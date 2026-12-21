import { useCallback, useState } from 'react';
import { EDITIONS, EditionId } from './data/editionContent';
import { WalnutDesk } from './components/WalnutDesk';
import { CircularStampLoader } from './components/CircularStampLoader';
import { ParchmentScrollStage } from './components/ParchmentScrollStage';
import { InteractiveInkCursor } from './components/InteractiveInkCursor';
import { SecondSiteButton } from './components/SecondSiteButton';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeEdition, setActiveEdition] = useState<EditionId>(1);
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeMeta = EDITIONS.find((e) => e.id === activeEdition) ?? EDITIONS[0];

  const handleJumpToChapter = useCallback((id: EditionId) => {
    setActiveEdition(id);
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#21140D] text-[#1E1610]">
      {/* Cross-browser accessible SVG gooey filter defs */}
      <svg
        aria-hidden="true"
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      >
        <defs>
          <filter id="goo-ink-cursor">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Fixed Procedural Dark Walnut Desk Backdrop shifting softly per scrolled chapter */}
      <WalnutDesk
        ambientWarmth={activeMeta.ambientShift.warmth}
        glowX={activeMeta.ambientShift.glowX}
        glowY={activeMeta.ambientShift.glowY}
      />

      {/* Desktop-only Interactive Gooey Ink Cursor + Fading Fountain Trail */}
      <InteractiveInkCursor />

      {/* Circular Masthead Stamp Opening Sequence */}
      {!introDone && <CircularStampLoader onComplete={() => setIntroDone(true)} />}

      {/* Continuous Unrolling Old-Paper Scroll */}
      <ParchmentScrollStage
        introReady={introDone}
        scrollProgress={scrollProgress}
        onActiveChapterChange={setActiveEdition}
        onScrollProgressChange={setScrollProgress}
        onJumpToChapter={handleJumpToChapter}
      />

      {introDone && (
        <div className="fixed z-[60] right-4 bottom-7 sm:right-6 sm:bottom-9 pb-[env(safe-area-inset-bottom)]">
          <SecondSiteButton variant="pill" />
        </div>
      )}
    </div>
  );
}
