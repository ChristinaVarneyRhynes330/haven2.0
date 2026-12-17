# Visual language, art direction and interaction acceptance
Status: working hypotheses only. No palette, typeface, layout, art assignment or motion behavior in this document is approved until the founder chooses exact rendered concepts.

## Direction and non-goals
High-tech editorial, elegant, cinematic, intentional; dimensional transparent glass with precise metallic edge highlights; visual breathing room; tactile response. Art is the environment, not an interchangeable background wallpaper. The rejected preview is not the visual target. No generic SaaS card wall, beige double-beveled frames, monochrome muddy overlay, excessive chrome, giant repeated headers, arbitrary gradients, tiny low-contrast labels, or dense dashboard above the fold.

## Material system
- Scene: local user-owned art, not fabricated screenshots or external URLs. Crop focal compositions deliberately at each viewport; preserve original artwork untouched.
- Glass: genuinely translucent with recognizable but diffused background detail; separate readable text plane with minimal tint, restrained blur, crisp 1px edge and subtle reflective specular highlight. Do not use a heavy opaque panel and call it glass. Reflection supports depth, not a thick border. Contrast mode may intentionally use opaque planes.
- Metal: fine cool or champagne-toned gradient highlights on select edges, controls/active states; narrow bright/dark specular variation creates reflective material; avoid gold outlines around every box or flat beige.
- Content: readable solid text with localized scrim where needed, not text directly on busy art. Backdrop support fallback remains legible. No blanket fade or opacity applied to entire app.
- Interaction: visible hover/focus/active/disabled states; cursor/touch glow localized, not perpetual pulsing; native focus rings independently visible. Static fallback and no-glow setting.

## Color exploration (not approved)
| Token purpose | Dark exploration | Light exploration | Usage |
|---|---|---|---|
| Base / void | #101218 | #F2EFE9 | Background fallback, negative space |
| Structural surface | #20242E | #E2D8D0 | Neutral tint, strong reading surfaces |
| Structural edge | #434956 | #C4B5C7 | Hairlines where contrast is adequate |
| Soft accent | #B7A4AE | #A5B6BB | Nonsemantic limited accent |
| Metallic highlight | #E0C9A6 | #C4A47C | Edge light and selected detail, not body copy |
| Primary text | #F3EFEB | #302B35 | Reading text on verified composited background |

Explicitly test text colors, actual transparent composited surface, control icons, boundaries, focus and disabled states. Palette swatches do not prove contrast. Target WCAG 2.2 AA baseline: normal text ≥4.5:1; large text ≥3:1; meaningful UI elements and focus boundaries ≥3:1 when applicable. Use text/shape/icon as well as color for semantic states. Check light/dark and high contrast separately, over brightest and darkest art patches. Color should enhance, never encode meaning alone. Establish approved semantic tokens for surface, text, border, action, hover, focus, success, warning, error, disabled, overlay, metal and glow. Centralize definitions; route-specific overrides need a recorded reason and QA.

## Local artwork and compositional roles
Known local paths under public/art/atmospheres (installed by script; not committed/uploaded):
| Artwork filename | Candidate role (not approved) |
|---|---|
| everyday-reverie.webp | HQ arrival / orientation |
| metamorphosis.webp | Academy learning / transformation |
| untamed-sovereignty.webp | Execution / agency |
| becoming.webp | Focused study / development |
| duality.webp | Reflection / review |

Fallback: public/art/haven-spatial-art.webp. Verify each file with the founder's local manifest and record dimensions, intentionally selected crop, focal subject, mobile composition, legibility patch, load result/fallback, and approval of each scene. No uploading private art, no alteration of originals, no giant background download of all art on entry, and no accidental commits. If absent label fallback honestly in development; gracefully present a safe visual fallback in actual use. One art scene may be visible per screen, but all five must have a demonstrable intended place; no global single-image mechanism as the only experience.

## Scale and composition
Working grid: 8 px rhythm, flexible margins; establish an approved content max-width and section spacing using viewport testing. Propose 15–18 px default body, 30–42 px display headings based on viewport, 1.4–1.65 body line height; user density/text settings override without clipping. One clear action and orientation above the fold. Avoid giant titles or multiple stacked bars. Aim for a single compact primary navigation row at desktop (~56–64 px), with an accessible simplified alternative when space is constrained. 44×44 px practical minimum target for frequent touch actions; do not rely on tiny icons. Reading area approx. 45–75 characters where practical. Separate editorial headings from functional control labels.

Capture at 1366×600 (matches recorded content-area constraint), 1280×600, 1440×900, 1920×1080, 768×1024, 390×844, plus 320 CSS px reflow; 200% and 400% zoom. Screen-size numbers are proposed acceptance test targets, not devices already tested. No unexpected horizontal document overflow; deliberate swipe track contained, navigable by buttons. No clipped header, cut-off labels, overlapping art/readable content, nested scroll traps, or unreachable actions. At small height or mobile, allow vertical detail rather than cram everything into a rigid viewport. Document any intentional differences across modes.

## Three comparable visual concepts (prototype only)
A. Editorial Focus: one generous hero scene, asymmetric type and precisely edged frosted focus sheet; minimal dock, secondary actions reveal on demand.
B. Spatial Atlas: neighboring environment previews with fully visible labels, clear selected scene, fixed touch-friendly direct controls; focused environment opens into its own composition.
C. Atelier: panoramic art-led room with floating lightweight editorial sheets, metallic accents, richer contextual detail on expansion.

Build comparable screens for HQ, Academy, Execution, and empty/first-run state on the same real viewport and browser. Show light/dark and a reduced-density state, actual art (local/private), measured contrast, and a transparent panel comparison. No invented personal content. Select a combined or single visual direction by decision record; exact approved screenshot references and source SHA required. A text description or a CSS diff is not approval.

## Choreography and sensory control
- Environment swipe: direct manipulation with native vertical scrolling preserved, short settle transition; buttons and keyboard equal. No accidental route change while interacting with inputs.
- Focus expansion: preserve parent geometry/context, smoothly expand and return; restore keyboard focus. Keep text stable and action immediately usable.
- Brain dump signature: approved capture dissolves/stacks into ordered Today panels; background breathes once, ≤2 seconds total proposed cap; immediate skip, never delays persistence or navigation, no replay on routine returns.
- Microfeedback: restrained 120–240 ms proposed timing, stagger only meaningful entry; no continual motion, excessive blur, flash or parallax; no change in reading order. Reduced motion switches to immediate/static change and honors OS + profile controls.
- Optional soft completion tick and lesson chime: original/licensed sound only, muted by default, explicit enable/disable, never autoplay; failed action never sounds like success. Provide visual/audio-independent equivalent.
- Assistant editor: show actual processing state only while work is in progress; proposals appear individually when available and editable in place, without pretend streaming/delay.
- Live density, contrast, motion and plain-language settings should visibly change presentation, persist only when supported, and provide reset. Do not overwrite system accessibility preferences.

## Prototype acceptance
- [ ] Test three comparable options and document founder response, not implement all.
- [ ] Select approved composition, palette/material tokens, typography sizes, art roles and crop.
- [ ] Show interactive swipe/keyboard, expansion, reduced motion, capture sequence, beginner entry and mode changes.
- [ ] Verify measured contrast over art including fallback, readable small and low-height layout, and touch affordances.
- [ ] Record exact prototype artifact/version, screenshots, dimensions, defects, approval/reservations.
- [ ] Stop for P2/P3 gates; new UI implementation starts only after approved prototype and P0/P1 checks.
