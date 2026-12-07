# DEVLOG_POSTMORTEM.md — Khang's Learning Universe

## `[ERR-01] Multi-Column Scrollable Legacy Layout Overflowed 16:9 Embedded Iframes`
- **Visual Symptom / What Broke:** The original `App.tsx` used a 4255-line vertically scrolling dashboard with a left sidebar and tall multi-card grids, causing scrollbars and clipped content inside 16:9 portfolio iframes.
- **Why It Happened:** Early prototype accumulated 8 tabs stacked with full-list grids instead of a focused 1-card-at-a-time HUD.
- **Human Architectural Fix:** Redesigned `App.tsx` into a `h-screen w-screen overflow-hidden flex flex-col` 2027 Game-HUD with a `40fr / 60fr` split: `KokoroStage` on the left 40% and a Bento Box + Carousel (`< Prev / 1 / N / Next >`) on the right 60%, anchored by a fixed Below-Menu On-Hover Guide Zone (`>= 14px`).
- **Devlog Video Hook / B-Roll Note:** Split-screen before/after showing the old scrolling dashboard vs. the new 16:9 Kokoro Game-HUD with live 2-line gold karaoke subtitles.
