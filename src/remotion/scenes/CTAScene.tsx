import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { BENEFITS_END, DURATION_FRAMES, BRAND } from '../config';

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneStart = BENEFITS_END;
  const duration = DURATION_FRAMES - BENEFITS_END;
  const localFrame = frame - sceneStart;

  const titleOpacity = spring({ frame: localFrame, fps, config: { damping: 14 } });
  const titleY = interpolate(localFrame, [0, 25], [50, 0], { extrapolateRight: 'clamp' });
  const subOpacity = interpolate(localFrame, [15, 40], [0, 1], { extrapolateRight: 'clamp' });
  const ctaOpacity = spring({ frame: localFrame - 35, fps, config: { damping: 12 } });
  const ctaScale = spring({ frame: localFrame - 35, fps, config: { damping: 14 } });
  const pulse = 1 + Math.sin(localFrame * 0.15) * 0.03;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #e8f5ee 0%, #0f0f0f 40%, #0a0a0a 100%)`,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 48,
      }}
    >
      <div style={{ textAlign: 'center', zIndex: 2 }}>
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 42,
            fontWeight: 800,
            color: BRAND.white,
            lineHeight: 1.2,
            marginBottom: 20,
          }}
        >
          Your site. Documented from above.
        </div>
        <div
          style={{
            opacity: subOpacity,
            fontSize: 22,
            color: 'rgba(255,255,255,0.8)',
            marginBottom: 48,
          }}
        >
          Cape Town · 48-hour delivery · LiDAR precision
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale * pulse})`,
          }}
        >
          <a
            href="https://terrascopeaerial.com"
            style={{
              display: 'inline-block',
              padding: '24px 56px',
              background: BRAND.green,
              color: BRAND.white,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textDecoration: 'none',
              border: `3px solid ${BRAND.green}`,
            }}
          >
            VISIT TERRASCOPEAERIAL.COM
          </a>
        </div>

        <div
          style={{
            marginTop: 32,
            opacity: subOpacity,
            fontSize: 16,
            color: BRAND.greenLight,
          }}
        >
          Get a quote · 079 664 3002
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, ${BRAND.green}, transparent)`,
          opacity: interpolate(localFrame, [0, duration], [0, 0.8], {
            extrapolateRight: 'clamp',
          }),
        }}
      />
    </AbsoluteFill>
  );
};
