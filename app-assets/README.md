# MyDonor App Assets

Use this folder for files needed when turning the web app into an APK or PWA.

Suggested structure:

- `icons/` - launcher icons and manifest icons.
- `screenshots/` - screenshots for store listings or PWA install prompts.
- `splash/` - splash screen images if your APK builder asks for them.

Current manifest icons are SVG placeholders. If your APK tool requires PNG, export these sizes from the SVG icons:

- `icon-192.png`
- `icon-512.png`
- `icon-maskable-512.png`

Keep the final file paths in `manifest.json` matching the icon files you choose.
