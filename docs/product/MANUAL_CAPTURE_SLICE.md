# Manual capture and review — functional slice

Independent pilot only. The original Base44 route implementations remain intact.
Capture saves the original text; review explicitly splits up to 40 nonempty lines into note candidates. No inference, AI calls, voice capture, generated dates, or automatic task creation. Each candidate can be edited, approved as an unscheduled action or note, or left in the original. Review closes only when no candidates remain pending.

Uses one verified account scope per operation, existing tables/permissions, and a same-origin Web Lock where supported. Record tags link approved tasks/notes to their proposal for sequential recovery after interrupted approval. Existing unmarked legacy AI proposals are displayed and may be dismissed, but not reapproved, because their previous writes cannot be safely reconciled. This is not a transaction; cross-device races and ambiguous capture insert failures are not eliminated. Original captures preserve the submitted text, including whitespace, and remain accessible and unchanged. No delete operation added in this slice. History is limited to 60 recent captures; candidate reconciliation is bounded at 10,000 records per entity. No new dependencies or paid services.

Tests cover split, repeated generation, interrupted approval, draft edit, note and task approval, ignore, closing, and mismatched capture/legacy rejection. Full browser and database roundtrip still require local verification. Design refinement intentionally deferred.
