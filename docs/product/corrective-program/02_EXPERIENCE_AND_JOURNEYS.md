# Experience contract and journey specification
Status: PROPOSED for founder review. This is the functional experience contract, not authorization to redesign or deploy. Existing functional behavior and privacy remain protected.

## The experience we are building
HAVEN is Christina's private home base for understanding life, learning useful skills and executing real work. It is not a conventional productivity dashboard, chat application, or collection of interchangeable cards. The interface should feel like moving through an editorial, cinematic space that is personally meaningful. It must also be usable without knowing software or productivity terminology. The outcome of a visit matters more than how many features are visible.

- HQ: orient, understand, decide, capture, review. Entry prioritizes one current action; the rest stays available but subordinate.
- Academy: learn at a comfortable pace, reading and listening simultaneously when resources exist; 1.25x is a suggested starting playback option, never forced. Show what a concept means, why it matters, how to practice it and how to apply it.
- Execution: move from thought or learning to real action, project, task or artifact; visible next step and completion feedback.
- Preserve existing eight departments and their established data relationships. No new department or taxonomy without a recorded decision.
- Spatial navigation: distinct environment scenes, persistent orientation, direct labeled destination access, touch swipe and equivalent keyboard/buttons. No gesture-only controls or horizontal-scroll traps; vertical scrolling is allowed inside a scene when content needs it. A panel expands into focus, then returns to the place it came from.
- A private, purposeful workspace rather than a gallery of sample content. Empty states are honest and useful; nothing resembling a populated personal record is fabricated.

## First-use literacy and progressive disclosure
Every important interaction must answer: Where am I? What can I do? Why does it help? What happens if I choose it? What will be saved? Can I undo, leave or return?
- Default to plain language, with contextual help on demand rather than training walls. Do not assume familiarity with MFA, project management, budgeting, AI, a workflow, or any acronym.
- One primary action at a time. Secondary options stay findable, not equally prominent. Explain reversible and irreversible actions before confirmation.
- First visit supports five optional prompts, one per screen: what you need help with; how much capacity you have; preferred life areas; one manageable next action; a ritual or preferred routine. These are proposed prompts; exact language and fields require review.
- Skip each or all, navigate backwards, resume where left off, never penalize skipping. An approved existing profile is respected; no compulsory re-onboarding.
- Build a first-day preview from actual answers, not sample records. Display what will be created, permit edits/removals, and require explicit confirmation before saving. If no answers, offer a blank workspace and one real creation action.
- Learning can be done one step at a time; no timed lessons, forced streaks, shaming labels, artificial achievements or assumed baseline knowledge.

## Corrective journeys (CJ identifiers; distinct from original blueprint J identifiers)
| ID / test | User situation | Expected experience | Evidence of success |
|---|---|---|---|
| CJ01 / Q-J01 | First login; does not know what to do | Accessible auth, one optional question at a time, preview, confirm, HQ orientation | Skip/back/resume correct; only approved records created; successful return without repeat |
| CJ02 / Q-J02 | Needs to understand a practical financial topic | HQ opens relevant lesson; Academy offers plain text, optional real audio and practice; create manual snapshot or action; Execution reflects real work | Lesson state preserved; artifact linked if supported; no generated balances/fictional financial information |
| CJ03 / Q-J03 | Overwhelmed, low capacity or returning after interruption | Low-density view, one next step, pause without penalty, later reentry to exact safe context | No shame/punishment; interrupted draft recovered or clearly reported; progress accurate |
| CJ04 / Q-J04 | Many thoughts and not sure where to start | Brain dump captures raw text; explicit organize preview; edit ordered proposals; confirm selected changes; transition into Today | Original remains; repeated click cannot duplicate; unsaved proposals clearly labeled; no AI charges |
| CJ05 / Q-J05 | Navigating from HQ to Academy to Execution on touchscreen, or with keyboard | Spatial transition preview; labels tell where user is; focus card opens and returns | Swipe does not interfere with form/scroll; focus restored; back button works; reduced motion works |
| CJ06 / Q-J06 | Asks Genius to help prioritize or understand | Editor-like context selection with actual reading state only when working; proposals one at a time; inspect/edit/reject/apply | No arbitrary record edits; manual mode honest, external AI inactive unless separately authorized |
| CJ07 / Q-J07 | Weekly check-in, few or no records | One editorial review page, real moved/stalled/drop-or-revise measures, actionable decisions | Definitions, date range and denominators visible; insufficient records explained; no fake trend or inferred failure |

