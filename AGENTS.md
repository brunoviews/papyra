# Repository Guidelines

## Project Structure & Module Organization

Papyra is a browser-only resume builder built with React, Vite, and TypeScript. Keep application code in `src/`:

- `pages/` contains route-level screens (`Dashboard.tsx`, `Editor.tsx`).
- `components/` contains reusable editor UI; `components/preview/` owns templates and print-preview rendering.
- `store/useResumeStore.ts` is the Zustand source of truth.
- `types/resume.ts` defines the persisted resume model; update it deliberately when changing stored data.
- `lib/` contains focused helpers for defaults, `localStorage`, import/export, themes, and arrays.
- `public/` contains static assets. Build output is generated in `dist/` and must not be committed.

## Build, Lint, and Development Commands

```bash
npm install       # install locked dependencies
npm run dev       # start the Vite development server
npm run lint      # run Oxlint over the project
npm run build     # type-check with tsc, then create dist/
npm run preview   # serve the production build locally
```

Run `npm run lint` and `npm run build` before opening a pull request. There is currently no automated test command.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Existing source files use two-space indentation, semicolons, and double quotes; follow the surrounding file when editing. Use PascalCase for components and component files (`ResumePreview.tsx`), camelCase for functions and values, and `use...` for hooks. Keep reusable data contracts in `src/types/`, and use `import type` for type-only imports. Oxlint enforces React Hooks rules and warns when component modules export non-component values.

## Testing Guidelines

Until a test framework is introduced, validate changes manually in `npm run dev`, including dashboard flows, editing, local persistence, import/export, preview templates, and A4 printing where affected. If adding tests, place them beside the unit under test as `*.test.ts` or `*.test.tsx`, and add the matching npm script in the same change.

## Commit & Pull Request Guidelines

Recent commits use concise, Spanish, phase-oriented subjects, for example `Fase 5: exportar a PDF (impresión A4 nativa)`. Use an imperative, scoped summary; avoid generic messages such as `fix`. Keep each commit focused.

PRs should explain the user-facing change, link relevant issues or phases, note any data-model or migration impact, and include screenshots or a short recording for visual/editor changes. Confirm lint and build status in the PR description.

## Privacy and Persistence

Resume data is stored entirely in browser `localStorage`; do not add server-side collection, tracking, or external data transmission without explicit approval. Preserve import/export compatibility whenever changing `Resume` types or storage helpers.
