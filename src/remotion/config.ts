// Mobile-optimized vertical (9:16) for viral sharing
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;
// ~1 minute
export const DURATION_FRAMES = FPS * 60;

// Timeline (in frames)
export const HOOK_END = FPS * 10;           // 0-10s hook
export const FEATURES_END = FPS * 35;       // 10-35s features
export const BENEFITS_END = FPS * 48;       // 35-48s benefits
export const CTA_END = DURATION_FRAMES;     // 48-60s CTA

// Brand (from website)
export const BRAND = {
  green: '#3a7d5c',
  greenLight: '#5bbd8a',
  bg: '#fafaf8',
  ink: '#0f0f0f',
  white: '#ffffff',
};
