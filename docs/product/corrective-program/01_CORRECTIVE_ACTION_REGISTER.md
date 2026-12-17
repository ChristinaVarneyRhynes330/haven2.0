# 01 — Corrective Action Register (CAPA)
**Rev 1 · Initial findings | Status: corrective actions OPEN pending verified acceptance**
Read with the [control center](README.md); live progress is maintained only in the [roadmap](04_IMPLEMENTATION_ROADMAP.md). This register defines what must be corrected and how we know it is corrected.

## Evidence and severity

Sources: founder's supplied screen recording (~139 seconds, 1366×720 including browser chrome) and feedback; existing design branch code/docs; prior test reports. Times below are approximate positions in that recording, not observations of the newest remote revision. Private recording is not attached to Git. At 0s entrance, 12.5s atlas, 25s brain dump, 37.5s daily workspace, 50s gallery, 62.5s and 75s daily workspace/settings, 100s Academy, 112.5s program, 125s Execution. At 50s all five image thumbnails load, and at 75s contrast selection is Editorial. Thus the failure observed is not explained by missing art or the high-contrast setting. Earlier global wallpaper was changed by gallery choice; its repetition across rooms is visible. The latest remote design is unrendered here; verify before comparing or closing any findings. Evidence limits: sampled frames, not live touch, screen-reader, performance, save or auth tests; contrast appearance is an observed risk, not a measured WCAG failure. Root causes below are working hypotheses to inspect, not claims of measured causal proof.

Severity: **Critical** — risks protected data/production, essential flow or release integrity; **High** — undermines core experience, blocks work or creates serious accessibility regression; **Medium** — diminishes polish, predictability or efficiency but not core safety. Every closure requires relevant Q-tests and evidence at the same commit plus founder visual/experience approval where noted. No action below is closed by this document.

## A. Control, presentation and composition

### CA-01 — Design changes were not visually validated (Critical process)
- Evidence: the delivered design was called cinematic/glass, but the founder's rendered result was rejected; the last revision only had 21 focused logic tests and no functioning remote renderer. Local SHA in recording not captured.
- Likely cause: implementation was treated as design completion; no approved rendered baseline or fidelity gate.
- Containment: freeze application restyling; record exact remote and local SHAs, viewports, settings, route and screenshots; preserve all prior branches.
- Corrective checklist: [ ] capture P0 baseline, [ ] set design/experience approval artifacts before code, [ ] review actual viewport after each slice, [ ] stop if visual evidence unavailable.
- Prevent recurrence: required evidence and approvals per PR; separate proposal, prototype and application state; manual or local render gate if automation unavailable.
- Closure: approved reference set, comparison evidence with dates/SHA and P2/P3/P4 gates; Q-V01, Q-D01. Owner: developer + founder. Roadmap: P0, P2, P3, P4.

### CA-02 — Clashing palette and broken tonal hierarchy (High)
- Evidence: 37.5s–125s: muddy green/purple/blue mixed backgrounds; dull beige borders; art palette competes with navigation and panels; text in some focus surfaces hard to discern.
- Likely cause: per-room hue overrides and component styles layered without semantic tokens, contrast tests or coordinated tonal hierarchy.
- Corrective: [ ] define restrained neutral dark and light primitives plus semantic tokens; [ ] compare candidates against all five artworks; [ ] test text, icon, control and state contrast on composited pixels; [ ] remove old competing color overrides after validated migration; [ ] approve both themes.
- Prevent: use token roles, not ad hoc hex color in production components; exceptions need logged reason. No art-derived foreground color unless measured.
- Closure: approved swatches and full render in both themes; Q-V02, Q-A02. Owner: experience designer + developer + founder. P1–P4.

### CA-03 — Beveled graphics, near-opaque panes, no convincing glass (High)
- Evidence: 0s and 25s / 100s: borders resemble thick dull beveled outlines; panels mostly solid with muddy tint. Not metallic, not an optical material.
- Likely cause: cumulative opaque fills and double/inset borders over blur; no actual glass contrast/edge/reflection test.
- Corrective: [ ] remove indiscriminate thick border/shadow recipe; [ ] design real transparent decorative glass over a selected art patch with one hairline edge, restrained specular glint and layered occlusion; [ ] keep dense text/input surfaces intentionally more opaque for readability; [ ] test reduced motion, high contrast and unsupported blur fallback.
- Prevent: material tokens with distinct roles; no blanket glass across every card; measured contrast and founder optical review.
- Closure: rendered material study (light and dark, artwork behind test pane, no blur fallback), reference vs implementation, founder acceptance of actual material. Q-V03, Q-A02, Q-A04. P2–P4.

