import React from 'react';

interface FiligreeFrameProps {
  children: React.ReactNode;
  className?: string;
}

const CornerFiligree: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src="/ornaments/corner.webp"
    alt=""
    width={416}
    height={420}
    aria-hidden="true"
    draggable={false}
    className={`victorian-ink-ornament w-[calc(52*var(--u))] h-[calc(53*var(--u))] sm:w-[calc(66*var(--u))] sm:h-[calc(67*var(--u))] opacity-88 ${className}`}
  />
);

const MiniCrestRule: React.FC<{ edge: 'top' | 'bottom' }> = ({ edge }) => {
  const isBottom = edge === 'bottom';

  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none select-none"
      style={{
        [edge]: 'var(--fc-off)',
        left: 'calc(var(--fc-size) - 4px)',
        right: 'calc(var(--fc-size) - 4px)',
        height: 0,
      }}
    >
      {/* Outer 1.5px rule aligned exact to corner stem */}
      <div className="absolute inset-x-0 flex items-center" style={{ [edge]: 0 }}>
        <span
          className="h-[1.5px] flex-1"
          style={{
            background: 'linear-gradient(90deg, rgba(34,22,13,0.75) 60%, rgba(34,22,13,0.18) 100%)',
          }}
        />
        <span className="w-[calc(78*var(--u))] sm:w-[calc(100*var(--u))] shrink-0" />
        <span
          className="h-[1.5px] flex-1"
          style={{
            background: 'linear-gradient(270deg, rgba(34,22,13,0.75) 60%, rgba(34,22,13,0.18) 100%)',
          }}
        />
      </div>

      {/* Inner 0.5px hairline inset 5px */}
      <div className="absolute inset-x-0 flex items-center" style={{ [edge]: '5px' }}>
        <span
          className="h-[0.5px] flex-1"
          style={{
            background: 'linear-gradient(90deg, rgba(34,22,13,0.48) 60%, transparent 100%)',
          }}
        />
        <span className="w-[calc(82*var(--u))] sm:w-[calc(104*var(--u))] shrink-0" />
        <span
          className="h-[0.5px] flex-1"
          style={{
            background: 'linear-gradient(270deg, rgba(34,22,13,0.48) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Centered miniature fleuron straddling the rule */}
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
          className="victorian-ink-ornament w-[calc(76*var(--u))] h-[calc(22*var(--u))] sm:w-[calc(96*var(--u))] sm:h-[calc(28*var(--u))] opacity-88"
        />
      </div>
    </div>
  );
};

export const FiligreeFrame: React.FC<FiligreeFrameProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`relative p-6 sm:p-8 [--fc-size:calc(52*var(--u))] [--fc-off:5.2px] sm:[--fc-size:calc(66*var(--u))] sm:[--fc-off:6.6px] ${className}`}
    >
      {/* Four symmetrical Victorian ink corners */}
      <CornerFiligree className="absolute top-0 left-0" />
      <CornerFiligree className="absolute top-0 right-0 scale-x-[-1]" />
      <CornerFiligree className="absolute bottom-0 left-0 scale-y-[-1]" />
      <CornerFiligree className="absolute bottom-0 right-0 scale-[-1]" />

      {/* Top & bottom center filigree rules + fleuron crest */}
      <MiniCrestRule edge="top" />
      <MiniCrestRule edge="bottom" />

      {/* Left & right double hairline rules matching corner arm stems */}
      <span
        aria-hidden="true"
        className="absolute w-[1.5px] bg-[#22160D]/72 pointer-events-none"
        style={{
          left: 'var(--fc-off)',
          top: 'calc(var(--fc-size) - 4px)',
          bottom: 'calc(var(--fc-size) - 4px)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute w-[0.5px] bg-[#22160D]/48 pointer-events-none"
        style={{
          left: 'calc(var(--fc-off) + 5px)',
          top: 'calc(var(--fc-size) - 1px)',
          bottom: 'calc(var(--fc-size) - 1px)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute w-[1.5px] bg-[#22160D]/72 pointer-events-none"
        style={{
          right: 'var(--fc-off)',
          top: 'calc(var(--fc-size) - 4px)',
          bottom: 'calc(var(--fc-size) - 4px)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute w-[0.5px] bg-[#22160D]/48 pointer-events-none"
        style={{
          right: 'calc(var(--fc-off) + 5px)',
          top: 'calc(var(--fc-size) - 1px)',
          bottom: 'calc(var(--fc-size) - 1px)',
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};
