# PROJECT_MANIFEST.md — Khang's Learning Universe (2027 Ecosystem Game-HUD)

## File Tree & Responsibilities
- `src/App.tsx` (1040 lines): 16:9 zero-scrollbar 40/60 Game-HUD with Bento Box + Carousel navigation across 8 modes (`map`, `vocab`, `grammar`, `lab`, `creative`, `buddy`, `simulation`, `shop`), `[P]` Dev Sandbox, `[F10]` portfolio exit listener, and Below-Menu On-Hover Guide Zone.
- `src/components/KokoroStage.tsx` (365 lines): Context-aware Kokoro stick-figure SVG renderer (`drawHero` with full female hair crown & side-locks, `preserveAspectRatio="xMidYMid meet"`), `renderMoodOverlay`, 6 universe/planet scenes (`orbit`, `grammar`, `vocab`, `listening`, `speaking`, `reading`), and `speakBalancedText` 2-line gold karaoke subtitle engine.
- `src/components/BubblePopGame.tsx` (363 lines): Cosmic Word Builder mini-game for energy recharge.
- `src/components/SoundHelper.ts` (86 lines): Web Audio API procedural synth effects.
- `src/data.ts` (336 lines): 18-Unit Oxford Discover 1 vocabulary deck, Grammar Detective questions, and STEM Lab experiments.
- `src/types.ts` (51 lines): TypeScript interfaces for progress, vocab, grammar, lab, and chat.
- `src/index.css` (253 lines): Tailwind v4 theme, dark/light overrides, zero-scrollbar root rules, and 60fps Kokoro SVG animations.

## Asset vs. Procedural Rendering Matrix
| Entity / Element | Rendering Pipeline | Status |
|---|---|---|
| Kokoro & Buddy Characters | Procedural SVG (`drawHero` in `KokoroStage.tsx`) | Active (female crown + side-locks, `xMidYMid meet`) |
| Universe / Planet Backdrops | Procedural SVG (`orbit`, `grammar`, `vocab`, `listening`, `speaking`, `reading`) | Active |
| Karaoke Subtitles | DOM Overlay (`speakBalancedText` 2-line balanced splitter) | Active |
| Audio FX | Web Audio API (`SoundHelper.ts`) + Web Speech API | Active |

## Open Bugs & Softlock Tracker
- None open.

## Build History
- **2026-12-07:** Upgraded to 2027 Ecosystem Game-HUD standard with `KokoroStage.tsx`, 40/60 split layout, zero-scrollbar Bento + Carousel UI, and deployed to Cloudflare Pages. `npx tsc --noEmit` and `npm run build` passed with 0 errors.
