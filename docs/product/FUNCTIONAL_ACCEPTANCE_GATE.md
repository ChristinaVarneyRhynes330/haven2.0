# HAVEN independent functional baseline — acceptance gate before design

Scope: development branch only, $0 local pilot; no production deployment or paid AI. Do not merge main or change Base44, hosted database configuration, or user data for the checks.

## Local commands (PowerShell)
```powershell
cd "C:\Projects\haven2.0"
git switch migration/independent-stack
git pull --ff-only origin migration/independent-stack
npm run test:migration
npm run lint
npm run build:independent
npm run dev:independent
```
Use the existing dedicated development environment file. Do not paste its values into logs, commit it, or change the SDK lockfile unless needed and reviewed. If dependencies are missing, use npm ci with the existing lockfile. The private-repository workflow intentionally does not run hosted builds; the full build must be verified locally before readiness is declared.

## Acceptance checks (use actual records; no seeded mock data)
1. Sign in with the intended development account; verify Headquarters, Today and Life Areas load or report a retriable failure. Open/close navigation at desktop and mobile widths; confirm no blank screen.
2. Onboarding: existing completed profile should not create new data; if incomplete, skip or confirm choices deliberately. Do not reset the account to test it.
3. Brain dump: retain original text, create only explicitly approved candidate records, confirm retry does not duplicate.
4. Financial Lab: blank unknown amounts and zero remain distinct; existing snapshot reopens, expected income excluded, optional confirmed action only.
5. Income Lab and Systems: saved plan and evidence are separate; select a real existing task without duplicating or completing it.
6. Decisions, Future Self and Projects: existing references open, version history preserved, journal can retain a real handoff. Do not create fictional accomplishments.
7. Research and Vault: direct typed and ordinary note retrieval, project research, all record categories, export only with consent; downloaded JSON contains private records and is unencrypted. Verify ownership in the dedicated project; do not create public links.
8. Academy: 30-day program and micro-lessons reopen saved progress, read-along at 1.25x, pause/stop, reveal only on request, no automatic tasks, missing local voice degrades to reading.
9. Genius: explicit record read, choose existing actions, confirm planning note, no external AI requests; legacy conversations open read-only.
10. Confirm sign-out and account boundaries; live cross-owner isolation must be independently tested with authorized dedicated test accounts before any wider release. No production data.
11. Check console and server errors, redacting tokens and private content. Verify keyboard focus, reduced motion, contrast, text scale, mobile navigation and loading/error states.

## Deferred by current scope
Visual overhaul, final atmospheric assets and choreography; external AI/streaming, expanded deep curriculum, word-level narration, timed retrieval scheduling, real document uploads/restore, automated graph computation and cross-device atomic writes. Current state is a functional implementation candidate, not a verified finished production app. All acceptance checks must pass or have a documented blocker before establishing a design baseline. No seeded personal records.