### CA-04 — Artwork treated as wallpaper, not immersive architecture (High)
- Evidence: 0s, 50s–112.5s: all five files loaded in gallery but one selected image fills unrelated pages; important image features obscured behind UI.
- Likely cause: single global image and repeated CSS background plus broad overlay; failure to art-direct each scene.
- Corrective: [ ] inventory 5 local images, rights and meaningful crop/focal points; [ ] design original compositions with intentional negative space and designated artwork zones; [ ] curate default per environment/flow; [ ] make customization predictable without copying a selected art everywhere; [ ] distinguish missing assets from original/fallback and maintain readable non-art mode.
- Prevent: artwork mapping/crop spec and per-scene acceptance; preserve original files and protect privacy.
- Closure: 5/5 asset verification, rendered separate scenes, no duplicating failed panes, correct selection persistence and no public upload. Q-V04, Q-F02, Q-S05. P1–P3, P4, P6.

### CA-05 — Sizing, placement, responsive and hierarchy are uncontrolled (High)
- Evidence: at 0s neighboring titles and controls are clipped at viewport sides; at 125s header wraps into a large two-row block, pushing primary content down; excessively wide repetitive panels and giant heading/card blocks are visible.
- Likely cause: fixed/min sizes plus vw/vh offsets; large nav/header competing with actual content; no compact-viewport acceptance.
- Corrective: [ ] set responsive grid and scale; [ ] fit meaningful primary action at approx 1280×600 content viewport; [ ] remove nonessential wrappers/labels; [ ] keep one dominant work area and optional contextual panel; [ ] validate browser chrome, reflow, 200% zoom, mobile/tablet/touch.
- Prevent: shared spacing/type scales; screenshots at target sizes; no fixed tall bands just to mimic a layout.
- Closure: approved frame set meets no-overlap/crop/overflow and discoverability checks. Q-V01, Q-V05, Q-A03. P1–P4, P6.

### CA-06 — Inconsistent navigation and loss of spatial continuity (High)
- Evidence: entrance swiping concept resolves into conventional scrolling work pages; 125s header/tools arrangement changes; repeated spatial return/menu and atmosphere controls compete.
- Likely cause: entrance implemented as a carousel separate from dashboard shell rather than end-to-end experience architecture.
- Corrective: [ ] map stable 3 environments and deep links; [ ] design a compact navigation rail/dock or header with clear active state; [ ] direct, purposeful scene transitions into working content; [ ] make back/reentry preserve route, drafts and context; [ ] support physical touch swipe, pointer, keyboard and direct nav with visible alternatives; [ ] avoid stealing scroll in forms/readers.
- Prevent: navigation state model, route contract and interaction test; preserve all existing tools.
- Closure: touch and keyboard demonstrate same transitions and return, no accidental save/loss or hidden route. Q-F01, Q-I01, Q-A01. P1–P5.

## B. Experience and useful human outcomes

### CA-07 — No coherent, beginner-friendly first minutes (High)
- Evidence: product previously proposed form-like setup; recording shows many tools/labels rather than a clear starting action; founder explicitly identified lack of experience.
- Corrective: [ ] design optional five single-question onboarding steps, plain language, meaningful skip/return; [ ] visually build a first-day preview from choices; [ ] confirm before any saved action/ritual/profile changes; [ ] existing completed users bypass onboarding and can resume; [ ] show useful no-data path with no costs or prerequisite know-how.
- Prevent: beginner walkthrough and J01/J03 tests; no tutorial overload, no fabricated personal data.
- Closure: first use can get useful orientation or skip without assistance; preview matches choices and confirmation, no duplicate or silent writes. Q-J01, Q-F03. P1–P3, P5.

