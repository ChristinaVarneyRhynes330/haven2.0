# Implementation roadmap and master checklist
**Single progress tracker | Revision 1 | Current gate P0.** Tasks are ordered by dependencies, not estimated dates. One active implementation slice at a time. The founder approves gate transitions; developer performs and records actual evidence. Check a box ONLY after meeting its evidence requirement, record date/SHA/Q results in the log, and preserve past approvals when reopening a regression. Blocked/deferred tasks remain unchecked. Approved scope changes update this file and affected specifications together.

## P0 — Protect and establish the baseline (active)
Dependency: none. Owners: developer; founder confirms actual local experience.
- [x] P0-01 Identify remote branch/commit baseline and compare ancestry; record main, migration and design refs in README and logs. Evidence: GitHub branch/tree inspection at kickoff; actual local SHA still open.
- [ ] P0-02 Founder review corrective program; record scope, deviations and P0 approval.
- [ ] P0-03 Verify local directory, current branch, exact SHA, clean status, safety of any uncommitted changes; capture before screenshots/video with viewport, theme, art choice, profile settings. Do not overwrite user work. Q-D01, Q-V01.
- [ ] P0-04 Inventory existing local art files, dimensions, sizes, script, ignore rules, current fallback and approved sharing boundary; confirm all five can load privately. Q-F02, Q-S05.
- [ ] P0-05 Run clean dependency install when necessary, complete migration tests, lint, independent build, audit, boot local app; record outputs/exit codes and unresolved findings. Q-D01, Q-P02.
- [ ] P0-06 Verify route and service inventory against protected migration candidate; document difference between functional and design branches, recurring style overrides, design-related changes and all existing defects. Q-F01, Q-D01.
- [ ] P0-07 Establish security/config boundary: intended dev project identity, public-key-only client, MFA/owner/RLS/storage review, disabled paid integrations; no real changes. Q-S01–Q-S06. Live tests remain separately authorized.
- [ ] P0-08 Record baseline defect severities, owners and evidence; freeze current checkpoint; agree which known baseline issues must be fixed to begin prototype and which block release.
**Exit:** P0 evidence packet with local exact SHA, build results, before captures, and protection decisions. Critical security/build blockers addressed or phase explicitly limited to non-connected design research, still blocking production. Founder confirms P0 exit.

## P1 — Experience architecture and design brief
Dependency: P0 exit. Owners: design/developer, founder approves.
- [ ] P1-01 Approve audience/context, HQ–Academy–Execution roles, existing eight-department map, terminology and intended outcomes. CA-06, CA-07, CA-10.
- [ ] P1-02 Map every existing route to a screen family, purpose, primary/secondary action, navigation, states and real-data source; document unsupported fields, no feature regression. Q-F01, Q-F03–Q-F10.
- [ ] P1-03 Wireframe first-run, daily, capture, learning-to-building, low-capacity reentry, focus, Genius and review journeys including failure/empty states. CA-07–CA-14.
- [ ] P1-04 Define beginner comprehension, reading/listening, permissions/confirmation, no-mock and zero-cost behavior; review disabled/manual AI and review metric definitions.
- [ ] P1-05 Agree screen-size, density, touch, accessibility, motion and performance criteria. Q-A01–Q-A05, Q-P01–Q-P02.
- [ ] P1-06 Inventory artwork and define intended scene roles/crop constraints; approve image usage scope, not visual look yet. CA-04.
- [ ] P1-07 Confirm functional scope, non-goals and parity matrix; identify any new data schema needs as separate proposals, not authorized changes.
**Exit:** approved journey/route map, wireframes, vocabulary and acceptance criteria. No production CSS implementation yet. Corresponds to earlier G0/G3 planning.

## P2 — Visual direction and art/material approval
Dependency: P1 exit. Owner: designer/developer; founder is design authority.
- [ ] P2-01 Create comparable rendered concepts A/B/C using same core hierarchy, same viewport and local art; include readable empty first-run, HQ/Academy/Execution frames.
- [ ] P2-02 Test real transparent glass and precise metallic accents across art patches; compare opaque fallback; measure contrast and demonstrate dark/light. Q-V02, Q-V03, Q-A02.
- [ ] P2-03 Review responsive composition, type/sizing/placement, art focal crops and visible adjacent navigation labels. Q-V01, Q-V04, Q-V05.
- [ ] P2-04 Founder review; record rejected elements, selected composition(s), palette/type/material/art decisions, specific screenshots and remaining reservations; revise only documented issues.
- [ ] P2-05 Freeze selected visual references, token proposal and exact artifact/version; verify no art upload or fake personal data. Q-S05.
**Exit:** founder approves exact high-fidelity reference set. Earlier G1; CA-01–CA-05, CA-12–CA-13. Not a code or production approval.

