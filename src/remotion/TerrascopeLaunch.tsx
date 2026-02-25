import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { DURATION_FRAMES, HOOK_END, FEATURES_END, BENEFITS_END, BRAND } from './config';
import { HookScene } from './scenes/HookScene';
import { FeaturesScene } from './scenes/FeaturesScene';
import { BenefitsScene } from './scenes/BenefitsScene';
import { CTAScene } from './scenes/CTAScene';

export const TerrascopeLaunch: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: BRAND.bg, fontFamily: 'system-ui, sans-serif' }}>
      {/* Optional: add background music from public/audio/background.mp3 */}
      {/* <Audio src={staticFile('audio/background.mp3')} volume={0.4} /> */}

      <Sequence from={0} durationInFrames={HOOK_END}>
        <HookScene />
      </Sequence>
      <Sequence from={HOOK_END} durationInFrames={FEATURES_END - HOOK_END}>
        <FeaturesScene />
      </Sequence>
      <Sequence from={FEATURES_END} durationInFrames={BENEFITS_END - FEATURES_END}>
        <BenefitsScene />
      </Sequence>
      <Sequence from={BENEFITS_END} durationInFrames={DURATION_FRAMES - BENEFITS_END}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
