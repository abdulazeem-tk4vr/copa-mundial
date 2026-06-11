# copa-mundial · Fifa 26

World Cup 2026 match tracker — React + TypeScript + Vite. Pin teams, live countdowns, and carnival audio.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build |

## Deploy on Netlify

`netlify.toml` is included. Connect this repo — build command and publish directory are set automatically (`npm run build` → `dist`). No environment variables required.

`public/assets/` (e.g. `dai-dai.mp3`) is copied into `dist` at build time.

## Background music

Place **dai-dai.mp3** in `public/assets/` if you want the optional track. It is **disabled by default** in `src/config.ts` (`daiDaiEnabled: false`). **🎵 Music** uses the synthesized groove; **📀 My track** loads any file.

## Stack

- React 19, TypeScript, Vite 6
- flag-icons for country flags
- Schedule from [Al Jazeera](https://www.aljazeera.com/sports/2026/6/11/world-cup-2026-full-match-schedule-groups-teams-and-start-times) (11 Jun 2026)

## Project layout

```
src/
  components/   UI (hero, match cards, team picker, …)
  context/      Pins + audio state (localStorage)
  data/         Teams, matches, knockouts
  hooks/        useNow, useSchedule, useLocalStorage
  lib/          Audio, confetti, formatting, schedule helpers
```
