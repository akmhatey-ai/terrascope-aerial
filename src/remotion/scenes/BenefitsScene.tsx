import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { BENEFITS_END, FEATURES_END, BRAND } from '../config';

export const BenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneStart = FEATURES_END;
  const duration = BENEFITS_END - FEATURES_END;
  const localFrame = frame - sceneStart;

  const bgOpacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const blockOpacity = interpolate(localFrame, [25, 45], [0, 1], { extrapolateRight: 'clamp' });
  const blockY = interpolate(localFrame, [25, 50], [40, 0], { extrapolateRight: 'clamp' });
  const stripOpacity = interpolate(localFrame, [duration - 40, duration - 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${BRAND.bg} 0%, #e8f5ee 100%)`,
        padding: 48,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          opacity: blockOpacity,
          transform: `translateY(${blockY}px)`,
          textAlign: 'center',
          maxWidth: 700,
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: '0.15em',
            color: BRAND.green,
            marginBottom: 16,
          }}
        >
          BUILT FOR CONSTRUCTION
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: BRAND.ink,
            lineHeight: 1.25,
            marginBottom: 32,
          }}
        >
          Not photography.
        </div>
        <div
          style={{
            fontSize: 20,
            color: '#555',
            lineHeight: 1.6,
            marginBottom: 40,
          }}
        >
          SACAA licensed. Fully insured. Own ROC.
          <br />
          Cape Town based. DJI Matrice 300 + LiDAR L2.
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: 32,
          right: 32,
          padding: '20px 24px',
          background: BRAND.greenLight,
          opacity: stripOpacity,
          textAlign: 'center',
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: '0.12em',
          color: BRAND.green,
        }}
      >
        Trusted by developers, contractors & civil engineers
      </div>
    </AbsoluteFill>
  );
};
