# HAVEN — independent stack migration, phase 1

Status: implementation started; no cutover; no cloud resources created. Baseline: `f55a901f2aefebd464147cdcdec7b919db26d7c3`. Work is isolated to `migration/independent-stack`. The active runtime remains Base44.

## Architecture and dependency inventory
- Keep React 19, TanStack Start/Router/Query, Tailwind, existing JS and curriculum. Keep Cloudflare-compatible deployment initially; evaluate Vercel/Nitro after runtime separation. No deployment initiated.
- `src/api/base44Client.js`, `src/lib/app-params.js`: browser SDK and platform parameters; replace with session-aware independent client.
- `src/lib/data.js`, `useLessons.js`, `useProgram.js`: now call application-owned entity service. Core workspace components, proposal and assistant record operations, and authenticated route CRUD now use the same service; Settings export and memory edits also use it. The existing Settings bulk-delete and logout path remains Base44 until an owner-scoped, atomic purge flow has been designed and tested. Do not remove SDK yet.
- `src/lib/AuthContext.jsx`, `auth-middleware.js`, auth components, `authMfa.js`, `authMfaFlow.js`, `AuthGate.jsx`: migrate login, registration, OAuth, session, recovery, MFA and return-to behavior. Keep account isolation and logout cache invalidation. Supabase auth identity is not a drop-in Base44 user object.
- `src/lib/server-fns.js`, `ai.server.js`: replace InvokeLLM/AI gateway and server auth; validate inputs, outputs, grounded source quotes, rate limits, user approval and context permissions.
- `src/start.js`, `src/server.js`, error-capture modules, `src/routes/__root.jsx`, Vite and Wrangler configs: replace Base44 runtime, virtual document injection, telemetry and deployment dependencies only after alternate runtime is working.
- `base44/entities/`: 15 personal entity definitions and User role definition. Candidate PostgreSQL DDL preserves schema property names, scalar types, enum constraints, required fields and declared defaults. User identities move to auth.users; roles need an independent authorization design.
- No changes to lessons, 30-day curriculum, styles, routes or Base44-managed files in phase 1.

## Implemented code
- `src/services/entity-contract.js`: provider-neutral entity operations and entity-to-table mapping.
- `src/services/entity-service.js`: explicit Base44 binding for compatibility during migration.
- `src/services/supabase-entities.js`: independent CRUD adapter accepting an authenticated user-scoped Supabase client; not wired into live runtime. Supports common equality, boolean not-equal, range and in-list filters, sort and bounded pagination. Unknown operators/options fail instead of returning unfiltered rows.
- `tests/entity-service.test.mjs`: mock-provider tests. Run with `node --test tests/entity-service.test.mjs`. Not proof of real database behavior.

## Database candidate
`docs/migration/schema-candidate.sql` is reviewable DDL, not a CLI-generated or applied migration. It assumes a fresh local Supabase database and auth schema. All 15 tables are owner-only by default, including administrator accounts using ordinary sessions. No anonymous grants. Existing Base44 admin-read exception is intentionally not reproduced; a separately approved and audited support policy is required if needed. Nested arrays remain JSONB initially; nested shape validation, unique owner/lesson and owner/program/day constraints, foreign keys between records, date normalization and duplicate resolution require further design. Existing IDs remain text so references need not be rewritten. System-created metadata is assigned by the database; the client adapter rejects metadata overrides, but candidate DDL now grants INSERT/UPDATE only on application fields (not id, owner or timestamps); test the column privileges and timestamp trigger in a real database before release. RLS is the actual authorization boundary.

## Data migration and verification gates
1. Inventory export capabilities and take encrypted backups outside Git. Map legacy user IDs to new auth UUIDs, preserve record IDs/timestamps and verify ownership/reference integrity; quarantine unresolved rows. Do not import passwords or MFA secrets; use supported account recovery or reenrollment.
2. Create and test a local-only database; use CLI to generate the official migration from reviewed DDL. Confirm table exposure, grants, defaults, constraints and two-user isolation (select/insert/update/delete, including forged owner). Test with anon and real authenticated JWTs; do not use service role to verify user isolation. Run database advisors.
3. Complete SDK call audit and provider conversion. Verify sort, null vs missing, pagination, bulk create, query operators, return shapes, generated IDs and metadata semantics against the original.
4. Implement independent authentication and server request context before selecting the new provider. Keep secrets server-only; never use a service-role client for personal CRUD. Confirm MFA and password reset before switching.
5. Implement independent AI adapter; ensure proposed actions remain user-approved and test duplicate submissions and errors. No calls to paid AI providers without approved configuration.
6. Remove Base44 runtime only after parity tests. Build/lint, browser and mobile checks, all 30 days and lesson progress, tasks, calendar, notes, brain dumps, search, check-ins, Genius, notifications, accessibility and theme regression. Separate development from production.
7. Preview/cutover only after user approval, export reconciliation, backup, rollback and cost review. Rollback: keep original main/Base44 app; never dual-write until designed and tested.

