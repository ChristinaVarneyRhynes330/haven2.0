# HAVEN | Delivery & Acceptance Gates
Companion to [Master Blueprint](MASTER_BLUEPRINT.md). Implementation policy proposal for the migration branch. All statuses below distinguish evidence from intended work.

## Corrective gate sequence (2026-12-16)
The [Corrective Program roadmap](corrective-program/04_IMPLEMENTATION_ROADMAP.md) operationalizes these gates as P0–P10, including a crosswalk to G0–G7 and a single evidence-based task checklist. Start at P0; no new UI implementation before founder approval of rendered concepts and interactive prototype. Use its [QA and release checks](corrective-program/05_QA_AND_RELEASE_GATES.md) and [decision log](corrective-program/06_PROJECT_LOGS.md) to prevent regression. Optional paid intelligence remains deferred; production requires separate authorization.

## Baseline
Source reference d79cc653. Existing independent pilot has auth/data services, an independent build, existing 30-day curriculum, 12 micro-lessons, HQ/Academy/Execution surfaces, and pathway-to-Task code. Prior user output: 57/57 migration tests and zero npm audit findings before the first reconstruction. Latest recorded UI renders. The additional four pathway tests, current build, persistence, full feature parity and cross-account verification are not established by this document. The developer database exists; no database or billing changes made here.

## Release gates (sequence, not estimates)
| Gate | Deliverable | Exit requirement |
|---|---|---|
| G0 Product constitution | Master blueprint, journey and visual specifications | Founder confirms product scope and non-negotiables; resolve any contradictions |
| G1 High-fidelity direction | Three comparable HQ compositions with synthetic context | Founder selects composition; approved both themes, mobile, first-use and return |
| G2 Experience prototype | Connected J01/J02/J03 flow | Demonstrates one meaningful artifact, reentry, low capacity, no-data and error states; reviewed screenshots and interactions |
| G3 Data and security design | Reviewed domain schema and migration plan | Owner-scoped relations, RLS/storage, export/deletion, rollback, uniqueness and provenance; real two-user test plan; explicit approval before live mutation |
| G4 Vertical slice implementation | HQ → cash-flow learning → manual snapshot → Execution → resume | Actual database persistence, source version, safe user-confirmed action, reversible/pause flow; no paid AI |
| G5 Complete core | Expand departments, Academy, systems/decisions, vault | Acceptance per department; no pretend features; full manual mode, content review and accessibility |
| G6 Optional intelligence | Consent and quota-controlled Genius | Security and privacy review, durable usage caps, safe fallback, no cost without separate approval |
| G7 Release readiness | Independent build, security and operational evidence | Build, audit, RLS, live auth, storage, export/deletion, accessibility, performance, incident and rollback plans; founder authorizes deployment separately |

Do not conflate a source commit with passing a gate. Do not claim G4 done from a static prototype or G7 from a clean dependency audit. No paid resources or production changes. Keep main intact; branch work with a reviewed rollback path.

## First vertical slice backlog (after G1/G2)
| ID | Outcome | Dependencies | Acceptance evidence |
|---|---|---|---|
| H-01 | Personal HQ orientation and reentry | approved visual concept, profile/learning position | J01/J03 screenshots and browser flow; no generic hero or fake state |
| H-02 | Optional capacity and guided path | H-01, deterministic rules | capacity choice changes suggestion only, no silent writes |
| A-01 | Deep cash-flow lesson | approved lesson contract, content review | plain/deep explanation, example, optional practice, transcript, source and application |
| A-02 | Durable lesson position and source version | reviewed persistence design | refresh and return to saved position, valid fallback if revised |
| E-01 | Manual money snapshot artifact | approved owner schema | known/unknown/zero distinct, persistence after reload, no bank connection |
| E-02 | User-confirmed transfer | A-01, E-01, reviewed relationships | preview/edit/save, source and linked output, no duplicate on retry |
| E-03 | Execution review and recovery | E-01/E-02 | pause, reflect, revise, preserve evidence, no due dates invented |
| P-01 | Cross-owner, auth and record lifecycle | G3 | two synthetic users and direct API negative tests; account switch; export coverage |
| V-01 | Both themes, responsive and accessible | G1, H-01/A-01/E-01 | screenshot diffs, keyboard, screen reader and zoom/reflow, contrast and motion |
| T-01 | Regression and build | all above | unit tests, actual browser integration, audit, independent build, original path regression |

Focus on one meaningful slice rather than expanding every landing page. A task's estimate is not a deadline; a user can stop at any point. Any real SQL migration requires review and appropriate approvals. Test with synthetic records, never confidential family, financial or legal records.

## Quality scorecard (pass/fail with evidence, not invented percentages)
- Purpose: can a person explain what HAVEN does differently from a task manager after first useful interaction?
- Orientation: direct access to current context and next action; no repeated product introductions.
- Connection: a user can trace a concept to a chosen artifact/action and back; no duplicated manual entry.
- Capacity: low-energy/no-data/reentry paths remain meaningful without forced setup.
- Intellectual depth: reviewed content teaches mechanisms and limitations, with deeper exploration and accessible entry.
- Agency: skip, revise, decline, pause, export; no mandatory AI, debt of missed lessons or coercive progress.
- Truthfulness: actual records only; explicit examples; missing/error/loading states; no unsupported outcome claims.
- Privacy: verified owner and RLS, cross-user denial, no secret in code, no unsolicited provider transfers, data lifecycle coverage.
- Accessibility: real keyboard/screen reader/contrast/reflow/reduced-motion/transcript tests, not design-only assertions.
- Visual fidelity: approved screenshot comparison across themes and viewport widths; typography and material hierarchy coherent.
- Reliability: loading/errors/retry, duplicate submission, auth switching, route history, persistence and rollback.
- Cost: free core, no paid calls/provisioning without approval.

Each criterion needs evidence path (test command output, screenshot, test scenario, review note, or migration result), version/commit, reviewer and disposition. A failure blocks the affected gate; limitations are recorded openly.

## Change control
For each implementation PR: reference blueprint section and backlog IDs; state behavior, non-goals, data/privacy impacts, cost impact, test plan/results, screenshots for UI, rollback and remaining gaps. Keep existing routes and records accessible. No broad framework upgrades or database migrations disguised as visual changes. Never commit .env, tokens or test personal data. Avoid force-push, main merge and deployment without explicit approval.

## Decision log
- D001: preserve the original technical foundation and independent migration branch; reconstruct product experience, not a superficial LifeOS reskin. Source: founder agreement during December conversation.
- D002: three environments, eight departments and optional cross-context Genius; neurodivergent-first, zero-resource entry and agency. Source: prior agreed product direction.
- D003: stop additional UI implementation until a governing blueprint and selected high-fidelity direction exist. Source: founder agreement.
- D004 (proposed): first vertical slice cash-flow concept to manual snapshot artifact and reentry; recommended because it exercises all three environments without AI or bank dependencies.
- D005 (proposed): use three comparable compositions in G1; founder selects rather than developer assuming a final layout.
- Open: final visual composition, exact data migration strategy, content review process and provenance, public-release threat model, operational privacy and deletion policy, paid-feature decisions. No implied approval.

