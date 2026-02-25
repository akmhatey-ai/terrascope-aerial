import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { HOOK_END, BRAND } from '../config';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = HOOK_END;

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 25], [80, 0], { extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subY = interpolate(frame, [15, 45], [40, 0], { extrapolateRight: 'clamp' });
  const punchOpacity = spring({ frame: frame - 40, fps, config: { damping: 14, mass: 0.8 } });
  const punchScale = spring({ frame: frame - 40, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #0a0a0a 0%, #1a2a1a 50%, ${BRAND.bg} 100%)`,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
      }}
    >
      {/* Particle accents */}
      {[...Array(12)].map((_, i) => {
        const seed = (i * 17) % duration;
        const x = (i * 73) % 100 - 50;
        const opacity = interpolate(
          frame,
          [seed, seed + 15],
          [0, 0.3],
          { extrapolateRight: 'clamp' }
        );
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: BRAND.greenLight,
              left: `calc(50% + ${x * 8}px)`,
              top: `calc(50% + ${(i % 5 - 2) * 120}px)`,
              opacity,
              transform: `scale(${opacity})`,
            }}
          />
        );
      })}

      <div style={{ textAlign: 'center', maxWidth: 900, position: 'relative', zIndex: 2 }}>
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontFamily: 'system-ui, sans-serif',
            fontSize: 42,
            fontWeight: 800,
            color: BRAND.white,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            marginBottom: 24,
          }}
        >
          Construction sites change every week.
        </div>
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            fontSize: 28,
            fontWeight: 400,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.4,
            marginBottom: 48,
          }}
        >
          Documentation shouldn't.
        </div>
        <div
          style={{
            opacity: punchOpacity,
            transform: `scale(${punchScale})`,
            display: 'inline-block',
            padding: '16px 32px',
            border: `2px solid ${BRAND.greenLight}`,
            color: BRAND.greenLight,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '0.1em',
          }}
        >
          TERRASCOPE AERIAL
        </div>
      </div>
    </AbsoluteFill>
  );
};
