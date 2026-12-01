# File picker for leva

A [leva](https://github.com/pmndrs/leva) plugin that adds a single-file click-or-drop control.

<!-- Absolute URL so the image also shows on npmjs.com (docs/ isn't in the published package). -->
<img src="https://raw.githubusercontent.com/mishazawa/leva-file-picker/main/docs/screenshot.png" alt="leva panel with three file pickers: one with a picked file, one empty, one disabled" width="368">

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

CI (`.github/workflows/ci.yml`) publishes to npm on every push to `main` whose `package.json` version isn't on npm yet, then tags the commit `vX.Y.Z`. To release, bump the version and merge to `main`:

```sh
npm version <major|minor|patch> --no-git-tag-version
```

One-time setup, either:

- **Trusted publishing (recommended):** on npmjs.com → package settings → Trusted Publisher, add GitHub Actions with this repo and workflow `ci.yml`; or
- **Token:** add an npm automation token as the `NPM_TOKEN` repository secret.
