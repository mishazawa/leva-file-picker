# File picker for leva

A [leva](https://github.com/pmndrs/leva) plugin that adds a single-file click-or-drop control.

```sh
npm i leva-file-picker
```

Requires `leva >= 0.10` and React 18 or 19.

## API

```tsx
filePicker({
  accept?: Record<string, string[]>, // react-dropzone accept map
  // plus any leva input option: onChange, label, disabled, hint, ...
})
```

```tsx
import { useControls } from "leva";
import { filePicker } from "leva-file-picker";

function onChange(file: File | undefined) {
  // called with the picked File, or undefined when it is cleared
}

const controls = useControls({
  File: filePicker({ onChange, accept: { "text/csv": [".csv"] } }),
});
```

`onChange` is leva's own option, so it receives `(value, path, context)` and is also called once on mount with `undefined` (`context.initial === true`). Without `onChange`, read the file from the value `useControls` returns.

## Development

```sh
npm install
npm test          # vitest (jsdom)
npm run typecheck
npm run build     # tsup -> dist/ (ESM + CJS + types)
```

## Releasing

Pushing a `v*` tag publishes to npm from GitHub Actions (`.github/workflows/release.yml`):

```sh
npm version <major|minor|patch>
git push --follow-tags
```

One-time setup, either:

- **Trusted publishing (recommended):** on npmjs.com → package settings → Trusted Publisher, add GitHub Actions with this repo and workflow `release.yml`; or
- **Token:** add an npm automation token as the `NPM_TOKEN` repository secret.
