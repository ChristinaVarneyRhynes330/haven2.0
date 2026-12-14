# HAVEN | Experience & Journey Architecture
Companion to [Master Blueprint](MASTER_BLUEPRINT.md). Proposed requirements; no claim of implementation.

## Information architecture
Global: Headquarters | Academy | Execution. Contextual global controls: find, capture, accessibility/theme, profile/privacy, optional Genius. Departments are discoverable through a compact persistent domain switcher or directory, with meaningful context within each mode. Tools are secondary: tasks, calendar, notes, capture, search, notifications. Auth and settings remain accessible; vault is a private record workspace, not just a settings button. URL names are suggested contracts, not existing routes unless marked.

| Surface | Primary purpose | Required states / interactions |
|---|---|---|
| / (existing HQ route) | Personal orientation | First-use, active chapter, return, low capacity, missing data; resume, choose direction, capacity, next action |
| /academy (existing) | Personal learning headquarters | Active lesson, question, saved artifacts, discover pathways, revisit; no catalog-only first screen |
| /academy/course/:id (proposed) | Course workspace | Map, active module, prerequisite hints, source notes, pace options |
| /learn/:lessonId and /program/:day (existing) | Lesson/bootcamp experience | Orient, read/listen, example, practice, apply, save, exit and resume; existing content preserved |
| /execution (existing) | Construction studio | Active outputs, selected actions, review, blocked/paused/empty states |
| /execution/projects/:id (proposed) | Project or experiment | Goal, constraints, artifacts, actions, decisions, next review |
| /execution/systems/:id (proposed) | System construction | Minimum/standard/recovery, cue, fallback, trial and revision |
| /departments/:id (proposed) | Cross-environment domain workspace | Context, connected learning, projects, relevant records |
| /vault (proposed) | Find, preserve and control records | Classification, ownership, search, file access, export/deletion, errors |
| /workspace, /tasks, /calendar, /brain-dump, /life-areas, /search, /settings (existing) | Supporting tools | Remain functional and reachable; no forced duplicate entry |
| Genius contextual panel / assistant (existing separate route) | Optional clarification and synthesis | Consent, preview, evidence, suggestions, approve/decline, offline fallback |

Route changes preserve browser back/forward, deep links, meaningful titles, scroll and focus, and pending unsaved changes. Never place a new duplicate menu around an already immersive lesson unless needed for exit. No link to an unimplemented route until it has a meaningful working destination. Existing routes must stay reachable.

## HQ anatomy: signed-in work surface, not marketing
At typical desktop viewport, first screen: global navigation; compact greeting/current chapter; a single prominent "pick up here" or "find a starting point" action; a user-controlled capacity control; a concise representation of active learning and what is being built. Use actual records or honest actionable empty states. Show department access without a long scroll. Secondary: direction, resources/constraints, useful connected records, and optional contextual intelligence. No generic inspirational copy filling the working area. On small screens, order by relevance and allow a compact expand/collapse choice; preserve accessible navigation.

Three views: standard (default), focus (fewer choices, one action, explicit exit), explore (department/map access). They are user-controlled presentations, not hidden classification. Persist only chosen preferences with clear reset. Do not obscure factual urgent commitments.

## Academy anatomy
Workspace header: learning intention and resume position; course/module context; one active learning space with chapter navigation; optional source/notes panel; related concept links; practical application and artifacts. Course discovery accessible from a secondary library. On mobile the notes and map are alternate panels, not simultaneous cramped columns. A full lesson can be read without AI, video or audio. Read/listen synchronizes where timing is available; otherwise label device speech honestly. Text enlargement, transcripts and playback controls remain independent. Avoid requiring drag, hover, color or gesture for critical actions.

## Execution anatomy
Current output or experiment, its purpose, status and evidence; one next action and realistic effort; progress/obstacles; system and decision tools; related concepts and artifacts. A compact "all actions" area opens existing tasks, and calendar displays deliberately scheduled commitments. A project is not a compulsory checklist. Keep actual outcome and task completion separate. Pausing preserves all work.