## Workflow contracts
Capture: draft → preview organization → user edits/chooses → explicit apply → saved/failed/partial status → Today. Preserve raw dump and traceability, validate owner, account switch and duplicate prevention; avoid suggesting organization when no actual provider exists. If partial failure, show saved and unsaved items precisely; retry safe portions only.
Focus: open existing task → show task context and one action → work without timer pressure → optional completion → persisted status → return focus and scroll position. No unrequested task mutation on open/close.
Learning-to-building: orient → read/listen → practice (optional) → save actual artifact/next action → visible route to Execution. Financial learning is educational, not personalized financial advice or invented transactions. If no verified audio available, text remains complete; do not fabricate an audio control.
Genius: explicit context and capability disclosure; user sees which records are selected, can cancel, edit or discard; no autonomous saves, implied real AI, hidden provider calls, or external transmission. Any future enabled provider requires separate privacy/cost/scope approval.
Review: proposed definitions: moved = records with tracked meaningful state change/completion in selected period; stalled = eligible open items with no tracked movement within a clearly defined interval; drop/revise = explicit user decisions, never algorithmic judgments disguised as fact. Confirm record fields, dates/timezone, statuses, denominator and policy at P1; if unavailable show limitations rather than infer. Never treat an empty or low-capacity week as failure.

## Screen family inventory and routing
Existing route functionality is the baseline. Do not delete or rename routes to make design easier. Dynamic segments and their deep links must survive.

| Family | Existing route destinations | Required state coverage |
|---|---|---|
| Entry and identity | /login, /register, /forgot-password, /reset-password, /mfa, /onboarding | Loading, signed out, unverified/expired, MFA challenge/enrollment, errors/recovery, resume, signed in, no records |
| HQ and orientation | /, /workspace, /today, /morning, /evening, /more, /life-areas, /life-areas/$areaId | Empty, real populated, low capacity, loading, error, permission, save/complete |
| Capture, thinking and assistant | /brain-dump, /brain-dump/$dumpId, /assistant, /assistant/$conversationId, /cognitive, /decisions, /future-self | Draft, preview, save, partial failure, retry, disabled provider, explicit confirmation |
| Study | /academy, /learn, /learn/$lessonId, /learn/library, /program, /program/$day | Not started, progress, resume, completion, missing resource, loading/error, text/audio preference |
| Execution and applied work | /execution, /tasks, /focus/$taskId, /projects, /systems, /financial-lab, /income-lab | Empty, real records, detail, edit, confirmation, completion, errors, reentry |
| Reference, planning and review | /calendar, /research, /vault, /review, /search, /notifications, /settings | Empty, populated, loading/error, privacy, preferences, accessible filtering/search, correct dates |

State design is required for screens, not just the happy path. Any route with a named dynamic record has a deleted/invalid/unauthorized fallback; no leaking another user's data. Distinguish loading from empty; distinguish offline/unreachable from a successful zero result; show explicit success only after persistence. Do not display personal details in public sign-in or preview screenshots.

## Information hierarchy checklist (approval P1/P2)
- [ ] Each route has a clear purpose, primary and secondary action, destination, and return behavior.
- [ ] Each feature label is understandable by a beginner; short contextual help and predictable confirmation.
- [ ] Three environments visually and functionally distinguishable; no duplicate competition for attention.
- [ ] Persistent accessible navigation includes keyboard, touch, direct links; selected area visible.
- [ ] State and data source mapping for each journey verified against existing services and schema.
- [ ] Real data only in actual user account; isolated fixtures reserved for technical tests.
- [ ] Founder can explain the proposed entry → learning → execution → review flow without developer terminology.