### CA-08 — Brain dump is a plain form instead of a thoughtful transformation (High)
- Evidence: 25s: dark textarea, form-like header/save button; original capture workflow must remain safe.
- Corrective: [ ] one calm capture surface, clear consent/status; [ ] review raw capture → proposed editable cards → confirm chosen records → show saved records organized into Today; [ ] introduce signature dissolve/stack transition only after confirmed outcome; [ ] failed or canceled saves keep original/draft and show actionable message; [ ] reduced-motion equivalent.
- Prevent: separate animation state from persistence; explicit write confirmation, no duplicate retry; no fabricated AI parsing or paid AI.
- Closure: prototype with actual empty or founder-supplied non-sensitive text; real pilot acceptance verified with explicit save only; Q-J04, Q-F04, Q-I02. P3, P5, P7.

### CA-09 — Genius lacks visible editorial workflow (High)
- Evidence: founder earlier specified editor, not chat box; current functional candidate is manual context/note, external AI intentionally disabled. No current live proof of all Genius states.
- Corrective: [ ] design readable "select what to review → reviewing selected records → editable proposal → approve/decline" states; [ ] honest progress tied to real processing, no fake streamed AI; [ ] manual workflow full-value, no automatic sends/reads or writes; [ ] future streaming only separately approved, with privacy/caps/fallbacks.
- Prevent: provider and write boundary contract; acceptance tests include disabled/unavailable state.
- Closure: signed-in manual editor preserves source references and confirmation; no external call; Q-J06, Q-F08, Q-S01. P3, P6, P7. Paid/remote intelligence DEFERRED, not a blocker for manual core.

### CA-10 — Learning and building are pages, not connected journeys (High)
- Evidence: 100s Academy and 112.5s program show headers/progress and long page; earlier specs require knowledge→artifact→application and 1.25× read/listen.
- Corrective: [ ] orient at course/lesson, decide listen/read, show lesson map/progress only when useful; [ ] existing read-along controls and transcript fallback, no autoplay; [ ] optional practice, source/version, editable transfer to real manual snapshot or action; [ ] Execution preserves saved project, evidence, links and next step; [ ] support low-capacity pause/reentry.
- Prevent: test J02 end-to-end before expanding course modules; preserve content and manual controls; no fictional completion or forced schedules.
- Closure: one real approved artifact from lesson survives refresh/reentry and source remains traceable. Q-J02, Q-J03, Q-F05, Q-F06. P3, P5, P6.

### CA-11 — Weekly review lacks a meaningful return experience (High)
- Evidence: stated product goal of one-page review from real records; not established by recording or latest code-level tests alone.
- Corrective: [ ] define moved/stalled/drop-or-revise metrics, time window, source records and unknowns; [ ] show three complementary views only when data supports interpretation; [ ] useful empty/insufficient-data state, accessible text/table equivalent; [ ] review actions editable, explicit, no automatic discard; [ ] no judgment or fabricated metrics.
- Prevent: validated aggregation and real source traceability; no synthetic personal chart values.
- Closure: calculations verified against record set, empty state honest, user can make a conscious choice and return. Q-J07, Q-F09. P1, P6, P7.

### CA-12 — Missing purposeful motion and sensory feedback (High)
- Evidence: user asked for physical swipe, reactive glow, focus mode, completion tick, lesson chime and a signature moment; flow appears like ordinary static pages/forms. Full motion/audio not inferred from sampled frames.
- Corrective: [ ] prototype one purposeful transition per scene/action and a focus expansion; [ ] pointer/keyboard equivalent and touch drag, no hover-only interaction; [ ] glow responds to interaction without making text shimmer; [ ] optional local sound, off by default; [ ] reduced-motion profile, OS preference/forced colors suppress nonessential effects; [ ] never delay real work for animation.
- Prevent: design motion table, timing and cues approved; performance checks; no looping decorative distraction or unexpected audio.
- Closure: videos of normal/reduced variants, meaningful outcome announced, no pointer trap, no sound without opt-in. Q-I01–Q-I04, Q-A04, Q-P01. P2, P3, P4, P7.

## C. Accessibility, technical integrity and production

