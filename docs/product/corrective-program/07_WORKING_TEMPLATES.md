# Working templates
Copy only what is needed into the relevant task/PR and 06 logs. Do not save credentials, real private data, confidential recordings or original artwork in Git. Keep evidence references redacted. Every change must answer why, what, how proven, and how to restore.

## Work ticket (one focused slice)
- Ticket / title:
- P task / CA finding / CJ journey / Q test IDs:
- Owner, reviewer, opened date:
- Current branch and exact SHA, worktree clean?:
- Problem and evidence reference (before):
- Approved outcome/ref and acceptance criteria:
- Scope: routes, components, files, records affected:
- Non-goals: no unrelated refactor, cost, production, unauthorized data/permission change:
- Dependencies / blocking decisions:
- Accessibility, data/security, cost, performance impact:
- Steps and tests:
- Rollback/ref to prior checkpoint (no force reset):
- Status: OPEN / IN PROGRESS / BLOCKED / VERIFIED:
- Actual result/evidence and defect links:
- Focused commit/PR; reviewer; approval; next exact task:

## Design and experience approval
- Artifact/version, branch/SHA if applicable:
- Date, reviewer/founder, exact screen/scene and state:
- Private screenshot/video references with actual viewport/browser/theme/settings:
- Material: translucency, depth, metallic edge, contrast, fallback:
- Layout: hierarchy, size, placement, typography, spacing, art crop, visible navigation:
- Experience: beginner clarity, one action, touch/keyboard, focus reentry, feedback, reduced motion:
- Functional boundary: real data/empty states, honest capabilities, no unconfirmed action:
- Decision: APPROVED / REVISE / BLOCKED (no assumed approval):
- Accepted elements, required changes, exact exceptions, affected Q IDs:
- Approved implementation scope / next gate:

## Test evidence record
- Q ID, test date/time (America/New_York), tester:
- Branch/SHA, app build, browser/device/viewport, theme/profile/motion:
- Preconditions/data class (empty, approved private record, isolated technical fixture):
- Steps:
- Expected:
- Actual:
- Result: PASS / FAIL / BLOCKED / NOT RUN:
- Redacted evidence refs / measurements / exit codes:
- Defects and containment / retest date/commit:
- Reviewer/approval:

## Defect or regression
- BUG-YYYYMMDD-NNN; title; CA/P/Q IDs:
- First observed date/SHA/device, baseline before:
- Reproduction, expected, actual:
- Severity/impact / data or cost risk:
- Immediate containment, owner and status:
- Suspected vs verified root cause:
- Correction and prevention:
- Fix SHA and impacted files/tests:
- Retest result plus full regression status:
- Closure reviewer and evidence; reopened dates if regression:

## Scope/decision change
- Decision ID and date:
- Proposed change / reason / alternatives:
- Previous decision or baseline affected:
- Impact: user experience, access/privacy/security, records, cost, scope/timeline, dependencies:
- Proposed revised acceptance/test criteria and rollback:
- Founder decision and exact allowed scope: approve / decline / defer:
- Updated files/checklist IDs, affected previous approvals requiring re-review:
- Implementation commit only after approval:

## Focused PR / merge review
- Ticket and reference SHA, comparison target:
- What changed / what explicitly did not:
- Completed task(s) and evidence; tests run including exit codes; tests NOT run and reason:
- Visual compare link and founder acceptance if relevant:
- Data/security/cost/asset implications, dependency diff:
- Unresolved defects and limitations:
- Rollback instructions and prior reference:
- Reviewer decision; expected new SHA; no merge into main or production without explicit authorization:

## End-of-session handoff (mandatory)
- Date, working directory/branch/SHA, clean status, remote tracking:
- Gate active, task IDs verified (evidence) and still open:
- Decisions made and pending founder approvals:
- Files changed, commit(s), tests run and actual results:
- Known defects and obstacles:
- Exact first next task + dependencies; what not to do:
- Cost/production/data changes (none or exact separately approved action):
- Private evidence location/reference; do not paste secrets:

## Go/no-go and release / rollback receipt
- Candidate SHA, exact approved target and owner:
- P8/P9 gate evidence and security/accessibility checks:
- $0 verification, approved artwork rights strategy, authorized deployment scope:
- Prior known-good version, restoration/recovery owner and test evidence:
- Open risks, accepted low/medium exceptions (none critical/high):
- Founder explicit decision, date, release window; production deployment separately authorized?:
- Actual deployment revision, smoke tests, availability/security/cost observation:
- Rollback triggers and action if necessary; recovered version, post-restore test:
- Release notes, monitoring boundaries, maintenance owner, next review:

## Weekly project review (development process, not app user data)
- Delivered verified items / evidence:
- Still-open gate and blockers:
- New regressions / root causes:
- Changed decisions / scope / cost:
- Next one accountable slice:
- Retain, revise or defer scope only with founder decision:
