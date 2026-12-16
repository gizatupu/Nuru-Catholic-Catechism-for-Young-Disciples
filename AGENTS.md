# Repository notes

Nuru is an offline Catholic catechism app (React 19 + Vite 8, HashRouter) packaged with Capacitor 7.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build into `dist/` (base `./`, required for the Android WebView)
- `npx cap sync android` — copy `dist/` into the Android shell
- `cd android && ./gradlew assembleRelease` — signed APK (JDK 21, Android SDK 35, `android/local.properties` must point at the SDK)

## Conventions

- Content lives in `src/data/*` as plain objects; keep CCC references on every lesson.
- `src/components/Art.jsx` holds every illustration as an inline SVG scene, keyed by name. Scenes are
  drawn in a 320×200 viewBox and rendered with `preserveAspectRatio="xMidYMax slice"`, so keep the
  ground near y=200 and important subjects away from the top edge.
- `.art-banner` is the standard wrapper for wide illustrations (16:9, capped at 300px).
- `src/components/Ink.jsx` is the line-art system (Vallotton style: ink strokes, paper `#fdfaf3`, no
  fills, no faces). Scenes are composed from primitives (`Person`, `Tree`, `Boat`, `Sheep`, `Angel`…)
  in a 320×200 viewBox with `meet`, so nothing is cropped. Use `.ink-banner` for a wide plate and
  `src/lib/inkMap.js` to map a colour scene name onto an ink scene.
- Bible story content lives in `src/data/storiesOld.js`, `storiesNew.js`, `storiesParables.js` and is
  aggregated in `src/data/stories.js`. Each entry needs `id, title, ref, era, art, summary, tell[],
  little, deep, verse, wonder` and an optional `lesson` id that exists in `src/data/level*.js`.
- Progress/XP/badges are stored in `localStorage` through `src/lib/store.jsx`.
