# Project-1

## Orbit OS

A Google-inspired browser desktop with nine working apps, movable windows, a dock, global search, and personalization. This is an independent web app.

[Open the hosted desktop](https://orbit-desktop-nasra.roamingtune256.chatgpt.site) (private to the owner).

### Run locally

Open `index.html` in a modern browser. For a consistent local origin, serve this directory:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. No build step or package installation is required. The source is plain HTML, CSS, and JavaScript. Google Fonts is optional; system fonts are used when unavailable.

### Included apps

- **Browser:** Google search and shortcuts to real websites, opened in a new browser tab.
- **Files:** folders, search, file imports, image previews, downloads, renaming, and trash with restore.
- **Notes:** plain-text documents with automatic saving, shared with Files.
- **Calendar:** month navigation and local events.
- **Canvas:** drawing colors, brush sizes, eraser, undo, and PNG export.
- **Calculator:** arithmetic, parentheses, unary signs, percentages, and keyboard input.
- **Focus:** focus and break timers, generated ambient audio, and a session counter.
- **Terminal:** workspace commands; type `help` to see the available commands.
- **Settings:** name, appearance, desktop palette, reduced motion, and backup export/restore.

### Controls

Use the dock to open apps. Press **Ctrl+K** or **Command+K** to search apps, files, and the web. Drag a window by its title bar; double-click the title bar to maximize it. The window controls minimize, maximize, and close. On small screens, windows use the available screen space.

### Storage and limits

Files use IndexedDB. Preferences, calendar events, the quick note, and the drawing use browser local storage. Data stays in the same browser and origin; it does not sync to Google or other devices. Clearing browser data removes the workspace. Use **Settings → Backup** to download a separate copy. Restoring a backup replaces the current workspace after confirmation.

The lock screen is visual and has no password protection. The terminal is a workspace command interface. Focus timers run while the desktop remains open; browser background policies can delay completion notices.

### Validation

```sh
node --check app.js
node --test calculator.test.mjs
```

The desktop, file navigation and import, note autosave across reloads, calendar events, calculator, focus controls, terminal commands, drawing controls, theme switching, launcher search, lock screen, and backup export were also checked in a browser at desktop and mobile sizes.
