# Decisions, risks, changes and evidence
Append dated entries; do not silently rewrite historical decisions or claim completion. This register tracks rationale and evidence, while 04 is the single checklist. Dates are local America/New_York, not a delivery forecast.

## Decision register
| ID | State | Decision / rationale | Source / approver |
|---|---|---|---|
| D-001 | CONFIRMED | Independent stack development, preserve main and existing production; $0 only; no credentials exposed | Founder prior instructions |
| D-002 | CONFIRMED | Develop functioning product first; do not use visual changes to hide missing functionality | Founder prior direction |
| D-003 | CONFIRMED | Tailored to founder, no mock personal data | Founder prior direction |
| D-004 | CONFIRMED | High-tech editorial elegance; reactive glow, immersive artwork, touchscreen/swipe | Founder direction and supplied artwork/wireframes |
| D-005 | CONFIRMED | Earlier visual result rejected: insufficient art integration, glass/translucency/metallic effect, color/sizing/placement and experience | Founder feedback and recording |
| D-006 | CONFIRMED | Establish corrective action plan, ordered roadmap, checklist and documentation before further development/production to prevent regression | Founder 2026-12-16 request |
| D-007 | PROPOSED | Gate structure P0–P10, assign roles, freeze visual approval prior to integration | This program; founder P0 review needed |
| D-008 | PROPOSED | Visual concepts, exploratory palette, five art scene candidates and exact token/material treatment | 03; approve P2 after rendered comparison |
| D-009 | PROPOSED | Five optional beginner-first prompts, signature capture, focus and review metric behavior | 02; approve P1/P3; verify actual fields |
| D-010 | PROPOSED | Performance budgets, supported test devices and visual criteria | 03/05; agree P1 |
| D-011 | DEFERRED | Paid/remote AI activation, extra service spend, production deployment, new DB schema/data mutation, public art upload | Prior $0 and safety scope; separate approval required |

## History / change log
| Date | Ref / work | Outcome |
|---|---|---|
| Before corrective plan | Main accidentally advanced then restored to f55a901; backup and migration branch preserved | Founder terminal confirms branch recovery; do not re-run force push |
| Before corrective plan | Functional migration candidate b71979a7ad3b3caf708a22e5573bb591ad7869b4 | Existing developer implementation; full fresh verification pending |
| Before corrective plan | Design iterations including earlier atmosphere selector and latest ae0eadcad02ee6e5b87d415a14b058df89aab3a6 | Founder rejected recorded design; latest remote render not visually verified |
| 2026-12-16 | Rev 1 corrective planning pack, parent ae0eadcad02ee6e5b87d415a14b058df89aab3a6 | Docs-only; scope, CA register, roadmap, visual/experience criteria, Q gates, templates; no app change or deployment. Record committed SHA in next session handoff from git log, not as a guessed value |

## Evidence ledger (existing evidence, not new QA passes)
| ID | Evidence | Supports | Limitation |
|---|---|---|---|
| E-001 | Founder screen recording, ~138.9s, 1366×720 screen, estimated 1350×600 content | CA-01–CA-15 as observed/reported; screenshots/timepoints in CA register | Actual local SHA missing; earlier atmosphere behavior, not latest commit verification |
| E-002 | Remote GitHub refs and ancestry comparison at planning kickoff | P0-01, baseline preservation | Does not prove local checkout or runtime |
| E-003 | Founder earlier terminal test:migration 57 pass/0 fail and npm audit 0 after dependency change | Historical functional/dependency evidence | Not same SHA or full current checks |
| E-004 | Previously reported 21 focused art/nav/preferences passing tests | Historical code-only evidence | Visual renderer unavailable; live route/auth/P0 checks not completed |
| E-005 | Existing product/migration documentation and route inventory | Prior intent, scope and acceptance architecture | Not runtime verification |
| E-006 | Founder feedback on translucency, metallic appearance, sizing, placements, scheme and lack of experience | CA-02–CA-14 | Subjective but authoritative experience rejection; exact approved replacement not chosen |

Never store private recording/art, token, raw logs with personal data, or sample fabricated personal profile in Git. Reference private evidence IDs with dates/SHA/viewport and leave content on approved local machine. If a user shares actual evidence, keep disclosure redacted.

## Risk register
| ID | Severity | Risk | Prevention / mitigation | Owner / review |
|---|---|---|---|---|
| R-01 | Critical | Design changes drift from approved experience | P2/P3 rendered signoff, compare same revision, stop gates | Founder/developer every visual slice |
| R-02 | Critical | Regression or unintended data/auth/storage effect | Protected branch, tests and Q-S suite, scoped commits and revert | Developer P0/P4–P9 |
| R-03 | Critical | Unauthorized billing or production changes | $0, disable paid integrations, explicit release/cost authorization | Founder/developer each phase |
| R-04 | High | Art hidden/missing, private files committed or published | Local manifest, ignore checks, fallback and rights clearance | Developer P0/P2/P4/P9 |
| R-05 | High | Low contrast, motion discomfort, unreadable small view or touch trap | Actual composited contrast, reduced motion, responsive and touch/keyboard QA | Design/developer each visual gate |
| R-06 | High | Generic workflow or cognitive overload for beginner | Plain language, one action, opt-in/skip/real empty, founder journey testing | Founder/designer P1–P8 |
| R-07 | High | Inaccurate assistant/review, fabricated metrics or unsafe autosave | Manual explicit confirm, real record definitions, retry and deduplication | Developer P5–P8 |
| R-08 | High | Local vs remote revision mismatch, lost work | Check clean status and SHA, no force/reset, evidence labeled | Developer every session |
| R-09 | High | Renderer/live test unavailable → premature pass | Mark BLOCKED; exact local evidence request or alternate approved environment | Developer each gate |
| R-10 | High | Scope or dependency churn hiding regressions | One slice, lockfile/diff review, change ticket, freeze candidate | Developer all phases |
| R-11 | Medium | Overly rigid motion/layout performance budgets | Measure agreed device, adjust with explicit founder review without sacrificing access | Design/developer P1/P3/P8 |

## Current open gaps and follow-through
- Actual local branch and SHA, viewport/theme and current art installation verification.
- Fresh complete build/test/lint/audit and runtime baseline; exact pre/post visual captures and accessible device tests.
- Decision on new visual composition, palette, art mapping, approved tone, navigation and prototype.
- Actual functionality/persistence and auth/owner isolation evidence, including separately approved testing environment/accounts.
- Exact weekly review metric field mapping, availability of existing audio, data capability gaps.
- Hosting/release target, free capacity/cost verification, rights strategy, deployment operator and approval not determined. No production action.

## Defect / regression register
Start with CA-01–CA-17 as open corrective findings; individual reproducible issues receive BUG-YYYYMMDD-NNN. Track severity, first affected revision, steps, expected/actual, impacted tasks and Q IDs, owner, status, fix SHA, re-test, approval. Reopen on any regression; preserve old result history.

## Session handoff — planning kickoff
Date: 2026-12-16. Branch: design/atelier-preview, parent ae0eadcad02ee6e5b87d415a14b058df89aab3a6. P0-01 verified remotely; no other boxes marked. Planning pack prepared for review. No production changes, secrets, artwork, schema, or code in pack. Next task P0-02 founder review, then P0-03 local before evidence and exact SHA; do not restyle. Full app tests and rendering not run for this documentation pack.
