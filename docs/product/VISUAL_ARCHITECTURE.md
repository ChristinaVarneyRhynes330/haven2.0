# HAVEN | Visual & Sensory Architecture
Companion to [Master Blueprint](MASTER_BLUEPRINT.md). Visual brief, not an approved high-fidelity mockup or a production design system.

## Design thesis
A private place to think, learn and construct: editorial intelligence, botanical depth, antique materials, refined metal and glass. The atmosphere should convey autonomy and possibility. Not a marketing site, pastel wellness app, conventional SaaS dashboard, gamified school portal or fantasy game. Design from content hierarchy and working interactions first, then material and light.

## Two coherent themes
| Role | Antique Reverie (light) | Enchanted Forest (dark) |
|---|---|---|
| Atmospheric base | Antique Linen #EFE4D2; warm ivory surfaces | Midnight navy #0C2537; deep pine #103436 |
| Botanical structure | Deep Eucalyptus #587C74 | Muted green-gray #798F8B |
| Knowledge | Blue Cloud #7A9FB2 | Slate blue #59687F |
| Reflection / personal | Mauve Mist #A58EA8; Dusky Rose #8C6A72 | Dusty mauve #A47E90; soft rose #C49BA7 |
| Rich secondary accents | Desaturated rose/plum | Wine #51263E; muted plum #604454 |
| Metal (proposed) | Muted champagne #AD9265 | Antiqued champagne #C1AC89 |

These are brand pigments, not approved foreground/background pairings. Generate semantic tokens for canvas, elevated surface, primary/secondary/muted text, outline, focus, action, warning, error and success. Derive contrast-safe values for both themes. Never use color alone to communicate status or distinguish departments. Test translucent surfaces against worst-case backgrounds, not just flat swatches. Theme switching preserves current content and position; respect system preference and user choice.

### Material system
Pearlescent glass: light elevated surfaces with subtle edge light and restrained reflections. Frosted glass: navigation and contextual panels with opaque fallback for legibility. Smoked glass: dark surfaces layered over deep forest and midnight. Botanical glass: restrained translucent green in orientation/vision areas. Metallic edges: hairline highlights or small focal accents, not ubiquitous gold borders. Avoid full-page blur, heavy filters, glowing text, tiny contrast and animations that impede reading. Glass is an aesthetic material, not the information hierarchy.

### Typography & composition
Editorial serif (existing Newsreader or evaluated equivalent) for environment titles, chapter titles, reflective moments; highly legible sans (existing Inter or equivalent) for controls, data, instruction and long reading. Proposed desktop scale: 28–36px workspace title, 22–26 section, 16–18 body, 14–16 control, metadata no smaller than 12 except nonessential labels; adapt with rem and user preference. Avoid enormous signed-in hero slogans. Line length ~55–75 characters for lesson text; comfortable line spacing. No all-uppercase paragraphs; sparing letter-spaced labels. Keep copy actionable.

Grid: 12-column flexible desktop composition with a compact top nav and contextual areas, responsive single-column on narrow screens. Do not force all content into identical cards. Use asymmetric primary work surface, small resume strip, inline information, editorial map, narrow context rail when enough width, a collapsible sheet when not. Let content dictate height; no artificial full-screen blank bands. Keep focus and scroll restoration, visible states, usable hit targets. Explicitly avoid nesting card inside card inside card.

### Artwork and lighting
Use original/licensed images with a rights record. Atmospheric botanical/architectural illustration can frame a hero or transitional scene but must not dominate functional screens. Avoid text baked into imagery, images behind dense text, or generic stock wellness figures. Prefer layered light, restrained depth, tonal gradients and one visual focal point per view. Decorative imagery has empty alt and does not carry content; informative diagrams have text alternatives. Maintain offline/fallback surfaces. No AI images of identifiable users without deliberate request.

### Navigation and iconography
Floating pill navigation with three stable destinations, explicit text, active and focus states. Icons secondary to labels. Contextual actions and optional Genius reachable without occupying the main workspace. Smaller screen uses equivalent accessible navigation, not icon-only ambiguous buttons. Avoid hovering as the sole means of discovery. Theme, search and profile are consistent. Keyboard focus never hidden by fixed bars; skip links and headings are meaningful.

## Required high-fidelity concept set (next gate)
Create three distinct candidate *compositions* for Headquarters, not merely palettes:
- A — Editorial sanctuary: left main working column with active direction and resume, restrained right context rail, warm atmospheric border.
- B — Living atlas: compact interactive relationship map centered on current context, accessible list alternative and adjacent next action.
- C — Personal atelier: focused workbench with one active project/lesson, compact departmental index and changeable capacity panel.
Each must answer same human scenario using the same synthetic record set. Render one desktop and narrow mobile HQ in both light/dark for the selected concept; show related Academy lesson and Execution artifact view in both themes for coherence. Include first-use and returning state. Assess contrast, density, task visibility, accessibility, differentiation, and emotional quality. Choose based on founder review, not arbitrary default. Combine strengths only with a coherent layout, no patchwork. Do not generate a new production implementation until the chosen visual target and core experience contract are signed off.

## Screen design checks
At first glance: where am I, what am I doing, what can I do next? At second glance: what connects to this work? Can a new person use it with no data? Is primary action visible without reading promotional text? Does the layout remain legible with text zoom, reduced motion, forced colors and narrow width? Are images ornamental or meaningful? Do themes convey distinctly different atmosphere while preserving hierarchy? Can the user navigate without a mouse, audio, animation or color? Is the interface still useful if AI is offline?

## Accessibility and motion
Target WCAG 2.2 AA as a testable goal, not a certification. Test keyboard, logical focus order, focus visibility, semantic headings, labels, names/roles/states, error announcement, contrast, non-color cues, zoom/reflow, reduced motion, captions/transcripts and screen reader flows. Design common controls with generous 44px target sizes where practical, including touch. No autoplay or rapid motion. Motion optional, short and purpose-driven; disable parallax, shimmer, animated backgrounds and decorative transitions under reduced motion. Manual testing and automated checks both required. No claims of accessibility compliance from screenshots alone.

## Reference stewardship
Founder-established palette names and experiential direction are authoritative intent; previous conceptual diagrams are not final source assets. Do not retrieve or copy unrelated product UI without permission or asset rights. Keep approved concept image, design tokens, component states, source asset/license inventory and dated decision record with the design specification. Implementation is evaluated against the approved reference, not a developer's verbal approximation.

