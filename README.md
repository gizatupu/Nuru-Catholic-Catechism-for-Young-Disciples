# Nuru — Catholic Catechism for Young Disciples

An offline-first catechism app for children and teenagers aged 8–18, built with React 19 + Vite and
packaged for Android with Capacitor.

## What is inside

| Section | What it does |
| --- | --- |
| **Six levels** (Little Lights → Apostles in Training) | 30 lessons, five per level, matched to age bands. Every lesson has a story, the Church's teaching (with CCC references), Scripture, real-life application, Q&A and a quiz. |
| **Liturgical calendar** | Seasons with their colours, the three-year Sunday cycle (Year A · Matthew, Year B · Mark, Year C · Luke), and 61 celebrations with Gospel references. The current year and season are detected automatically. |
| **Community** | Jumuiya (small Christian community), CMA, CWA and the works of mercy, each with charism, practice, Q&A and a "try this" step. |
| **Prayers** | Daily prayers, the Creed and Acts, devotions, jumuiya and national prayers, Kiswahili prayers, the Rosary with all twenty mysteries, and the Stations of the Cross. |
| **Gamification** | XP and ranks, day streaks, 16 badges, a daily challenge, lesson quizzes with instant feedback, confetti and toasts. |
| **My Walk** | Progress, badges, saved verses, level switching, name change and reset. |

All content is bundled — no network needed after install.

## Run the web app

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run preview      # serve the production build
```

## Build the Android APK

Prerequisites: JDK 21, Android SDK (platform 35 + build-tools 35).

```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleRelease
```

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
