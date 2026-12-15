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
- Progress/XP/badges are stored in `localStorage` through `src/lib/store.jsx`.
