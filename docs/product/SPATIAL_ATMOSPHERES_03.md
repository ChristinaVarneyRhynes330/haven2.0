# Spatial integration 03 — Personal Atmospheres

The Atmospheres button in the shell opens a five-artwork gallery. It previews the actual local WebP files, allows a selection without leaving the current route, and saves the choice in the existing device display preferences. The same image continues from the swipeable entrance into Academy, Headquarters, Execution, and focused/learning flows. The original remains the default; other images are centered. The original legacy artwork path is retained as a fallback if the new Everyday Reverie file is missing. A missing selection falls back to the original or the existing gradient. High contrast and forced colors suppress decorative workspace art; reduced motion suppresses gallery glow transitions.

From PowerShell in the local HAVEN repository, run:

```powershell
.\scripts\install-haven-artwork.ps1
```

It expects `$HOME\Downloads\haven-artwork-collection.zip`. Pass `-ZipPath "C:\path\to\haven-artwork-collection.zip"` if saved elsewhere. Use `-WhatIf` to preview. The installer validates the five expected entries and their WebP headers, ignores all other entries, and never overwrites existing artwork. It copies from the original ZIP and does not change Git or the database. Alternatively, extract the five expected files to the project root (not into a second public folder). Expected files:

- public/art/atmospheres/everyday-reverie.webp
- public/art/atmospheres/untamed-sovereignty.webp
- public/art/atmospheres/becoming.webp
- public/art/atmospheres/metamorphosis.webp
- public/art/atmospheres/duality.webp

The zip's artwork-inventory.json is informational, not needed by the app. The artwork files and inventory are ignored by Git; do not upload them or deploy a build containing the files without approval. Files in public/ are served as static assets and are not private Supabase storage.

No live data, auth, backend, navigation model, paid services, dependencies, or functional branch changes. Display selection is device-specific, not a synced account preference.

Local checks: run npm run test:migration, npm run build:independent, then npm run dev:independent. Open Atmospheres, verify all five thumbnails, choose each, swipe between three rooms, enter one, open a learning flow, refresh, switch light/dark, toggle high contrast and reduced motion, and check on touch. Temporarily remove one image and reopen gallery to check missing-art behavior (restore immediately). The PowerShell installer is intended for Windows PowerShell 5.1 or PowerShell 7; it must be exercised on Windows. No browser/touch acceptance or Windows installer execution is claimed by the code-only verification.
