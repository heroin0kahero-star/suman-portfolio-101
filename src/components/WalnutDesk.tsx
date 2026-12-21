import React, { useMemo } from 'react';
import { getWalnutDeskTextureUrl } from '../utils/proceduralTextures';

interface WalnutDeskProps {
  ambientWarmth: string;
  glowX: string;
  glowY: string;
}

export const WalnutDesk: React.FC<WalnutDeskProps> = ({
  ambientWarmth,
  glowX,
  glowY,
}) => {
  const walnutUrl = useMemo(() => getWalnutDeskTextureUrl(), []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ backgroundColor: '#21140D' }}
    >
      {/* Procedural dark walnut wood grain surface */}
      <div
        className="absolute inset-0 opacity-95"
        style={{
          backgroundImage: walnutUrl ? `url("${walnutUrl}")` : undefined,
          backgroundSize: '640px 640px',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* BackgroundShift Demo 3 inspired directional studio lamp shift */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(ellipse 68% 58% at ${glowX} ${glowY}, ${ambientWarmth} 0%, rgba(33, 20, 13, 0.12) 48%, rgba(14, 8, 5, 0.72) 100%)`,
        }}
      />

      {/* Subtle outer desk vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 45%, rgba(11, 6, 3, 0.65) 100%)',
        }}
      />
    </div>
  );
};