### CA-13 — Accessibility and capacity controls do not demonstrably reshape experience (High)
- Evidence: 75s settings panel is another large form, no documented instant layout change; 62.5s low contrast text risk; founder identified accessibility as luxury feature.
- Corrective: [ ] coherent high contrast, text scaling, density, reduced motion, plain language, focus mode, sound preferences; [ ] settings apply live, persist intentionally, reset predictably; [ ] accessible skip/labels/focus, visible state and noncolor cues; [ ] screen reader and keyboard, 44×44 targets as design aim; [ ] no inaccessible glass over readable content.
- Prevent: accessibility matrix on every screen/state, actual contrast measurement and manual assistive testing.
- Closure: visual comparisons and keyboard/reader checks; measured contrast and zoom/reflow tests. Q-A01–Q-A05. P1–P4, P6–P8.

### CA-14 — Empty/loading/error and reentry lack polished, safe treatment (High)
- Evidence: empty daily/task/calendar states visible at 37.5s; real zero vs unknown, loading/error/retry, recovery and contextual reentry need consistent treatment.
- Corrective: [ ] define state matrix per route; [ ] use meaningful empty action + skip, no data fabrication; [ ] safe loading/error/permission/offline states; [ ] unsaved edits and refresh/return behavior; [ ] consistent success messages only after authoritative result.
- Prevent: state coverage and failure testing for every screen family.
- Closure: real-data/no-data/error/reentry cases and safe account changes pass Q-F01, Q-F03–Q-F10, Q-S02. P1, P3–P6.

### CA-15 — Accumulated CSS and component overrides create regression risk (High)
- Evidence: multiple successive styling passes in `src/index.css`; recording shows mixed pane materials and inconsistent hierarchy. Specific CSS root causes must be confirmed by computed styles.
- Corrective: [ ] inventory selectors, legacy tokens and shared components; [ ] design one semantic token/material layer and layout primitives; [ ] migrate independent UI by screen family, replace conflicting selectors only with proof of behavior preservation; [ ] keep base44/independent boundaries and service APIs untouched; [ ] inspect computed styles and reduce unintended specificity/overrides.
- Prevent: component contracts/story states, visual diff matrix and scoped CSS; no new layer appended solely to mask older layers.
- Closure: no duplicated conflicting design rules for migrated surfaces, reviewed diff, visual/function regression passes. Q-D01, Q-V01–Q-V05, Q-F01. P0, P4, P6.

### CA-16 — Functional and security baseline isn't established as accepted (Critical)
- Evidence: previous functional candidate and 57 early tests, latest focused 21 tests only; current full lint/build/actual persistence and owner isolation not verified. Design acceptance can't replace actual security.
- Corrective: [ ] document test/build and route baseline at exact SHA; [ ] preserve all data service arguments and authenticated session gates/MFA; [ ] verify owner/RLS/private storage with separately approved isolated accounts and direct API negatives; [ ] confirm genuine record lifecycle/export/deletion scope; [ ] review no private data exposed and no auth errors; [ ] preserve lockfile and paid features disabled.
- Prevent: release requires Q-S and functional regression gates plus deploy approval; no design PR changes auth/storage/SQL.
- Closure: all mandatory local checks, independent live authorization and privacy evidence or explicit release block; Q-F01–Q-F10, Q-S01–Q-S06, Q-D01. P0, P5, P8, P9.

### CA-17 — No measurable release/performance budget, production and change controls (Critical process)
- Evidence: prior tests and source commits were mistaken for readiness; browser unavailable; art/backdrop effects could increase load; no signed release evidence here.
- Corrective: [ ] establish baseline and provisional perf targets on founder device; [ ] test responsive layout, art decoding and frame/scroll behavior, reduced motion, no paid network calls; [ ] define release candidate, rollback, monitoring, backup/restore and support; [ ] cost review; [ ] obtain explicit authorization before deployment, public assets, hosting, real schema or user data operations.
- Prevent: single ordered roadmap, append-only logs, immutable release reference, issue/decision control, QA signoff template and stop conditions.
- Closure: release checklist passed; rollback tested in approved isolated context; founder go/no-go captured; Q-D01, Q-P01–Q-P03, Q-S01–Q-S06. P0, P8, P9, P10.

## Root-cause review (not final conclusions)
The dominant systemic failure is not a single bad color: visual effects were applied to preexisting components without a controlled layout and experience contract, exact rendered acceptance, material/token discipline, or gate evidence. Verify technical causes in P0/P4. Correcting individual CSS values without those preventive controls is not sufficient. Preserve the actual record functionality, do not reward checklist completion volume, and do not close findings until the user can experience the correction.
