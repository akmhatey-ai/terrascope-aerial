import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { FEATURES_END, HOOK_END, BRAND } from '../config';

const FEATURES = [
  { label: '48-Hour delivery', value: '48H' },
  { label: '4K resolution', value: '4K' },
  { label: 'LiDAR accuracy', value: '2cm' },
  { label: '8+ years', value: '8+' },
];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneStart = HOOK_END;
  const duration = FEATURES_END - HOOK_END;
  const localFrame = frame - sceneStart;

  const titleOpacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(localFrame, [0, 20], [60, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        padding: 48,
        justifyContent: 'flex-start',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: 'center',
          marginBottom: 48,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: BRAND.green,
            marginBottom: 12,
          }}
        >
          WHAT WE DELIVER
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            color: BRAND.ink,
            lineHeight: 1.15,
            maxWidth: 700,
          }}
        >
          Survey-grade deliverables
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          width: '100%',
          maxWidth: 600,
        }}
      >
        {FEATURES.map((item, i) => {
          const stagger = 20 + i * 35;
          const opacity = interpolate(
            localFrame,
            [stagger, stagger + 25],
            [0, 1],
            { extrapolateRight: 'clamp' }
          );
          const x = spring({
            frame: localFrame - stagger,
            fps,
            config: { damping: 14 },
          });
          const scale = spring({
            frame: localFrame - stagger,
            fps,
            config: { damping: 12 },
          });
          return (
            <div
              key={item.value}
              style={{
                opacity,
                transform: `translateX(${(1 - x) * -80}px) scale(${scale})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 32px',
                background: BRAND.white,
                borderRadius: 0,
                borderLeft: `4px solid ${BRAND.green}`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: BRAND.green,
                  fontFamily: 'system-ui, sans-serif',
                }}
              >
                {item.value}
              </span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 500,
                  color: BRAND.ink,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 'auto',
          paddingBottom: 60,
          opacity: interpolate(localFrame, [duration - 50, duration - 20], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          fontSize: 18,
          color: BRAND.green,
          fontWeight: 600,
          letterSpacing: '0.08em',
        }}
      >
        Progress · Orthomosaic · LiDAR · DTM · Thermal · Retainers
      </div>
    </AbsoluteFill>
  );
};
