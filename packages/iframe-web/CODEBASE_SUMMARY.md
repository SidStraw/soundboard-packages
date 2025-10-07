# Soundboard Web — Agent Guide

## Project Snapshot

- **Repository name:** `interactive-soundboard-vite`
- **Purpose:** Interactive soundboard demo that groups voice snippets, plays audio on demand, and exposes quick playback controls (loop, random, overlap, stop-all).
- **Audience:** Other AI agents or developers who need a concise hand-off of responsibilities, architecture, and extension points.

## Tech Stack & Tooling

- **Runtime:** React 19 + TypeScript powered by Vite 7.
- **State & Data:** Zustand for client state, Zod for schema validation, static JSON under `public/mock/` as the default data source.
- **Styling & UI:** Tailwind CSS (`tailwindcss-animate` plugin), Radix UI primitives, shadcn-inspired component wrappers, `class-variance-authority` for variants.
- **Icons:** `lucide-react`.
- **Build & Lint Scripts** (pnpm preferred, can swap for npm/yarn):

  ```bash
  pnpm install
  pnpm dev      # start Vite dev server
  pnpm build    # tsc -b then vite build
  pnpm preview  # preview production build
  pnpm lint     # run ESLint
  ```

- **Path alias:** `@` → `./src` (configured in `vite.config.ts` and `tsconfig.*`).

## Directory Orientation

```text
src/
  App.tsx               # App shell: fetches data, renders layout, handles loading/error UI
  main.tsx              # React entry point wiring StrictMode + root render
  index.css             # Tailwind layers + CSS variables + audio/player custom styles
  components/
    soundboard-group.tsx  # Renders a voice group + its buttons
    voice-button.tsx      # Individual voice trigger, invokes store.playSound
    player-bar.tsx        # Floating control bar (loop/random/stop/overlap)
    audio-error-fallback.tsx # Alert for load/playback failures with retry
    demo-notice.tsx       # In-app banner explaining demo mode
    ui/                   # Shared UI primitives built on Radix + Tailwind (Alert, Button, Switch, Slider, Toast, Tooltip, etc.)
  hooks/
    use-mobile.tsx        # Media query helper for responsive logic
    use-toast.ts          # Toast state machine (Radix-compatible)
  lib/
    store.ts              # Zustand store (state shape, fetch/play logic, toggles)
    schema.ts             # Zod schemas + TS types for soundboard data
    utils.ts              # `cn` helper combining clsx + tailwind-merge
public/
  mock/list.json          # Demo dataset (groups → voice_list → audio paths)
  mock/柴柴音效/…         # Audio + corresponding artwork assets
```

## Data Flow & Core Behaviors

1. `App.tsx` triggers `useSoundboardStore().fetchData()` on mount to load `/mock/list.json`, validating it with `soundboardSchema`.
2. Groups are rendered through `SoundboardGroup`, which fans out into multiple `VoiceButton`s.
3. `VoiceButton` calls `store.playSound(voice)`, which:
   - Optionally stops existing audio when overlap mode is off.
   - Creates a new `HTMLAudioElement`, synchronizes loop state, and wires metadata/time/error listeners.
   - Updates shared state: `currentTrack`, `activeAudioInstances`, `currentTime`, `duration`.
4. `PlayerBar` exposes toggles + actions: single-loop, random play, stop all, overlap mode (Radix `Switch`).
5. Error handling:
   - Fetch/parsing failures populate `error`, showing `AudioErrorFallback` with retry.
   - Playback errors clear active state and surface human-readable messages (e.g., browser autoplay blocks).

## UI Component System

- `components/ui/` provides reusable building blocks (Button, Alert, Switch, Slider, Tooltip, Toast, Toaster).
- Styling relies on Tailwind utility classes with `cva` for variant orchestration and `cn` for class merging.
- Missing-yet-ready components (e.g., `Toaster`) can be mounted in layout when toast notifications are required.

## Mock Assets & Replacement Notes

- `public/mock/list.json` is the source of truth during demos. Each voice entry references MP3 files under `public/mock/柴柴音效/` and optional artwork under `按鈕表情/`.
- To integrate real data, adjust `fetchData` to hit an API endpoint, keep or expand the Zod schema for validation, and ensure file paths remain browser-accessible.

## Extensibility Ideas

- **Volume control / scrubber:** Leverage existing `Slider` component and `seekCurrentTrack` action.
- **Persistent settings:** Store overlap/loop toggles via localStorage or URL params.
- **Toast notifications:** Mount `<Toaster />` and call `toast()` from `use-toast` for user feedback.
- **Testing:** No automated tests yet; consider adding Vitest/Jest with React Testing Library for state + component coverage.

## Quality Status (as of report)

- No automated build/lint/test executed in this session. Treat this document as observational; run desired commands locally to verify.

## Quick Start for Agents

1. Install dependencies and launch the dev server (see scripts above).
2. Review `store.ts` to understand playback logic and determine integration points.
3. Modify `public/mock/list.json` or replace the fetch URL to wire in real data.
4. Customize UI via Tailwind tokens in `index.css` and `tailwind.config.js`.

This guide should arm any collaborating AI agent with the context needed to navigate, extend, or debug the soundboard application efficiently.
