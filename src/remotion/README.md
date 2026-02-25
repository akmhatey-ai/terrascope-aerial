# Terrascope Aerial — Remotion video

Mobile-optimized vertical (9:16) launch video, ~1 minute, 30fps.

## Scripts

- **Preview:** `npm run start` — opens Remotion Studio
- **Render MP4:** `npm run render` — writes `out/terrascope-launch.mp4`

## Requirements

- **Node** 18+
- **FFmpeg** — required for rendering. Install:
  - Windows: `winget install FFmpeg` or [ffmpeg.org](https://ffmpeg.org)
  - Mac: `brew install ffmpeg`

## Structure

- `index.ts` — entry (registerRoot)
- `Root.tsx` — registers composition
- `TerrascopeLaunch.tsx` — main composition, sequences scenes
- `config.ts` — dimensions (1080×1920), FPS, timeline, brand colors
- `scenes/` — HookScene, FeaturesScene, BenefitsScene, CTAScene

## Timeline (approx.)

| 0–10s   | Hook (problem + brand)   |
| 10–35s  | Features (48H, 4K, LiDAR, 8+) |
| 35–48s  | Benefits / credentials   |
| 48–60s  | CTA (visit site, phone)  |

## Adding audio

1. Add `public/audio/background.mp3` (royalty-free music).
2. In `TerrascopeLaunch.tsx` uncomment and add:
   ```tsx
   import { Audio, staticFile } from 'remotion';
   <Audio src={staticFile('audio/background.mp3')} volume={0.4} />
   ```
3. For voiceover, add another `<Audio>` or use Remotion’s `delay`/sequence for sync.

## Editing

- Change copy in each scene file under `src/remotion/scenes/`.
- Adjust timing in `config.ts` (e.g. `HOOK_END`, `FEATURES_END`).
- Brand colors in `config.ts` (`BRAND`).