## P3 — Interactive experience prototype
Dependency: P2 exit. Owner: designer/developer; founder uses it.
- [ ] P3-01 Build isolated interactive prototype (no production data/backend/paid calls) against approved frames; use honest empty states and real existing curriculum or non-sensitive founder-supplied text only.
- [ ] P3-02 Demonstrate touch swipe, buttons, keyboard, focus entry/return and browser back; art continuity and accessible reduced-motion fallback. Q-I01, Q-I03, Q-A01.
- [ ] P3-03 Demonstrate five optional question screens, preview and explicit confirmation; pause/resume and skip without loss. Q-J01, Q-J03.
- [ ] P3-04 Demonstrate capture preview/edit/confirm choreography, Today ordering, manual editor and meaningful review empty state. Q-J04, Q-J06, Q-J07.
- [ ] P3-05 Demonstrate Academy → lesson → practice/artifact → Execution, text/audio preferences and detail focus. Q-J02, Q-J05.
- [ ] P3-06 Test all viewport targets, accessibility controls in real use, timing, contrast, optional sound, responsive cases and errors. Record video/screenshots and limitations.
- [ ] P3-07 Founder acceptance by journey; record exact prototype version and decisions; resolve open critical/high experience issues before integration.
**Exit:** approved interactive experience, reference version and test evidence. Earlier G2. Prototype itself does not assert persisted data. P4 integration is now eligible.

## P4 — Design-system and navigation foundation
Dependency: P3 exit and P0 technical readiness. Owner: developer.
- [ ] P4-01 Review existing CSS/components; isolate reusable tokens and layers; map old conflicting rules and remove only proven superseded rules.
- [ ] P4-02 Implement approved typography, spacing, glass/metal, semantic color, controls and focus state; both themes and fallback without layout shift.
- [ ] P4-03 Implement scene artwork mapping/local manifest/fallback, responsive crops, efficient load and preference persistence without uploads.
- [ ] P4-04 Integrate shared shell, route access, compact nav, swipe safeguards, keyboard/click alternatives, state restore; preserve deep links/auth guard.
- [ ] P4-05 Implement preferences for density, contrast, motion, plain language where supported; verify immediate reshape, system overrides and persistence.
- [ ] P4-06 Test representative screens before broad changes; screenshot side-by-side against P2, all core tests and contrast/keyboard/viewport checks. Q-V01–Q-V05, Q-A01–Q-A05, Q-D01.
- [ ] P4-07 Review exact changes and focused commit; founder confirms real material/scale/placement and nav; rollback path recorded.
**Exit:** approved rendered foundation in real app; no functional regression. CA-01–CA-06, CA-12–CA-15.

## P5 — Vertical slice: actual private use
Dependency: P4 exit; data writes require approved dev environment and explicit user actions. Owner: developer, founder tests.
- [ ] P5-01 Integrate new entry/onboarding/HQ with actual profile and existing services; skip/preview/confirm validation and no duplicate saves.
- [ ] P5-02 Integrate real brain-dump capture, preservation, editable manual plan preview, explicit save and Today state; safe retry; no paid AI.
- [ ] P5-03 Integrate Academy lesson and existing learning progress with accessible text/audio when available; actual manual financial learning snapshot or approved artifact to Execution.
- [ ] P5-04 Integrate task/project/focus open, complete, reentry and back navigation without deleting/rescoping records.
- [ ] P5-05 Verify actual reload/reentry, empty/error states, account switch handling and safe persistence of explicit choices; separately approved private QA workflow.
- [ ] P5-06 Execute Q-J01–Q-J05, applicable Q-F/Q-A/Q-S checks, full migration tests, lint, build, route parity and rendered comparisons.
- [ ] P5-07 Founder uses one useful real end-to-end journey (or safe empty path where no records); review exact evidence and approve. Do not manufacture data.
**Exit:** one verified actual end-to-end slice, not just navigation. Earlier G4; CA-06–CA-08, CA-10, CA-14, CA-16.

## P6 — Expand to all screen families without losing functional parity
Dependency: P5 exit. Owner: developer, founder reviews each family.
- [ ] P6-01 Finish HQ / Today / life areas / workspace / rituals; verify real records and honest states.
- [ ] P6-02 Finish Academy / Learn / library / Program; validate progress, resource availability and continuity.
- [ ] P6-03 Finish Execution / tasks / projects / systems / financial and income labs; actual record behavior.
- [ ] P6-04 Finish cognitive / decisions / future self / research / vault; respect privacy and permission.
- [ ] P6-05 Finish capture details / Genius manual / review data primitives; preserve source and decision links.
- [ ] P6-06 Finish search, calendar, notifications, settings, more; route parity and cross-environment navigation.
- [ ] P6-07 Finish identity and recovery pages without auth-flow or MFA regressions; distinct error states and focus.
- [ ] P6-08 Verify every route family/state, viewport and preferences; per-family evidence, focused commits, log exceptions.
**Exit:** route matrix complete, core functionality and state behavior verified; earlier G5. CA-04, CA-05, CA-09–CA-11, CA-13–CA-16.

