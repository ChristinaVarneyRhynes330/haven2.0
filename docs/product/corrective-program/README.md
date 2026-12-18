# HAVEN 2.0 — Corrective Program & Delivery Control Center
**Rev 1 | 2026-12-16 (America/New_York) | Planning baseline — implementation paused**

## Read this first

**Objective:** transform HAVEN from a collection of visually decorated tools into a coherent, private, neurodivergent-first human-development environment. Retain the real functional foundation; redesign the visual and interaction architecture intentionally; prove the experience in a rendered prototype before integrating into live application screens.

**Current gate: P0 — evidence and alignment.** The founder requested this corrective program after rejecting the visible design and lack of experience. No visual target is approved for implementation. The next action is to capture the exact running revision, review this program, and agree on the experience and design acceptance contract. Do not start another application restyling pass. All checkboxes that depend on live or founder evidence remain open.

## Start here, then follow the sequence

| Document | What it controls | How to use |
|---|---|---|
| [01 — Corrective action register](01_CORRECTIVE_ACTION_REGISTER.md) | Findings, root causes, containment, corrective and preventive work | Read the relevant CA-ID before opening any implementation ticket |
| [02 — Experience and journey specification](02_EXPERIENCE_AND_JOURNEYS.md) | Screen purpose, information architecture, routes, transitions, real-data behavior | Use as scenario and interaction contract |
| [03 — Visual and interaction specification](03_VISUAL_AND_INTERACTION_SPEC.md) | Palette, type, grid, optical material, artwork, motion, screen targets | Build and approve visual evidence against this; proposals are not approved designs |
| [04 — Implementation roadmap and checklist](04_IMPLEMENTATION_ROADMAP.md) | **Single source for progress**: ordered phases, dependencies, tasks, gates, owners and evidence | Mark only completed and verified tasks; start with the first open blocking item |
| [05 — QA, regression and release gates](05_QA_AND_RELEASE_GATES.md) | Acceptance matrix, build/test protocol, accessibility, security, costs, rollback | Execute at each affected phase; no release on a checklist alone |
| [06 — Decisions, risks, changes and evidence](06_PROJECT_LOGS.md) | Append-only decision history, risks, defect and evidence registers | Update during every work session; remember why decisions were made |
| [07 — Working templates](07_WORKING_TEMPLATES.md) | Implementation ticket, design approval, QA evidence, change request, PR and handoff templates | Copy for each work item; keep entries private/redacted |
| [08 — Visual construction and screen layout contract](08_VISUAL_CONSTRUCTION_CONTRACT.md) | Founder concept register, measurable grid/typography/material, screen layouts, responsive behavior and explicit visual decision gates | Proposed refinement of 02/03; approve real rendered evidence at P2/P3 before app integration |

Previous source specifications remain authoritative for product intent: [Master Blueprint](../MASTER_BLUEPRINT.md), [Experience Architecture](../EXPERIENCE_ARCHITECTURE.md), [Visual Architecture](../VISUAL_ARCHITECTURE.md), [Delivery Gates](../DELIVERY_GATES.md), [Functional Acceptance Gate](../FUNCTIONAL_ACCEPTANCE_GATE.md), [Functional Completion Candidate](../FUNCTIONAL_COMPLETION_CANDIDATE.md), [Authentication Acceptance Gates](../../migration/AUTH_ACCEPTANCE_GATES.md). The corrective program operationalizes and sequences those documents. Where prior documents propose synthetic populated design screenshots, a particular palette, local-only prototype qualities or unapproved mappings, this program and the founder's current direction govern the corrective work: **no mock personal records, no unapproved visual implementation, no invented completion, no production mutation.** Isolated automated/security test fixtures are a separate technical verification activity, not personal UI content.

## Configuration control

| Reference | Verified repository HEAD at planning kickoff (2026-12-16) | Purpose |
|---|---|---|
| `main` | `f55a901f2aefebd464147cdcdec7b919db26d7c3` | Preserve; no merge, force push or production deployment |
| `migration/independent-stack` | `b71979a7ad3b3caf708a22e5573bb591ad7869b4` | Functional implementation candidate; do not modify as part of this design correction |
| `design/atelier-preview` | `ae0eadcad02ee6e5b87d415a14b058df89aab3a6` | Most recent attempted design, code-only tested; visual acceptance OPEN |

The design branch was eight commits ahead of, and zero behind, the functional branch at this snapshot. This is ancestry information, not proof of parity. The founder's 138.9-second supplied screen recording shows the earlier global atmosphere version (UI strings match the earlier implementation, not the most recent commit); the recording's actual local SHA was not captured. It shows installed artworks and Editorial contrast selected. Do not assert the final commit was visually accepted or that the founder's checkout matches GitHub. Preserve the design branch as an auditable checkpoint; do not delete history to start over. This planning pack is a documentation-only commit on the design branch.

