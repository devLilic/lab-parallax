# Lab Parallax

Phase 0 reorganizes the existing Electron + React + TypeScript repository into a small lab foundation without adding future-phase behavior.

## Development

```sh
npm run dev
npm test
```

## Architecture Note

The project keeps the original Electron/Vite boot flow, but separates responsibilities so later phases can add domain logic without reshuffling the repo again:

```text
electron/
  main/        Electron main-process entry and window wiring
  preload/     Narrow bridge exposed to the renderer
src/
  app/         Renderer bootstrap and top-level app composition
  domains/     Future pure domain logic and models
  features/    User-facing feature slices
  shared/      Shared constants and cross-feature utilities
  ui/          Reusable presentation shells and styling
test/
  fixtures/
    htm/       ENPS HTM samples for future parser tests
  unit/        Logic and unit tests only
```

Phase 0 intentionally does not include parser logic, AI workflows, Remotion export, green screen tooling, database setup, end-to-end tests, or DOM/UI test harnesses.

## Current Screen

The app boots into a minimal placeholder screen that confirms the lab foundation is ready and that the Electron main/preload bridge is connected.
