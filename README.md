# Blades & Ash Studio — Desktop App

Native desktop wrapper for the Blades & Ash Studio salon booking web application, built with Electron.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node.js)
- For packaging: Windows 10/11 (for `.exe` builds)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development

```bash
npm start
```

This opens the app window and loads the live deployed URL (`https://blades-and-ash.vercel.app` by default).

---

## Configuration

The app URL defaults to the Vercel deployment. To point it at a different URL (e.g., a local dev server), set the `APP_URL` environment variable before starting:

**Windows (PowerShell):**
```powershell
$env:APP_URL = "http://localhost:3000"
npm start
```

**macOS / Linux:**
```bash
APP_URL=http://localhost:3000 npm start
```

Copy `.env.example` to `.env` and edit it if you use a tool like `dotenv` to load env vars automatically.

---

## Packaging

### Windows installer (NSIS `.exe`)

```bash
npm run build:win
```

Output is placed in the `dist/` folder. The NSIS installer can be distributed directly to salon staff.

### macOS DMG

```bash
npm run build:mac
```

> **Note:** macOS builds must be run on a macOS machine.

---

## Icon

Before distributing a packaged build, replace `assets/icon.png` with a real **512x512 PNG** icon for the app. The current file is a placeholder. electron-builder uses this icon for the taskbar, the NSIS installer, and the `.exe` file itself.

---

## Auto-Update

`electron-updater` is included as a dependency. To enable automatic updates:

1. Configure a `publish` target in the `build` section of `package.json` (e.g., GitHub Releases or S3).
2. Call `autoUpdater.checkForUpdatesAndNotify()` from `main.js` after the window is ready.

See the [electron-updater docs](https://www.electron.build/auto-update) for full setup instructions.

---

## Native Features

| Feature | Details |
|---|---|
| Native menu bar | App / View / Navigate menus with keyboard shortcuts |
| System notifications | Web app can call `window.electronAPI.showNotification(title, body)` |
| External link handling | Links that open new windows are redirected to the system browser |
| Zoom controls | Ctrl+= / Ctrl+- / Ctrl+0 |
| DevTools | F12 |

---

## Project Structure

```
blades-and-ash-desktop/
├── main.js         # Electron main process (window, menu, IPC)
├── preload.js      # Exposes safe APIs to the renderer via contextBridge
├── package.json
├── .env.example    # Copy to .env and set APP_URL if needed
└── assets/
    └── icon.png    # Replace with a real 512x512 PNG before packaging
```