Prior evidence: 57/57 migration tests passed in an earlier local run, the founder reported zero npm audit findings after dependency cleanup, and 21 focused art/navigation/preferences tests passed in the last design change. None of those results substitutes for a fresh full suite, lint, independent build, browser/touch checks or live authorization checks at the baseline. The prior browser renderer was unavailable and loopback inaccessible. Owner-scoped functional workflows exist as implementation candidates but are not declared release-ready. No production approval.

## Scope and hard constraints

- $0 development-only budget; no paid service, credit use, provider AI, deployment, new database, production changes, schema mutation, public links or asset uploads without separate explicit authorization. No credentials in docs, source control or screenshots.
- The original Base44 app and production projects are references only. Preserve working independent Supabase authentication, identity/MFA boundaries, RLS/storage policies, route environment and user records.
- Do not reset accounts, delete, seed fictional personal data, auto-complete learning, auto-create tasks on transition, or modify genuine records to stage a demo. Use honest empty states, existing curriculum, approved local assets and optionally founder-selected existing records privately. Isolated test accounts/fixtures permit only separately authorized security testing.
- The founder owns experience approval and release decisions. Developers (human/agent) implement, run checks and record actual evidence. The same person can fill multiple roles but design acceptance remains explicit. If a reviewer or platform is unavailable, mark BLOCKED; do not claim independent validation.
- Existing artwork is local; do not commit the five-piece collection or the founder's recording. Any published asset must have a rights/sharing decision. Use no identifying or sensitive content in repository evidence, including test exports.
- Accessibility, transparency, agency, choice and beginner clarity are functional requirements, not optional polish. No requirement to reorganize an entire life before receiving help.
- No dependency changes, migration merges or broad CSS/application refactors hidden inside documentation or individual visual fixes. Maintain the independent app boundary and existing Base44 behavior.

## Change-control rules

1. Read this README and open [roadmap](04_IMPLEMENTATION_ROADMAP.md), [decisions and evidence](06_PROJECT_LOGS.md), plus the relevant specification and test matrix **before changing files**.
2. Identify the first open task whose dependencies are satisfied. Write a work ticket using the corresponding P/CA/J/Q IDs, baseline SHA, scope, expected result, explicit non-goals and rollback before implementation.
3. Capture the actual before state privately; verify the clean working tree, branch and file paths. Do not assume the remote commit matches the user's screen. Stop if uncommitted work would be overwritten or a newer change conflicts.
4. For UI: generate a real rendered evidence package at the specified viewport, compare with the approved design, and obtain the founder's approval at P2/P3 and on any material change. Text-only claims, design images alone, tests of helper functions and “CSS added” are insufficient. If rendering is unavailable, gate stays blocked; provide the exact local evidence request.
5. For code: keep a focused commit; run relevant tests and full regression gates; document new or changed files, data/permission implications, costs, actual outputs, known gaps, QA status and rollback. Never force-push or commit artwork/passwords/exports.
6. Update the checklist only when evidence meets completion criteria. Log decisions, deviations and defects as discovered, not retrospectively as a success story. A failed later regression reopens the affected item; retain historical approval evidence. Never mark a blocked or deferred item checked.
7. Request explicit founder approval for gate progression and separately for any release, cost, public assets, real schema/data mutation or production step. A “proceed” authorizes the next clearly described phase only; it does not waive security, data privacy, cost or all later approvals.
8. At end of session write handoff: branch, SHA, completed task(s), evidence, open defects, next exact task, gate and blocker. Continue from this record rather than rewriting a new plan.

## Status meanings (roadmap owns progress)

- OPEN: not started; no checkbox.
- IN PROGRESS: work underway; no checkbox.
- BLOCKED: cause, owner and resolution in log; no checkbox.
- VERIFIED: actual evidence matches acceptance criteria; checkbox may be marked only then.
- APPROVED: required human approval recorded on that verified revision; no approval inferred.
- DEFERRED: explicit scope decision and safe alternative recorded; no checkbox, no misleading UI.

**Exit rule for every phase:** all mandatory tasks verified, no open critical/high blocking defects, gate review documented with exact revision and evidence; anything deferred must be formally scoped out with rationale. See [04](04_IMPLEMENTATION_ROADMAP.md). A partial test count, generated mockup, or Git commit alone cannot move the gate. The production scope and dates are not committed estimates; the only active gate is P0.
