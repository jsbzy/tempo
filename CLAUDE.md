# Tempo — Claude Code Conventions

## What is Tempo?

A minimal health/wellness clock PWA with three swipeable modes: Clock (sunrise/sunset), Workout Timer (HIIT), and Fasting Tracker. Designed as a calm bedside object, not a fitness app.

## Tech Stack

- Next.js 15 (app router) + React 19 + TypeScript + Tailwind v4
- suncalc for client-side sunrise/sunset
- react-swipeable for gesture handling
- Web Audio API for timer beeps (no audio files)
- localStorage for persistence (StorageAdapter interface for future cloud sync)

## Design Language

- JetBrains Mono throughout
- Auto day/night theme driven by sunrise/sunset (not system preference)
- Dark mode: soft warm white (#e8e8e4) on near-black (#0a0a0a)
- Light mode: clean (#1a1a1a) on warm white (#fafaf9)
- One hero moment per screen (the time/number)
- Ultra-minimal, Apple-level quality

## Key Patterns

- Swipe navigation between 3 modes (CSS transform, no animation library)
- Inactive modes pause their intervals to save battery
- Timer accuracy via requestAnimationFrame + elapsed-time math
- Audio via OscillatorNode sine waves (440Hz tick, 880Hz complete)
- Wake Lock API keeps screen on in clock mode

## Deployment

- Repo: jsbzy/tempo
- Domain: tempo.bzy.design (Vercel)

## File Structure

- `components/` — React components organized by mode (clock/, timer/, fasting/, shared/)
- `hooks/` — Custom React hooks (use-clock, use-timer, use-fasting, etc.)
- `lib/` — Pure utilities (storage, types, constants, time formatting)