## Canonical journeys with acceptance criteria

### J01 — First entry from zero (critical)
Person has no income, no bank account, no plan and little energy. Sign in → land in HQ with no records → choose "make money less confusing" or skip → choose very little capacity → see a no-cost 2–5 minute example and relevant learning → learn or save editable action → find it in Execution after refresh. No mandatory profile, bank link, goals, diagnosis, budget or quiz. Display unknown income distinctly from zero; no fictional balance. Success: real user can receive useful guidance before creating records; can leave without losing access or incurring backlog.

### J02 — Learn → build (critical first vertical slice)
Enter Academy → open cash-flow lesson → understand example and timing → try an optional teach-back → choose "make my snapshot" → review transfer showing source, chosen goal, editable action, estimate → save → open Execution → fill known available money and essential expenses, leaving unknowns → save artifact privately → choose next action or pause → return to related lesson. Verify persisted source/version link and data after reload. Success: one actual artifact, not only a completed lesson. Starting point can be any curriculum day, no forced progression.

### J03 — Return after three weeks (critical)
Resume last meaningful lesson/project; show paused context and last saved position; choose continue, short recap, change direction or focus view. No count of missed days, red catch-up counters or guilt. Previously chosen tasks retain real deadlines and statuses; review only those with actual urgency. Success: resume in two intentional choices or fewer when last position is valid; recovery works when record was deleted.

### J04 — Low capacity mid-session
Change capacity from explore to very little. Preserve work, offer smaller action or pause, never change a saved commitment without approval. Text/read/listen/focus view remain independent. Success: no loss of work, no false completion and clear exit.

### J05 — Income exploration without capital
Enter Identity & Income → inventory skills without forced resume or qualifications → pick one hypothetical offer → choose a free demand test → record evidence and actual time/cost → review options, including discontinuing. No automated purchasing, posting, promises of earnings or mandatory business setup. Success: user-owned experiment and clear unknowns.

### J06 — Make a decision
Identify question → record known facts and assumptions separately → compare at least two options including waiting or seeking support → see uncertainty and reversible steps → choose or defer → create optional action and review date → revise without erasing prior rationale. Success: chosen decision has traceable reason; no automated financial/legal outcome.

### J07 — Build a system
Select problem (e.g. remembering bills) → choose cue and resource location → minimum, standard and recovery versions → test one version → record what happened → adjust. Success: user can export/describe the system and use it without HAVEN.

### J08 — Ask Genius safely
Contextual question → visible data selection → allow/decline → response with uncertainty/sources where relevant → suggested edit or action preview → accept, edit or reject → audit record and resulting artifact. If AI disabled, explain immediately and provide manual alternative. Success: no provider call or write without applicable consent, no secret client-side and no cost when disabled.

### J09 — Account change, error, export and departure
With two synthetic accounts, switch while a record loads or saves; never display another owner's data. Denied/missing records produce safe state, not empty success. Offline draft persistence must be explicitly designed and owner-scoped; no false "saved" status. Export includes all supported personal records and attachments or describes exclusions. Deletion has precise scope, consequences and confirmation; verify actual outcome. Success: private records remain isolated and user can leave with meaningful portable data.

## Interaction and copy rules
No requirement to take a long onboarding survey. Questions should be optional, skippable and explain why data helps. Ask only what the next action needs. Use progressive disclosure, direct labels, visible back/undo, consistent icons with words, real status, and actionable recovery messages. Do not hide a required security prompt. No claims that everything is safe or fully confidential merely because UI looks private. Distinguish estimated effort from actual time. Do not display a "complete" marker for an unverified save or a skill inferred from clicking.

## First experience prototype scope
Prototype J01 + J02 + J03 across HQ, lesson, artifact and Execution; include an honest first-use state and a populated synthetic state in both themes. One working narrative rather than three unrelated landing pages. Select visual direction before production implementation; test with 320px mobile width, common tablet and desktop, keyboard-only and enlarged text. Compare screenshots, accessibility and journey usability against the acceptance gates. Explicitly label simulated records and interactions; never represent a prototype as live data.

