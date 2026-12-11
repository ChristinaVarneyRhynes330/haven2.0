# Local independent application pilot — not for production

This branch contains an alternate build of the original HAVEN route tree. It is not a separate prototype, and does not replace the current Base44 build. It is not yet compiled or verified against a live provider.

Prerequisites: Node 22+, a clean development checkout, npm registry access, a dedicated disposable Supabase project or local test stack with current publishable keys. No real personal records. Use a fresh test identity, not an existing Base44 session. The SQL candidates under docs/migration must be reviewed and installed only in the isolated test database, followed by the catalog checks and two-user JWT integration gates. Do not reuse a production project.

1. Run `npm run prepare:independent` to install the exact Supabase SDK and generate a genuine package-lock. Review the lockfile diff and dependency advisories. Run `npm ci` and `npm run test:migration`.
2. In ignored `.env.independent.local` set VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, and VITE_HAVEN_DEV_PROJECT_CONFIRMED=true. No secret keys. Enable email/password authentication, use a signup email template containing the one-time token, and confirm the test project's auth settings. Do not enable public signup for a production app.
3. Run `npm run dev:independent`; the intended local endpoint is http://127.0.0.1:4178. It is deliberately isolated from default development port and rejects non-loopback server requests.
4. With synthetic accounts, test registration/code verification, password login, TOTP challenges, session expiry and signout, then existing headquarters, task creation, calendar, onboarding, personal notes, lesson progress and the complete 30-day curriculum. Test export with two owners, including direct REST access and ownership enforcement. Existing AI and voice endpoints intentionally refuse independent calls; verify manual capture and fallback behavior. Test data reads/updates after account changes and inspect network traffic for any Base44 calls.
5. Build via `npm run build:independent` only after setup; preview locally. Run the original Base44 build separately to detect regressions. Do not deploy this pilot or merge main. Record actual build errors and test results.

Unavailable in pilot: password recovery, OAuth, factor enrollment/management UI, voice and AI requests, account deletion, background delivery, production hosting and data import. Existing Base44 features remain available in the original app. The pilot is an implementation milestone, not an assertion these flows have been tested.

References:
- https://github.com/supabase/supabase-js/releases/tag/v2.120.0
- https://tanstack.com/start/latest/docs/framework/react/guide/hosting
- https://tanstack.com/start/latest/docs/framework/react/guide/server-entry-point
- https://developers.cloudflare.com/workers/vite-plugin/reference/api/

## Identity isolation
The pilot uses a fresh, stateless client for each data operation, pinned to the verified bearer token. If the account changes while obtaining the token, the operation is rejected before data access. Verify this with two synthetic accounts, including a switch while a task save/export is in progress. This adds protection beyond client-side cache clearing but does not replace database RLS or live integration tests.
