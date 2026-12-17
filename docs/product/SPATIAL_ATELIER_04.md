# Cinematic Atelier — spatial art direction

This design correction replaces the former single global wallpaper with per-scene artwork:

- Academy: Metamorphosis
- Headquarters: Everyday Reverie
- Execution: Untamed Sovereignty
- Learning / focus / onboarding: Becoming
- Reflection / review / decisions: Duality

The entrance presents three independently illustrated optical glass panes and a visible, touch-scrollable five-piece collection. A choice applies to the current scene only. The previous global default now uses the curated scenes, and an explicitly chosen non-default artwork migrates to Headquarters. Missing files are reported in the visible collection, and the original remains a workspace background fallback. Entrance panes explicitly show a missing-art placeholder instead of duplicating the original. All five artworks are fixed local paths; no online assets or mock records were added.

The existing live workspaces retain the application's actual routes, actions and record loading. The shared presentation now exposes artwork in full-width editorial headers, translucent glass material panels, illuminated inset edges and pointer-responsive reflections on the entrance. Both light and dark workspace styles retain readable text tints. High contrast disables decorative portal/workspace art and reduces transparency; explicit artwork thumbnails remain available. Reduced motion is respected. No backend, authentication, database, deployment, or functional-branch modifications.

Local install: `.\scripts\install-haven-artwork.ps1`. The five source pieces must be present in `public/art/atmospheres/`. Because these are public static assets, keep them local unless publication is explicitly approved.

Test: npm run test:migration; npm run build:independent; npm run dev:independent. Verify that the entrance shows 5/5 installed, swipe through the distinct room artworks, enter each, confirm current-room customization does not alter another room, switch themes and check contrast and reduced motion. The local headless browser executable was unavailable and the cloud browser could not access the loopback fixture. Consequently visual rendering, authenticated full-build and actual touch acceptance remain local checks. The focused dependency-free logic tests do not substitute for them.
