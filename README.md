# Nuru — Catholic Catechism for Young Disciples

An offline-first catechism app for children and teenagers aged 8–18, built with React 19 + Vite and
packaged for Android with Capacitor.

## What is inside

| Section | What it does |
| --- | --- |
| **Six levels** (Little Lights → Apostles in Training) | 30 lessons, five per level, matched to age bands. Every lesson has a story, the Church's teaching (with CCC references), Scripture, real-life application, Q&A and a quiz. |
| **Liturgical calendar** | Seasons with their colours, the three-year Sunday cycle (Year A · Matthew, Year B · Mark, Year C · Luke), and 61 celebrations with Gospel references. The current year and season are detected automatically. |
| **Bible stories** | 81 stories and parables — 26 Old Testament, 28 New Testament, 27 parables — each with a retelling for children, a one-line version for the youngest, a "go deeper" note for teenagers and adults, a key verse, a question to wonder about, and an ink illustration in the style of Annie Vallotton. |
| **Community** | Jumuiya (small Christian community), CMA, CWA and the works of mercy, each with charism, practice, Q&A and a "try this" step. |
| **Prayers** | Daily prayers, the Creed and Acts, devotions, jumuiya and national prayers, Kiswahili prayers, the Rosary with all twenty mysteries, and the Stations of the Cross. |
| **Gamification** | XP and ranks, day streaks, 18 badges (including Story Scholar and Keeper of Stories), a daily challenge, lesson quizzes with instant feedback, confetti and toasts. |
| **My Walk** | Progress, badges, saved verses, level switching, name change and reset. |

All content is bundled — no network needed after install.

Illustrations are hand-drawn SVG line art (`src/components/Ink.jsx`): black ink on warm paper, round heads,
no faces, generous white space — the visual language of Annie Vallotton's Bible drawings.

## Run the web app

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm start            # serve the production build on http://localhost:12000
npm run preview      # serve the production build
```

## Build the Android APK

Prerequisites: JDK 21, Android SDK (platform 35 + build-tools 35).

```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleRelease
```

Signing details are read from `android/keystore.properties`, which is not committed:

```properties
storeFile=../nuru-release.keystore
storePassword=…
keyAlias=…
keyPassword=…
```

Without that file the release build falls back to the debug key, so a fresh clone still builds.

The signed APK lands in `android/app/build/outputs/apk/release/app-release.apk`.
Copy it to `dist/nuru.apk` to offer it as a download from the web build.

The release build is signed with `android/nuru-release.keystore` (alias `nuru`). Replace this key
with your own before publishing to a store, and keep it out of public source control.

## Project layout

```
src/
  data/        levels 1-6, calendar, prayers, jumuiya/CMA/CWA, badges
  components/  Art (offline SVG scenes), Icons, Layout, Quiz, UI
  pages/       Onboarding, Home, Learn, Level, Lesson, Calendar, Community, Prayers, Me
  lib/store.jsx  progress, XP, badges, streaks (localStorage)
android/       Capacitor Android shell
assets/        icon + splash sources
```
