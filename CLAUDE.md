# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`leva-file-picker` is a small npm package: a [leva](https://github.com/pmndrs/leva) plugin that adds a single-file drag-and-drop/click picker control (built on `react-dropzone`). Public API is `filePicker({ accept?, ...levaInputOptions })`, used inside `useControls`.

## Commands

- `npm test` — Vitest in jsdom. Single file: `npx vitest run test/filePicker.test.tsx`; single test: add `-t "<name>"`.
- `npm run typecheck` — `tsc --noEmit` over `src` and `test`.
- `npm run build` — tsup → `dist/` (ESM `index.js`, CJS `index.cjs`, `.d.ts`/`.d.cts`). The DTS step is slow (~1 min) because it walks leva's types.

## CI and release

Everything is in `.github/workflows/ci.yml`. The `test` job runs typecheck/test/build on Node 22 and 24. The `publish` job runs on pushes to `main` after `test` passes: it publishes only if `package.json`'s version isn't already on npm, then pushes a `vX.Y.Z` tag — so releasing means bumping the version. Auth is npm trusted publishing (OIDC) with an `NPM_TOKEN` secret fallback. The npm cache key includes the UTC date, so the cache is rebuilt at most once a day.

## Architecture

The plugin follows leva's `createPlugin` contract (`leva/plugin`):

- `src/index.ts` — `filePicker = createPlugin({ normalize, sanitize, component })`.
- `src/file-plugin.ts` — `normalize`/`sanitize`. Leva strips its own options (`onChange`, `label`, `disabled`, ...) in `parseOptions` **before** calling `normalize`, and passes `undefined` if nothing remains, so `normalize` only ever sees `accept` and must tolerate `undefined`. The user's `onChange` is invoked by leva, not by this plugin.
- `src/File.tsx` — reads `{ label, value, onUpdate, disabled, settings }` via `useInputContext`, wires `useDropzone` (single file, `settings.accept`), and calls `onUpdate(file)` / `onUpdate(undefined)`.
- `src/StyledFile.ts` — Stitches components via leva's `styled`, using leva theme tokens and utils (`$elevation3`, `$rowHeight`, `$flexCenter`, `$inputStyle`, ...).

`leva`, `react`, `react-dom` are peer deps (also devDeps for tests); `react-dropzone` is the only runtime dependency.

## Tests

`test/filePicker.test.tsx` mounts a real leva panel. Leva's default store is a global singleton that keeps values across tests, so each test uses `useCreateStore()` + `<LevaPanel store>`. Uploads use `userEvent.setup({ applyAccept: false })` so the `accept` filtering is exercised by react-dropzone rather than user-event.
