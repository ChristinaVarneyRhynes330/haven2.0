# Reliability pass — independent pilot

Recording showed persistent placeholders on HQ, Today, Tasks and Life Areas and a blank page after navigating. Aggregate development-project logs returned successful responses (165 auth user reads, 66 REST requests, 2 other auth requests in last 24h); no personal records were inspected. These do not establish the browser crash cause.

Changes:
- 15-second read UI deadline; no mutation retry or timeout wrapper for writes.
- Stale request generation guards, explicit read errors on Today, Tasks and Life Areas; failed reads cannot be mistaken for an empty result in those views.
- Pending and recovery screens in independent mode.
- Coalesce concurrent identity verification only, not a settled identity cache. Bound each pre-operation identity/token acquisition step to 10 seconds; an unconfirmed identity cannot initiate a mutation. Token-pinned operation and account-match validation remain intact. RLS, MFA requirements, auth config and database untouched.
- Today writes numeric energy ratings 1–5 compatible with Checkin schema, maps to task capacity labels, disables duplicate writes during save and checks existing record load.
- Five new unit tests. Full browser/independent build and actual session/record roundtrip require local verification.

Reproduce using dev:independent on loopback. If blank screen remains, inspect DevTools Console and Network (redact credentials and personal records), and the PowerShell server errors. No paid services or deployment.