References: https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/reference/javascript/select ; https://supabase.com/docs/guides/api/securing-your-api .

## Current verification limits
No real database, authentication, deployed preview, production build or end-to-end tests have been run. Do not claim that HAVEN is independent yet. No production credentials or data were used. This branch is public like its parent repository; do not commit real personal records or secrets.

## Phase 2 — service boundary and database hardening
- Core route and component conversion is mechanical; exact reverse transformation matched original source for 22 files. No change to operation payloads or UI. Settings non-destructive operations are converted separately.
- Existing export is capped at 1,000 records per entity and omits some learning/profile records from its loop; it is not a full migration backup. Existing bulk-delete also omits these records. Do not use either workflow for migration/cutover; preserve the live behavior until a comprehensive export/purge design is tested. No deletion executed during development.
- Candidate column grants now forbid direct user writes to id, created_by_id, created_date, updated_date. RLS remains the row ownership boundary. Trusted import must use a separate controlled procedure, never a browser service-role key.
- Remaining direct dependencies include auth, storage/voice capture, AI, request middleware, runtime and settings purge. Production parity not verified.
- Run `docs/migration/check-schema-candidate.sql` only against a disposable local database after installing the candidate; it checks catalog structure and effective privileges, not real JWT isolation. Follow with two-user integration tests.

## Phase 3 — authentication boundary started
- `src/services/session-contract.js` and `session-service.js` isolate the existing browser session lookup, logout and redirect semantics; AuthContext now uses that boundary. Existing user shape, anonymous behavior, not-registered errors and outage behavior are preserved. Login, registration, password reset, OAuth, MFA, server bearer-token verification and consent still require independent implementations; no auth provider switch.
- `tests/session-service.test.mjs` covers those session behaviors. `tests/no-direct-entities.test.mjs` guards direct browser SDK entity access except the explicit binding and legacy Settings purge. Run `node --test tests/*.test.mjs`. These tests do not validate the full application or a live database.

## Phase 4 — independent auth and runtime composition (not activated)
- `src/services/supabase-auth.js` implements verified user lookup, password login, registration, signup OTP and resend, reset request, password update, OAuth initiation, MFA challenge verification and session sign-out. Server identity verifies the presented JWT with Supabase getUser and checks authentication assurance; user-editable metadata is never used for privileges. Roles are projected from trusted app_metadata only; ordinary database access remains owner-scoped.
- `src/services/supabase-clients.js` validates standard hosted/loopback endpoints and publishable keys only, creates a browser PKCE client and a stateless per-request client carrying the user's bearer token. No privileged key is required.
- `src/services/independent-runtime.js` composes the entity and authentication providers without changing the active Base44 binding. `.env.example` documents non-secret configuration names. The Supabase SDK is not yet installed or pinned because dependency installation and lockfile generation require an environment with registry access. No actual project connected.
- Nine auth mock scenarios and seven client-factory mock checks executed during authoring; Node tests are committed for repeatability. No live auth requests, database operations or deployments executed.
- Before activating: install/pin SDK and update lockfile; implement dedicated PKCE callback/recovery routes and validate same-origin redirect targets; map MFA challenge state into the existing UI and migrate factor enrollment/management, reauthentication and account recovery; verify browser cache invalidation and cross-tab session changes. Browser checks are not an authorization boundary. Apply the separately drafted restrictive auth-policy candidate only in local development, and verify it with real JWTs and factor enrollment before exposing the data API. Server request runtime is not connected to TanStack middleware yet. Never send the access token to unrelated origins or log it.
- Official references: https://supabase.com/docs/reference/javascript/auth-getuser ; https://supabase.com/docs/reference/javascript/auth-mfa-getauthenticatorassurancelevel ; https://supabase.com/docs/reference/javascript/auth-signup ; https://supabase.com/docs/reference/javascript/auth-signinwithpassword .

## Phase 4 follow-up — database auth enforcement
- `auth-policy-candidate.sql` adds restrictive policies across the same 15 personal tables: permanent users only; verified MFA enrollment requires AAL2. Both row visibility and writes are constrained, in addition to the earlier ownership policies. This preserves optional enrollment and is not mandatory MFA for all accounts.
- `check-auth-policy-candidate.sql` checks the policy catalog. `AUTH_ACCEPTANCE_GATES.md` defines live JWT and cross-owner integration tests. All SQL remains unapplied and unverified against a live database; the factor predicate and effective privileges are explicit test gates.
