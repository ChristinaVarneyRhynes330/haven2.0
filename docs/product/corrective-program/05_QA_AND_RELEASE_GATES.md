# Quality, regression, security and production gates
Status: acceptance protocol, NOT completed verification. Every row begins OPEN unless an actual same-version result is logged. Reuse the evidence template in 07. Test against the actual app for integration/release, not just prototype. If a required test cannot run, mark BLOCKED, not pass.

## Acceptance matrix
| Test ID | Verify | Passing evidence |
|---|---|---|
| Q-V01 | Rendered design vs approved version, both themes, all target viewports | Private screenshot pairs labeled SHA/theme/viewport; no unsanctioned divergence or overlap; founder approves actual app |
| Q-V02 | Semantic palette, hierarchy, variants | Approved token map and actual rendered comparisons; visible text/action/selection |
| Q-V03 | Clear glass, metallic highlight, fallback | Art recognizable through diffused panel, fine edge, readable content; no fake opaque beige frame; verified no-backdrop fallback |
| Q-V04 | Art direction, scene compositions | 5/5 local artwork mapped, captured in intended scenes, focal crop and fallback legible; no one-global-image-only presentation |
| Q-V05 | Scale, placement, consistent controls | Clear primary action/heading at 1366×600; no clipping/stacked chrome; all target sizes/zoom accessible |
| Q-A01 | Keyboard/focus | Complete journeys without mouse, visible focus, logical order, no trap, restore focus, Escape/back meaningful |
| Q-A02 | Contrast | Measure actual composited colors on brightest/darkest art, light/dark/high contrast; 4.5:1 normal text, 3:1 large/meaningful UI as applicable; label states not just color |
| Q-A03 | Zoom/reflow/touch | 320 CSS px, 200/400% zoom, target viewports, touch targets; no unintended overflow, obscured control or lost content |
| Q-A04 | Motion/sound/capacity | OS/profile reduced motion respected; no auto audio, mute/default and static equivalent to transitions; immediate settings and accessible feedback |
| Q-A05 | Screen reader and comprehension | Meaningful heading order, names/roles/labels, alerts/status and instructions, form errors; beginner can find next action without jargon |
| Q-F01 | Route inventory and navigation | All listed route families/dynamic deep links work; browser back/forward, direct navigation, fallback, auth guard, state return |
| Q-F02 | Local art and preferences | 5/5 installed paths load in intended contexts; missing file and no blur fallback; settings persist where supported; no network/upload of private media |
| Q-F03 | Identity/onboarding/profile/empty/error | Valid existing workflow, skip/back/resume, only confirmed saves, explicit error and retry, no fabricated record |
| Q-F04 | Capture | Raw draft preserved, editable preview, selected apply only; failed save/partial state, repeat clicks safe, Today reflects actual persisted records |
| Q-F05 | Learning | Progress/lesson/library/program reload, real resources, optional audio/text settings, missing resource handled, artifact/next step traceability |
| Q-F06 | Execution and practical labs | Existing owner records list/read/update only via authorized actions; focus, tasks, projects, financial/income labs correct; empty and recovery |
| Q-F07 | Cognitive/decisions/future self/research/vault/systems | Existing capabilities and scopes preserved; real states, no unexpected writes, permission handling |
| Q-F08 | Genius manual editor | Context disclosed, proposals editable/rejectable, explicit apply, disabled external AI honest, no mock streaming or provider call |
| Q-F09 | Weekly review | Check real-record filters, intervals/status/counts and denominators, empty/insufficient state, explicit decisions; no fabricated chart |
| Q-F10 | Settings/calendar/search/notifications/more and export links | Existing controls/filters/navigation, real calendar/timezone, preferences persist, correct empty/error, supported export paths |
| Q-J01 | First use | Founder can enter, understand next step, skip or confirm first-day preview; no duplicate/unapproved creation |
| Q-J02 | Learn → apply → execute | Lesson to real approved artifact/next action, correct persisted progress and explicit action; return/reload |
| Q-J03 | Low capacity and reentry | Pause/resume, choose reduced density, understandable next step, no shame, no loss or phantom progress |
| Q-J04 | Brain dump → Today | Actual preservation, preview and confirmation; ordered approved changes, failure handling |
| Q-J05 | Spatial navigation → focus → return | Touch and keyboard show same intended path, restore orientation/context, no input interference |
| Q-J06 | Genius editorial journey | Actual manual/authorized state; selected context, user edits or rejects, no hidden writes/provider transmission |
| Q-J07 | Weekly return | Real measures or honest empty state; identify movement, stall and possible explicit revise/drop decision |
| Q-I01 | Swipe and alternative navigation | Physical touch when available, keyboard/buttons, vertical scroll and form use; no accidental navigation/double event; documented device |
| Q-I02 | Signature capture sequence | Actual success-driven stack/transition, immediate skip, reduced-motion equivalent, no duplicates |
| Q-I03 | Focus expansion | Open/close with same task and return context, keyboard focus and touch; no unrequested changes |
| Q-I04 | Sound feedback | No sound before opt-in; successful action only, disable/mute, equivalent visual; original/licensed source |
| Q-S01 | Auth and data visibility | Signed-out/expired/unverified sessions cannot read/write protected data; no sensitive display/leak; recovery/PKCE routes preserved |
| Q-S02 | Owner isolation/account switch | Authorized isolated test accounts A/B; owner RLS read/write isolation, reject overrides, switch/token mismatch cannot return records; fail closed |
| Q-S03 | MFA and private media | Required AAL/MFA enforcement, private storage owner scope, signed access only as appropriate; wrong-owner denied, test policies verified |
| Q-S04 | Export/delete/restore safety | Verify supported owner-only export completeness, confirmation before destructive action, isolated test only; assess restore procedure and limitations; no real-data deletion |
| Q-S05 | Assets/secrets/config | Local artwork and sensitive logs ignored, no credentials/secret keys in code or evidence, no production endpoints changed; public client key only |
| Q-S06 | Cost/production boundary | Intended dev project, zero paid provider calls, no remote AI enablement, no prod/migrations/new services/deployment without separate authorization |
| Q-D01 | Reproducible development | Exact branch/SHA, clean status, lockfile consistency, full relevant test suite, lint, independent build, audit; review diff and scope; failures attached |
| Q-P01 | Perceived speed and motion | Proposed budget: common nav/focus feedback within 100 ms on agreed device, animations smooth without blank/jump or blocking, signature ≤2 sec; measure/report, reduce effects if needed |
| Q-P02 | Boot/render/recovery | Proposed budget: useful shell within 3 sec cold local load on agreed device with documented conditions, responsive after load; no unhandled console errors, safe missing media/offline/failure behavior |
| Q-P03 | Release reliability/rollback | Reproduce build, candidate manifest, approved smoke and rollback rehearsal in isolated context; monitoring and rollback triggers recorded |