## P7 — Signature craft and return value
Dependency: P6 exit, with P3 behavior already approved. Owner: developer; founder approves final experience.
- [ ] P7-01 Refine capture-to-Today choreography around actual save success; no wait or motion trap, immediate reduced-motion equivalent.
- [ ] P7-02 Refine focus expansion, reactive glow and environment swipe transitions with predictable input, state and performance.
- [ ] P7-03 Add approved optional sound feedback only with opt-in, silent default and accessible alternative.
- [ ] P7-04 Deliver manual Genius editor context, inspectable proposals, editing and explicit apply; verify no fake processing or unauthorized calls.
- [ ] P7-05 Deliver weekly real-record review, validated measures, no-data/insufficient records, explicit revise/drop decisions.
- [ ] P7-06 Validate all journeys with founder, capture normal/reduced motion and measured render results, route and persistence regression.
**Exit:** signature experience accepted in application. No paid AI enabled: previous G6 remains explicitly deferred, feature disabled honestly. CA-08–CA-13.

## P8 — Integrated verification and regression closure
Dependency: P7 exit. Owners: developer and founder; independent reviewer if available.
- [ ] P8-01 Re-run entire functional/route/auth migration suite, dependency audit, lint and independent production build; log versions and exit codes.
- [ ] P8-02 Execute all Q-V, Q-A, Q-I, Q-J visual/interaction/journey tests against same exact SHA, normal/high contrast and reduced-motion.
- [ ] P8-03 Execute Q-F01–Q-F10 real workflow checks; verify saved/unsaved, refresh, failure recovery, route parity.
- [ ] P8-04 Execute approved isolated security/authorization checks Q-S01–Q-S06 (separately authorized accounts/data; no production); record redacted evidence.
- [ ] P8-05 Verify performance/boot/reliability and recovery budgets Q-P01–Q-P03 on agreed devices; no actual secret logging, no cost.
- [ ] P8-06 Triage all defects; fix in isolated tickets; repeat impacted and full regression as needed; no critical/high blockers open.
- [ ] P8-07 Founder approves actual app against P2/P3; capture evidence with immutable SHA and unresolved low/medium risk decisions.
**Exit:** integrated candidate evidence complete. Lack of environment/test access blocks gate; do not silently waive. CA-13, CA-16, CA-17.

## P9 — Release-readiness without deployment
Dependency: P8 exit. Owners: developer, founder.
- [ ] P9-01 Freeze release candidate SHA, dependency lock and configuration manifest (names only); derive build from candidate; no new features.
- [ ] P9-02 Document intended target, free-tier availability, hosting/security headers, environment isolation, secrets, logs, data handling, maintenance and ownership. No account or service changes.
- [ ] P9-03 Verify reproducible build and rollback in approved isolated context; preserve prior revision and recovery procedures, no destructive migration.
- [ ] P9-04 Review release checklist, privacy, artwork rights, accessibility, scope, testing, open risks and zero-cost ceiling; document no-go criteria.
- [ ] P9-05 Obtain founder go/no-go on exact candidate. Separate authorization required before any deployment, merging main or production changes.
**Exit:** release-ready candidate only if all criteria and approval recorded. Earlier G7 readiness, CA-16–CA-17.

## P10 — Production and maintenance (NOT authorized)
Dependency: P9 exit AND separate explicit release authorization, including deployment target, cost and data boundary. Owners: founder and authorized operator.
- [ ] P10-01 Record approved release change window, target, rollback trigger, operator, exact candidate and zero-cost verification.
- [ ] P10-02 Apply only explicitly authorized deployment procedure; no unexpected schema or production data modification; record actual resulting revision.
- [ ] P10-03 Verify approved smoke tests, sign-in/privacy boundaries, core navigation, art licensing, accessibility, costs and availability without modifying real private data merely to test.
- [ ] P10-04 If blocker, stop/rollback using approved plan; confirm restored behavior and log incident. No force pushes or improvised DB rollback.
- [ ] P10-05 Document release evidence, known limitations and next maintenance owner; schedule manual review of security, dependencies, reliability, accessibility and cost as approved.
- [ ] P10-06 For each subsequent change: new ticket, baseline, impact assessment, tests, versioned release and retrospective; reopen failed items, never regress silently.
**Exit:** verified approved production release, ongoing maintenance under same controls. No part of P10 is approved by this planning request.

## Crosswalk and tracking rules
| Original delivery gates | Corrective phases |
|---|---|
| G0 product scope | P0, P1 |
| G1 high-fidelity visual target | P2 |
| G2 interactive experience prototype | P3 |
| G3 security/data architecture | P0, P1, P5, P8 |
| G4 vertical slice | P4, P5 |
| G5 core systems | P6, P7, P8 |
| G6 optional intelligence | Deferred; separate cost/privacy/approval before activation |
| G7 release | P8, P9; P10 separately authorized |

Progress is determined by mandatory tasks VERIFIED, not number of commits. Each CA in the corrective register maps to P phases and Q tests. Prior records remain historical; log reopened issues and rerun evidence. No deadline promises until P0–P3 establish scope and actual environment capabilities.
