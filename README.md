# WXT Extension Project

A starter Web Extension powered by [WXT](https://wxt.dev/).

## Features
- Manifest V3
- Background service worker
- Content script
- Popup page (TypeScript)
- Type-safe manifest via `satisfies` clause

## Scripts
| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Start WXT in watch mode. Loads an unpacked extension folder in `.output/chrome-mv3` (or similar) you can point Chrome to. |
| `npm run build` | Production build of the extension. |
| `npm run zip` | Production build plus zipped artifact for store upload. |
| `npm run lint` | Type-check the project. |

## Development
1. Install deps (already done): `npm install`
2. Start dev server: `npm run dev`
3. In Chrome: go to `chrome://extensions`, enable Developer Mode, click "Load unpacked" and select the generated `.output/chrome-mv3` folder.
4. Edit files under `src/`; WXT will rebuild automatically. Refresh the extension or the relevant page to see changes.

## Build
```
npm run build
```
Artifacts go to `.output/*`.

## Project Structure
```
src/
  manifest.ts          # Extension manifest (MV3)
  entrypoints/
    background.ts      # Background service worker
    content.ts         # Content script
    popup/
      index.html       # Popup UI
      main.ts          # Popup logic
wxt.config.ts          # WXT config (optional overrides)
tsconfig.json          # TypeScript config
```

## Next Ideas
- Add options page
- Use storage APIs
- Add messaging between background & content
- Add tests with Vitest

## License
MIT