Numbers in Q-P01/Q-P02 are proposed targets pending device/network measurement and P1 approval; do not claim benchmark results now. Test time separately for local/cold/warm conditions; never disguise slow operation using fake progress.

## Local repeatable test protocol (PowerShell)
Run only in the correct local project and approved branch. First inspect and stop if unexpected changes, branch or worktree. Do not run resets, force-pushes or merge blindly.

    Set-Location "C:\Projects\haven2.0"
    git status --short
    git branch --show-current
    git rev-parse HEAD

When working tree is clean and design branch is the intended branch, pull only fast-forward:

    git switch design/atelier-preview
    git pull --ff-only origin design/atelier-preview
    git rev-parse HEAD

When implementing app changes, use project scripts from the exact revision. Dependency install only when needed, with lockfile intact. Audit requires registry access; do not automatically force upgrades.

    npm ci
    npm run test:migration
    npm run lint
    npm run build:independent
    npm audit
    npm run dev:independent

Run commands individually and capture exit codes; don't presume earlier commands passed. Open local independent URL shown by runtime (baseline expected loopback port 4178). For build preview use npm run preview:independent if appropriate. Stop running server with Ctrl+C when done. Do not print env files or tokens. For docs-only commits run link/structure/diff checks; do not claim application tests were rerun.

## Test evidence rules
- Evidence: record Q ID, date/time in America/New_York, test owner, git SHA, environment/browser/device/viewport, theme, profile/motion, preconditions, steps, expected and actual results, pass/fail/blocked, redacted links and defects.
- Actual visual evidence: capture screen at requested width and height, before and after, actual visible pixels and interaction video; CSS source, image-only concepts and helper unit tests are insufficient.
- Test surfaces: 1366×600, 1280×600, 1440×900, 1920×1080, 768×1024, 390×844, reflow 320 CSS px, zoom 200/400%, normal/reduced motion, dark/light/high contrast. Document browser and real touch availability, use desktop emulation only as supplementary evidence.
- Data: use signed-out/empty and real user-authorized local content without staging fake personal records. Technical unit fixtures stay in test harness; separately approved isolated QA accounts for permission/persistence tests. Never edit real records solely for a test, or expose names, credentials, personal documents, financial or account data in screenshots/logs.
- Verify exact SHA: prior results and founder feedback are historical; apply relevant retests after every change. If no renderer/live dev access, ask for exact local recorded evidence, mark visual/security gate BLOCKED. Do not label code-only checks as integration passes.
- Critical: data/security incident, cost/production violation, broken auth or release integrity. High: functionality, critical accessibility, unusable layout or core journey. Stop and remediate both before next gate; medium/low tracked with owner and accepted risk, never quietly waived.

## Release readiness and production controls
- [ ] Exact candidate commit, lockfile and redacted configuration manifest pinned. No unrelated diff or undocumented behavior change.
- [ ] P0–P8 gates and mandatory Q rows complete on candidate or explicitly blocked (blocked means no release); no open critical/high issues.
- [ ] Confirm project/target separate from existing production, current free capacity/no unintended billing, no external AI or paid integration.
- [ ] Review auth/MFA/RLS/private storage, network requests, secrets, safe log handling and export/recovery policy.
- [ ] Verify artwork rights/scope; private works never accidentally included in public deployment. No release without an allowed asset strategy.
- [ ] Confirm accessible smoke checks by real device and keyboard; accept exact founder-reviewed experience.
- [ ] Reproducible build, prior known-good reference, configuration compatibility, rollback rehearsal and recovery owner. Separate reviewed migration plan if ever required.
- [ ] Founder signs go/no-go exact SHA and separately authorizes production operator, deployment target and $0 boundary.
- [ ] After separately authorized release, verify deployed version and smoke checks, monitor error/auth/latency and usage/cost within approved tools. No personal records in monitoring.
- [ ] Rollback triggers: unauthorized access/secret/art leak, unexpected charges, broken sign-in or essential workflow, severe accessibility/availability failures, incorrect data. Stop writes or affected action if approved; restore last known good app through approved target procedure; log incident, verify recovery and communicate. Do not improvise destructive database rollback or force-push.
- [ ] Record release receipt, support/maintenance, restoration evidence if needed, outstanding issues, next review. New changes use same roadmap/ticket/gates.
