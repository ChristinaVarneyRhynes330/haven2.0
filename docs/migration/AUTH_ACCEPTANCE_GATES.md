# Independent authentication integration acceptance gates

Use a dedicated disposable development project or local Supabase instance. Do not run against existing production projects. Do not commit tokens, passwords, exports, or genuine personal data.

| Scenario | Expected |
|---|---|
| Signed-out REST call | No personal records readable or writable |
| Anonymous Auth account with authenticated database role | Denied by restrictive policy |
| Permanent user with no verified factor, AAL1 | Own records only |
| Permanent user with verified factor, AAL1 | Reads, inserts, updates, deletes denied |
| Same user at AAL2 | Own records only |
| User A tries User B's IDs, including at AAL2 | Denied or no matching rows |
| User A attempts to forge owner or metadata | Rejected by column privileges and RLS |
| Missing or stale anonymous claim | Denied until valid current token |
| Unverified MFA enrollment | Does not lock a previously unenrolled account |
| User enrolls a verified factor while another AAL1 session exists | Other session denied database access |
| Auth outage or network failure | Error surfaced, no pretend authenticated state |
| Forged or malformed JWT | API and server identity rejected |
| Password recovery and OAuth | PKCE, allowlisted callbacks, no external redirect |
| Account switch or sign-out | Private cache and screen state cleared |
| Provider direct REST access | Same authorization rules as the interface |

## Execution notes
1. Create synthetic permanent and anonymous test accounts, two permanent owners, one verified factor, and disposable records.
2. Install the base schema candidate and restrictive policy candidate locally. Run both catalog check scripts.
3. Confirm that direct MFA-factor predicate is executable under the authenticated role without expanding access to other users' factors or bypassing RLS. If incompatible with target version, redesign with a reviewed minimal private helper; do not add broad auth schema grants.
4. Exercise both SDK and direct Data API with real scoped test JWTs; never use service-role access as evidence of ordinary user isolation.
5. Verify UI recovery paths, MFA enrollment and unenrollment, token refresh, and logout. Confirm password recovery works without opening protected data before MFA.
6. Run Supabase advisors, resolve findings, record test output without secrets, and generate a formal CLI migration only after all gates pass.

Status: planned live integration tests; not executed. The application remains on Base44.
